using Float.API.Models;

namespace Float.API.Services;

public class EquityService
{
    private readonly DepreciationService _depreciationService;
    private readonly LoanCalculationService _loanCalculationService;
    
    public EquityService(DepreciationService depreciationService, LoanCalculationService loanCalculationService)
    {
        _depreciationService = depreciationService;
        _loanCalculationService = loanCalculationService;
    }
    
    public decimal CalculateCurrentEquity(Asset asset)
    {
        var assetValue = asset.CurrentValue;
        var loanBalance = asset.Loan != null 
            ? _loanCalculationService.CalculateCurrentBalance(
                asset.Loan.OriginalAmount,
                asset.Loan.MonthlyPayment,
                asset.Loan.InterestRate,
                asset.Loan.StartDate)
            : 0;
        
        return assetValue - loanBalance;
    }
    
    public bool IsUnderwater(Asset asset)
    {
        return CalculateCurrentEquity(asset) < 0;
    }
    
    public decimal CalculateEquityAtDate(Asset asset, DateTime date)
    {
        var assetValue = _depreciationService.CalculateValueAtDate(
            asset.PurchasePrice,
            asset.AnnualDepreciationRate,
            asset.PurchaseDate,
            date);
        
        var loanBalance = asset.Loan != null
            ? _loanCalculationService.CalculateCurrentBalance(
                asset.Loan.OriginalAmount,
                asset.Loan.MonthlyPayment,
                asset.Loan.InterestRate,
                asset.Loan.StartDate)
            : 0;
        
        return assetValue - loanBalance;
    }
}