namespace Float.API.DTOs;

public class AssetDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public decimal PurchasePrice { get; set; }
    public decimal CurrentValue { get; set; }
    public DateTime PurchaseDate { get; set; }
    public decimal AnnualDepreciationRate { get; set; }
    public DateTime LastUpdated { get; set; }
    public decimal CurrentEquity { get; set; }
    public LoanDto? Loan { get; set; }
}

public class CreateAssetDto
{
    public string Name { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public decimal PurchasePrice { get; set; }
    public decimal CurrentValue { get; set; }
    public DateTime PurchaseDate { get; set; }
    public decimal AnnualDepreciationRate { get; set; }
}