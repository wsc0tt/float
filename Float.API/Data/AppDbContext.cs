using Float.API.Models;
using Microsoft.EntityFrameworkCore;

namespace Float.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Asset> Assets { get; set; }
    public DbSet<Loan> Loans { get; set; }
    public DbSet<EquitySnapshot> EquitySnapshots { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Asset>()
            .HasOne(a => a.Loan)
            .WithOne(l => l.Asset)
            .HasForeignKey<Loan>(l => l.AssetId);

        modelBuilder.Entity<Asset>()
            .HasMany(a => a.Snapshots)
            .WithOne(s => s.Asset)
            .HasForeignKey(s => s.AssetId);
    }
}