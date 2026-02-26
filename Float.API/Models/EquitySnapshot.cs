namespace Float.API.Models;

public class EquitySnapshot
{
    public int Id { get; set; }
    public int AssetId { get; set; }
    public DateTime Date { get; set; }
    public decimal AssetValue { get; set; }
    public decimal LoanBalance { get; set; }
    public decimal Equity { get; set; }
    
    public Asset Asset { get; set; } = null!;
}