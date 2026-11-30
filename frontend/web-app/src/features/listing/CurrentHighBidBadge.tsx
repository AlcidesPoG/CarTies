"use client"
import { useSignalR } from "@/context/signalRContext";
import { Bid } from "@/lib/types";
import { usdFormatter } from "@/lib/utils";
import clsx from "clsx";
import { useEffect, useState } from "react";

type Props = {
    amount?: number;
    reservePrice: number;
    auctionId: string;
}


export default function CurrentHighBidBadge({amount, reservePrice, auctionId}: Props) {
    const connection = useSignalR();
    const [currentAmount, setCurrentAmount] = useState(amount);
    const text = currentAmount ? `${usdFormatter.format(currentAmount)}` : "No bids";

    useEffect(() => {
        if(!connection) return;

        const handleBidPlaced = (bid: Bid) => {
            if (bid.auctionId !== auctionId) return;
            if(!bid.bidStatus.includes("Accepted")) return;
            
            setCurrentAmount(bid.amount)
        }

        connection.on("BidPlaced", handleBidPlaced);
        
        return () => {
            connection.off("BidPlaced", handleBidPlaced);
        }
    })

    return (
        <div className={clsx("border-2 border-white text-white py-1 px-2 rounded-lg", {
            "bg-green-600": amount && amount >= reservePrice, 
            "bg-amber-600": amount && amount < reservePrice,
            "bg-red-600": !amount 
        })}>
            {text}
        </div>
    );
}

