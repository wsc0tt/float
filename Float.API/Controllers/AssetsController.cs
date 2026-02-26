using Float.API.Data;
using Float.API.DTOs;
using Float.API.Models;
using Float.API.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Float.API.Controllers;

[ApiController] // mark as an api controller with auto model validation
[Route("api/[controller]")] // set base url: /api/assets
public class AssetsController : ControllerBase
{
    private readonly AppDbContext _context; //db access
    private readonly EquityService _equityService; // equity calculations
    
    // dependency injection
    public AssetsController(AppDbContext context, EquityService equityService)
    {
        _context = context;
        _equityService = equityService;
    }
    
    [HttpGet]   // GET endpoints
    public async Task<ActionResult<IEnumerable<AssetDto>>> GetAssets()
    {
        var assets = await _context.Assets  // query db models to dtos with calculated equity
            .Include(a => a.Loan)
            .ToListAsync();
        
        var assetDtos = assets.Select(a => MapToDto(a)).ToList();
        return Ok(assetDtos);   // return 200 response
    }
    
    [HttpGet("{id}")]   // responds to GET /api/assets/5
    public async Task<ActionResult<AssetDto>> GetAsset(int id)
    {
        // find specific asset by id
        var asset = await _context.Assets
            .Include(a => a.Loan)
            .FirstOrDefaultAsync(a => a.Id == id);
        
        if (asset == null)
            return NotFound();  // return 404 if asset doesn't exist
        
        return Ok(MapToDto(asset)); // return 200 with asset
    }
    
    [HttpPost]  // responds to POST /api/assets
    public async Task<ActionResult<AssetDto>> CreateAsset(CreateAssetDto createDto)
    {
        // create new asset from incoming data
        var asset = new Asset
        {
            Name = createDto.Name,
            Type = Enum.Parse<AssetType>(createDto.Type), // convert string to enum
            PurchasePrice = createDto.PurchasePrice,
            CurrentValue = createDto.CurrentValue,
            PurchaseDate = createDto.PurchaseDate,
            AnnualDepreciationRate = createDto.AnnualDepreciationRate,
            LastUpdated = DateTime.UtcNow // set current timestamp
        };
        
        _context.Assets.Add(asset); // add to database context
        await _context.SaveChangesAsync();  // save to db, generate id
        
        return CreatedAtAction(nameof(GetAsset), new { id = asset.Id }, MapToDto(asset));
        // return 201 created with location header and new asset data
    }
    
    [HttpPut("{id}")]   // responds to PUT /api/assets/5
    public async Task<IActionResult> UpdateAsset(int id, CreateAssetDto updateDto)
    {
        // find existing asset
        var asset = await _context.Assets.FindAsync(id);
        
        if (asset == null)
            return NotFound();  // return 404 if asset doesn't exist
        
        asset.Name = updateDto.Name;
        asset.Type = Enum.Parse<AssetType>(updateDto.Type);
        asset.PurchasePrice = updateDto.PurchasePrice;
        asset.CurrentValue = updateDto.CurrentValue;
        asset.PurchaseDate = updateDto.PurchaseDate;
        asset.AnnualDepreciationRate = updateDto.AnnualDepreciationRate;
        asset.LastUpdated = DateTime.UtcNow;
        
        await _context.SaveChangesAsync();  // save changes to database
        
        return NoContent(); // return 204 no content (success)
    }
    
    [HttpDelete("{id}")]    // responds to DELETE /api/assets/5
    public async Task<IActionResult> DeleteAsset(int id)
    {   
        // find asset to delete
        var asset = await _context.Assets.FindAsync(id);
        
        if (asset == null)
            return NotFound();  // return 404
        
        _context.Assets.Remove(asset);  // mark for deletion
        await _context.SaveChangesAsync(); // delete from db
        
        return NoContent(); // return 204 success
    }
    
    // converts db model to api response dto
    private AssetDto MapToDto(Asset asset)
    {
        return new AssetDto
        {
            Id = asset.Id,
            Name = asset.Name,
            Type = asset.Type.ToString(),   // convert enum to string
            PurchasePrice = asset.PurchasePrice,
            CurrentValue = asset.CurrentValue,
            PurchaseDate = asset.PurchaseDate,
            AnnualDepreciationRate = asset.AnnualDepreciationRate,
            LastUpdated = asset.LastUpdated,
            CurrentEquity = _equityService.CalculateCurrentEquity(asset),   // calc equity
            Loan = asset.Loan != null ? MapLoanToDto(asset.Loan) : null // include loan if exists
        };
    }

    // converts loan model to loan dto    
    private LoanDto MapLoanToDto(Loan loan)
    {
        return new LoanDto
        {
            Id = loan.Id,
            OriginalAmount = loan.OriginalAmount,
            CurrentBalance = loan.CurrentBalance,
            InterestRate = loan.InterestRate,
            MonthlyPayment = loan.MonthlyPayment,
            StartDate = loan.StartDate,
            TermMonths = loan.TermMonths,
            PayoffDate = DateTime.UtcNow,  // placeholder -- calculate properly later
            TotalInterestPaid = 0   // placeholder -- calculate properly later
        };
    }
}