using Microsoft.VisualBasic;

namespace Float.API.Services;

public class DepreciationService
{
    public decimal CalculateCurrentValue(decimal purchasePrice, decimal annualDepreciationRate, DateTime purchaseDate)
    {
        var yearsOwned = (DateTime.UtcNow - purchaseDate).TotalDays / 365.25;
        var depreciationMultiplier = Math.Pow(1 - (double)(annualDepreciationRate / 100), yearsOwned);
        var currentValue = purchasePrice * (decimal)depreciationMultiplier;

        return Math.Max(0, currentValue);
    }

    public decimal CalculateValueAtDate(decimal purchasePrice, decimal annualDepreciationRate, DateTime purchaseDate, DateTime targetDate)
    {
        var yearsOwned = (targetDate - purchaseDate).TotalDays / 365.25;
        var depreciationMultiplier = Math.Pow(1 - (double)(annualDepreciationRate / 100), yearsOwned);
        var valueAtDate = purchasePrice * (decimal)depreciationMultiplier;

        return Math.Max(0, valueAtDate);
    }
}