namespace Float.API.Models;

public class Asset {
    public int Id { get; set; }
    public string Name {get; set; } = string.Empty;
    public AssetType Type {get; set; }
    public decimal PurchasePrice { get; set; }
    public decimal CurrentValue { get; set; }
    public DateTime PurchaseDate { get; set; }
    public decimal AnnualDepreciationRate { get; set; }
    public DateTime LastUpdated { get; set; }

    public Loan? Loan { get; set; }
    public List<EquitySnapshot> Snapshots { get; set; } = new();
}

public enum AssetType {
    Home,
    Vehicle,
    Equipment,
    Other
}