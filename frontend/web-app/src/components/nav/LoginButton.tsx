'use client'
import { authClient } from "@/lib/auth-client";
import { Button } from "../ui/button";

type Props = {
    callbackUrl?: string;
}
export default function LoginButton({callbackUrl = "/" }: Props) {
    return (
        <Button variant="outline"
        size="lg"
        onClick={() => authClient.signIn.social({
            provider:"duende",
            callbackURL: "/session"
        })}>
            Login
        </Button>
    );
}