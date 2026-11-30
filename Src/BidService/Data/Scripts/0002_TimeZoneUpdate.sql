ALTER TABLE auctions
ALTER COLUMN auctionend TYPE timestamptz Using auctionend AT TIME ZONE 'UTC';


ALTER TABLE bids
ALTER COLUMN bidtime TYPE timestamptz Using bidtime AT TIME ZONE 'UTC';