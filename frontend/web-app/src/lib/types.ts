export type PagedResult<T> = {
  results: Auction[];
  pageCount: number;
  totalCount: number;
};

export type Auction = {
  id: string;
  reservePrice: number;
  seller: string;
  winner?: string;
  souldAmount: number;
  currentHighBid: number;
  createAt: string;
  updateAt: string;
  auctionEnd: string;
  status: string;
  make: string;
  model: string;
  color: string;
  description: string;
  year: number;
  mileage: number;
  imageUrl: string;
};

export type Bid = {
  id: string;
  auctionId: string;
  bidder: string;
  bidTime: string;
  amount: number;
  bidStatus: string;
};
