import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getListingDetails } from "@/features/listing/actions";
import AuctionForm from "@/features/listing/AuctionForm";
import { getCurrentUser } from "@/lib/auth";
import NotFound from "next/dist/client/components/builtin/not-found"
import { redirect } from "next/navigation";

export default async function EditPage(props: PageProps<"/listings/[id]">) {
    const user = await getCurrentUser();
    const {id}  = await props.params;
    const result = await getListingDetails(id);

    if(!result.ok && result.status === 404) return NotFound();
    if(!result.ok) throw new Error(result.error);

    if (result.ok && result.data.seller !== user?.username) return redirect(`/listings/${id}`)
    
    const {data:auction} = result

    if(!auction) return NotFound();
    return (
        <Card className="w-3/4 mx-auto">
            <CardHeader>
                <CardTitle className="text 2xl font-semibold">Update your listing</CardTitle>
                <CardDescription>whilst there are no bids you can edit your listing</CardDescription>
            </CardHeader>
            <Separator/>
            <CardContent>
                <AuctionForm auction={result.data} />
            </CardContent>

        </Card>
    );
}