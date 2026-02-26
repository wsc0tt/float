namespace Float.API.DTOs;

public class LoanDto
{
    public int Id { get; set; }
    public decimal OriginalAmount { get; set; }
    public decimal CurrentBalance { get; set; }
    public decimal InterestRate { get; set; }
    public decimal MonthlyPayment { get; set; }
    public DateTime StartDate { get; set; }
    public int TermMonths { get; set; }
    public DateTime PayoffDate { get; set; }
    public decimal TotalInterestPaid { get; set; }
}

public class CreateLoanDto
{
    public int AssetId { get; set; }
    public decimal OriginalAmount { get; set; }
    public decimal CurrentBalance { get; set; }
    public decimal InterestRate { get; set; }
    public decimal MonthlyPayment { get; set; }
    public DateTime StartDate { get; set; }
    public int TermMonths { get; set; }
}