using AuctionService.Data;
using AuctionService.Dto;
using AuctionService.Entities;
using Mapster;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AuctionService.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuctionsController(AuctionDbContext context): ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<List<AuctionDto>>> GetAuctions()
        {
            var auctions = await context.Auctions
                .Include(x=> x.Item)
                .OrderBy(x => x.Item.Make)
                .ThenBy(x => x.Item.Model)
                .ProjectToType<AuctionDto>()
                .ToListAsync();

            return auctions;
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<AuctionDto>> GetAuction(string id)
        {
            var auction = await context.Auctions
                .ProjectToType<AuctionDto>()
                .FirstOrDefaultAsync(x => x.Id == id);

            if(auction == null)
            {
                return NotFound(); ;
            }

            return auction;
        }

        [HttpPost]
        public async Task<ActionResult<AuctionDto>> CreateAuction(CreateAuctionDto createAuctionDto)
        {
            var auction = createAuctionDto.Adapt<Auction>();

            /// Todo Add current user as seller
            auction.Seller = "TODO: seller";

            context.Auctions.Add(auction);

            await context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetAuction), new { id = auction.Id }, auction.Adapt<AuctionDto>());

        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateAuction(string id, UpdateAuctionDto updateAuctionDto)
        {
            if(updateAuctionDto.Make == "foo")
            {
                throw new Exception("bar");
            }

            var auction = await context.Auctions
                .Include(x => x.Item)
                .FirstOrDefaultAsync(x => x.Id == id);

            if (auction == null)
            {
                return NotFound();
            }

            if(auction.CurrentHighBid > 0)
            {
                return BadRequest("Cannot update an auction that has bids");
            }

            //TODO: Check seller is the same as the current user

            updateAuctionDto.Adapt(auction.Item);

            await context.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAuction(string id)
        {
            var auction = await context.Auctions.FindAsync(id);

            if(auction is null)
            {
                return NotFound();
            }

            if(auction.CurrentHighBid > 0)
            {
                return BadRequest("Cannot delete an auction that has bids");
            }

            //TODO seller is the same as user

            context.Auctions.Remove(auction);

            await context.SaveChangesAsync();

            return NoContent();

        }
    }
}
