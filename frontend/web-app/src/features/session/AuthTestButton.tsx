'use client'

import { Button } from "@/components/ui/button";
import { useState, useTransition } from "react";
import { getAuthTest } from "./actions";
import { FetchResult } from "@/lib/fetch-wrapper";

function AuthTestButton() {
    const [result, setResult] = useState<FetchResult<string> | null>(null)
    const [isPending, startTransition] = useTransition();
    return (
        <div className="flex flex-col gap-3">
            <Button disabled={isPending}
            onClick={() => {
                setResult(null);
                startTransition (async () => {
                    setResult( await getAuthTest());
                })
            }}>
                {isPending ? "Testing endpoint..." : "Test auth"}
            </Button>
            {result && (<div className="rounded border border-foreground flex flex-col gap-3">
                <div>HTTP {result.ok ? 200 : result.status}</div>
                <pre>{result.ok ? result.data : result.error}</pre>
            </div>)}
        </div>
    );
}

export default AuthTestButton;