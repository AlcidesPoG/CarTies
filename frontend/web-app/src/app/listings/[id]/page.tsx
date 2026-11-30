import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AuctionStatusProvider from "@/context/AuctionStatusContext";
import { getBidsForListing, getListingDetails } from "@/features/listing/actions";
import CarImage from "@/features/listing/CarImage";
import CountDownTimer from "@/features/listing/CountDownTimer";
import BidPanel from "@/features/listing/details/BidPanel";
import DeleteButton from "@/features/listing/details/DeleteButton";
import MetaCard from "@/features/listing/details/MetaCard";
import { getCurrentUser } from "@/lib/auth";
import NotFound from "next/dist/client/components/builtin/not-found"
import Link from "next/link";

export default async function ListingDetailedPage(props: PageProps<"/listings/[id]">) {
    const user = await getCurrentUser();
    const {id}  = await props.params;
    const result = await getListingDetails(id);
    const bidResult = await getBidsForListing(id);
    
    if(!result.ok && result.status === 404) return NotFound()
    if(!result.ok) throw new Error(result.error);
    if(!bidResult.ok) throw new Error(bidResult.error)

    const {data: auction} = result;
    const {data: bids} = bidResult
    return (
        <AuctionStatusProvider>
            <div className="flex flex-col">
                <div className="flex justify-between">
                    <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-semibold">{auction.make} {auction.model}</h3>
                    {user?.username === auction.seller && (
                        <>
                            <Link href={`/listings/${auction.id}/edit`} className={buttonVariants({variant:"outline"})}>
                                Edit listing
                            </Link>
                            <DeleteButton auction={auction} />
                    </>
                )}
                </div>
                    <div className="flex items-center gap-3">
                        <span className="text-muted-foreground uppercase">
                            Time remaining
                        </span>
                        <CountDownTimer auctionEnd={auction.auctionEnd} />
                    </div>
                </div>
                <div className="flex gap-6 mt-3">
                    <div className= 'flex flex-col'>
                        <CarImage imageUrl={auction.imageUrl} thumbnail={false} />
                        <div className="flex flex-col gap-3 mr-3">
                            <div className="flex gap-3">
                                <MetaCard label="Mileage" value={auction.mileage} />
                                <MetaCard label="Color" value={auction.color} />
                                <MetaCard label="Year" value={auction.year} />
                                <MetaCard label="Seller" value={auction.seller} />
                            </div>
                            <MetaCard label="Description" value={auction.description} /> 
                        </div>
                    </div>
                    <div className="flex flex-col w-1/2">
                    <BidPanel bids={bids} auction={auction} />
                    </div>
                </div>
            </div>
        </AuctionStatusProvider>
    );
}