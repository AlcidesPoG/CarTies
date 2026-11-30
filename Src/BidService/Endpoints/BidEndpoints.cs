using BidService.Data;
using BidService.Models;
using BidService.Services;
using Contracts;
using JasperFx.Events.Daemon.HighWater;
using Mapster;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using System.Security.Claims;
using Wolverine;

namespace BidService.Endpoints
{
    public static class BidEndpoints
    {
        public static void MapBidEndpoints(this WebApplication app)
        {
            var group = app.MapGroup("/api/bids");

            group.MapPost("/", PlaceBid).RequireAuthorization();
            group.MapGet("/{auctionId}", GetbidsForAuction);
        }

        private static async Task<IResult> GetbidsForAuction(string auctionId, IBidRepository repository)
        {
            var bids = await repository.GetBidsForAuctionASync(auctionId);

            return Results.Ok(bids);
        }

        private static async Task<IResult> PlaceBid(string auctionId, int amount, ClaimsPrincipal user, IBidRepository repository, IMessageBus bus, GrpcAuctionClient grpcClient
)
        {
            var auction = await repository.GetAuctionAsync(auctionId);

            if (auction == null)
            {
                auction = grpcClient.GetAuction(auctionId);

                if(auction == null)
                return Results.NotFound();
            }

            if (auction.Seller == user.Identity?.Name)
            {
                return Results.BadRequest("You cannot bid on your own item");
            }

            var bid = new Bid
            {
                AuctionId = auctionId,
                Bidder = user.Identity?.Name ?? "Unknow bidder",
                Amount = amount
            };

            if (auction.AuctionEnd < DateTime.UtcNow || auction.Finished)
            {
                bid.BidStatus = BidStatus.Finished;
            }
            else
            {
                var highBid = await repository.GetHighestBidAsync(auctionId);

                if(highBid != null && amount <= highBid.Amount)
                {
                    bid.BidStatus = BidStatus.TooLow;
                }
                else
                {
                    bid.BidStatus = amount >= auction.ReservePrice
                    ? BidStatus.Accepted : BidStatus.AcceptedBelowReserve;
                }

               
            }

            var bidDto = await repository.InsertBidAsync(bid);
            
            await bus.PublishAsync(bidDto.Adapt<BidPlaced>());

            return Results.Ok(bidDto);

        }
    }
}
