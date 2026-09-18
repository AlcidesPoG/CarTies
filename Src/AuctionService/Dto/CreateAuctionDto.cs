using System.ComponentModel.DataAnnotations;

namespace AuctionService.Dto
{
    public class CreateAuctionDto
    {
        [MaxLength(100)]
        public string Make { get; set; } = string.Empty;
        [Required]
        [MaxLength(100)]
        public string Model { get; set; } = string.Empty;
        public int Year { get; set; }

        [MaxLength(100)]
        [Required]
        public string Color { get; set; } = string.Empty;
        public int Mileage { get; set; }
        [MaxLength(200)]
        [Required]

        public string ImageUrl { get; set; } = string.Empty;

        [MaxLength(2000)]
        [Required]
        public string Description { get; set; } = string.Empty;
        public int? ReservePrice { get; set; }

        public DateTime AuctionEnd { get; set; }

    }
}
