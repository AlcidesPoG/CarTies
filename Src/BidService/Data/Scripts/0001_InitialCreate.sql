CREATE TABLE IF NOT EXISTS auctions (
	id text PRIMARY KEY,
	auctionend timestamp without time zone NOT NULL,
	seller text NOT NULL,
	reservePrice integer NOT NULL,
	finished boolean NOT NULL default false
);

CREATE TABLE IF NOT EXISTS bids (
	id text PRIMARY KEY,
	auctionid text NOT NULL,
	bidder text not null,
	bidtime timestamp without time zone not null,
	amount integer not null,
	bidstatus integer not null
);

CREATE INDEX IF NOT EXISTS ix_bids_auctionId ON bids(auctionid);