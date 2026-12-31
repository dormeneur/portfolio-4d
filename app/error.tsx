"use client"

import { useEffect } from "react"
import Link from "next/link"
import { PageShell } from "@/components/page-shell"

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        console.error(error)
    }, [error])

    return (
        <PageShell>
            <div className="min-h-[50vh] flex flex-col justify-center py-20">
                <h1 className="display mb-6 text-[clamp(3rem,10vw,8rem)] !leading-none">something went wrong</h1>
                <p className="text-lg text-muted-foreground mb-8">
                    an unexpected error occurred. try again, or head back home.
                </p>
                <div className="flex gap-3">
                    <button onClick={reset} className="btn">
                        try again
                    </button>
                    <Link href="/" className="btn">
                        back to home
                    </Link>
                </div>
            </div>
        </PageShell>
    )
}
