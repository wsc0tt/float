using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Float.API.Migrations
{
    /// <inheritdoc />
    public partial class AddCurrentValueToAsset : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "CurrentValue",
                table: "Assets",
                type: "numeric",
                nullable: false,
                defaultValue: 0m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CurrentValue",
                table: "Assets");
        }
    }
}
