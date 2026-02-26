using Float.API.Data;
using Float.API.DTOs;
using Float.API.Models;
using Float.API.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Float.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LoansController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly LoanCalculationService _loanService;
    
    public LoansController(AppDbContext context, LoanCalculationService loanService)
    {
        _context = context;
        _loanService = loanService;
    }
    
    [HttpPost]
    public async Task<ActionResult<LoanDto>> CreateLoan(CreateLoanDto createDto)
    {
        var asset = await _context.Assets.FindAsync(createDto.AssetId);
        
        if (asset == null)
            return NotFound("Asset not found");
        
        var loan = new Loan
        {
            AssetId = createDto.AssetId,
            OriginalAmount = createDto.OriginalAmount,
            CurrentBalance = createDto.CurrentBalance,
            InterestRate = createDto.InterestRate,
            MonthlyPayment = createDto.MonthlyPayment,
            StartDate = createDto.StartDate,
            TermMonths = createDto.TermMonths
        };
        
        _context.Loans.Add(loan);
        await _context.SaveChangesAsync();
        
        return CreatedAtAction(nameof(GetLoan), new { id = loan.Id }, MapToDto(loan));
    }
    
    [HttpGet("{id}")]
    public async Task<ActionResult<LoanDto>> GetLoan(int id)
    {
        var loan = await _context.Loans.FindAsync(id);
        
        if (loan == null)
            return NotFound();
        
        return Ok(MapToDto(loan));
    }
    
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateLoan(int id, CreateLoanDto updateDto)
    {
        var loan = await _context.Loans.FindAsync(id);
        
        if (loan == null)
            return NotFound();
        
        loan.OriginalAmount = updateDto.OriginalAmount;
        loan.CurrentBalance = updateDto.CurrentBalance;
        loan.InterestRate = updateDto.InterestRate;
        loan.MonthlyPayment = updateDto.MonthlyPayment;
        loan.StartDate = updateDto.StartDate;
        loan.TermMonths = updateDto.TermMonths;
        
        await _context.SaveChangesAsync();
        
        return NoContent();
    }
    
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteLoan(int id)
    {
        var loan = await _context.Loans.FindAsync(id);
        
        if (loan == null)
            return NotFound();
        
        _context.Loans.Remove(loan);
        await _context.SaveChangesAsync();
        
        return NoContent();
    }
    
    private LoanDto MapToDto(Loan loan)
    {
        return new LoanDto
        {
            Id = loan.Id,
            OriginalAmount = loan.OriginalAmount,
            CurrentBalance = _loanService.CalculateCurrentBalance(
                loan.OriginalAmount,
                loan.MonthlyPayment,
                loan.InterestRate,
                loan.StartDate),
            InterestRate = loan.InterestRate,
            MonthlyPayment = loan.MonthlyPayment,
            StartDate = loan.StartDate,
            TermMonths = loan.TermMonths,
            PayoffDate = _loanService.CalculatePayoffDate(
                loan.CurrentBalance,
                loan.MonthlyPayment,
                loan.InterestRate),
            TotalInterestPaid = _loanService.CalculateTotalInterestPaid(
                loan.OriginalAmount,
                loan.CurrentBalance,
                loan.MonthlyPayment,
                loan.StartDate)
        };
    }
}