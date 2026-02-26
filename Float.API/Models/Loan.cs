namespace Float.API.Models;

public class Loan
{
    public int Id {get; set; }
    public int AssetId { get; set; }
    public decimal OriginalAmount { get; set; }
    public decimal CurrentBalance { get; set; }
    public decimal InterestRate {get; set;}
    public decimal MonthlyPayment { get; set; }
    public DateTime StartDate { get; set; }
    public int TermMonths { get; set;}

    public Asset Asset { get; set; } = null!;
}