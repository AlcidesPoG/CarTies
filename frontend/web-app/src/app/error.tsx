'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Bug } from "lucide-react"
import { useEffect } from "react"


export default function ERrorPage({error, retry,} : 
    {error: Error & {digest?: string}
    retry: () => void

}) {
    useEffect(() => {
        console.error(error)
    }, [error])

    return (
        <Card className="flex flex-col items-center justify-center gap-3 w-2/3 mx-auto my-auto py-10">
            <CardHeader className="Flex items-center justify-center">
                <div   className="flex flex-col items-center gap-2">
                  <Bug className ="h-32 w-32"/>
                  <h2 className="text-3xl font-semibold text-destructive whitespace-nowrap">Server error!</h2>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex justify-center text-muted-foreground text-xl">
                    {process.env.NODE_ENV === "development" ? error.message : "An unexpected error ocurred."}
                </div>
            </CardContent> 
            <CardFooter>
                <Button onClick = {
                    () => retry()
                }>
                    try again
                </Button>
            </CardFooter>
            
        </Card>
    )
}