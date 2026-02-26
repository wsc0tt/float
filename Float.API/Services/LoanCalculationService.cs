namespace Float.API.Services;

public class LoanCalculationService
{
    public decimal CalculateCurrentBalance(decimal originalAmount, decimal monthlyPayment, decimal annualInterestRate, DateTime startDate)
    {
        var monthsElapsed = GetMonthsElapsed(startDate, DateTime.UtcNow);
        var monthlyRate = annualInterestRate / 100 / 12;
        
        if (monthlyRate == 0)
        {
            return Math.Max(0, originalAmount - (monthlyPayment * monthsElapsed));
        }
        
        var remainingBalance = originalAmount * (decimal)Math.Pow(1 + (double)monthlyRate, monthsElapsed)
                              - monthlyPayment * (decimal)((Math.Pow(1 + (double)monthlyRate, monthsElapsed) - 1) / (double)monthlyRate);
        
        return Math.Max(0, remainingBalance);
    }
    
    public DateTime CalculatePayoffDate(decimal currentBalance, decimal monthlyPayment, decimal annualInterestRate)
    {
        if (monthlyPayment == 0) return DateTime.MaxValue;
        
        var monthlyRate = annualInterestRate / 100 / 12;
        
        if (monthlyRate == 0)
        {
            var monthsToPayoff = (int)Math.Ceiling(currentBalance / monthlyPayment);
            return DateTime.UtcNow.AddMonths(monthsToPayoff);
        }
        
        var monthsRemaining = Math.Log((double)monthlyPayment / ((double)monthlyPayment - (double)currentBalance * (double)monthlyRate)) 
                            / Math.Log(1 + (double)monthlyRate);
        
        return DateTime.UtcNow.AddMonths((int)Math.Ceiling(monthsRemaining));
    }
    
    public decimal CalculateTotalInterestPaid(decimal originalAmount, decimal currentBalance, decimal monthlyPayment, DateTime startDate)
    {
        var monthsElapsed = GetMonthsElapsed(startDate, DateTime.UtcNow);
        var totalPaid = monthlyPayment * monthsElapsed;
        var principalPaid = originalAmount - currentBalance;
        
        return Math.Max(0, totalPaid - principalPaid);
    }
    
    private int GetMonthsElapsed(DateTime startDate, DateTime endDate)
    {
        return ((endDate.Year - startDate.Year) * 12) + endDate.Month - startDate.Month;
    }
}