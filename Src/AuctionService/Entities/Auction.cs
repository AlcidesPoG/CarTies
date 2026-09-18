using System.ComponentModel.DataAnnotations;

namespace AuctionService.Entities
{
    public class Auction
    {
        [MaxLength(36)]
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public int ReservePrice { get; set; } = 0;
        [MaxLength(100)]
        public string Seller { get; set; }
        [MaxLength(100)]
        public string? Winner { get; set; }

        public int? SouldAmount { get; set; }
        public int? CurrentHighBid { get; set; }
        public DateTime CreateAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdateAt { get; set; } = DateTime.UtcNow;
        public DateTime AuctionEnd { get; set; }
        public Status Status { get; set; }
        public required Item Item { get; set; }
    }
}
