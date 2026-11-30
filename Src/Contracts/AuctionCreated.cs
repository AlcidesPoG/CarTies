using System.ComponentModel.DataAnnotations;

namespace Contracts
{
    public class AuctionCreated
    {
        public required string Id { get; set; } = Guid.NewGuid().ToString();
        public int ReservePrice { get; set; } = 0;
        public required string Seller { get; set; }
        public string? Winner { get; set; }
        public int? SouldAmount { get; set; }
        public int? CurrentHighBid { get; set; }
        public DateTime CreateAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdateAt { get; set; } = DateTime.UtcNow;
        public DateTime AuctionEnd { get; set; }
        public string Status { get; set; }
        public string Make { get; set; }
        public string Model { get; set; }
        public string Color { get; set; }
        public string Description { get; set; }
        public int Year { get; set; }
        public int Mileage { get; set; }
        public required string ImageUrl { get; set; }
    }
}
