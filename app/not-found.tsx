import Link from "next/link"
import { PageShell } from "@/components/page-shell"

export default function NotFound() {
    return (
        <PageShell>
            <div className="min-h-[50vh] flex flex-col justify-center py-20">
                <h1 className="display mb-6 text-[clamp(3rem,10vw,8rem)] !leading-none">page not found</h1>
                <p className="text-lg text-muted-foreground mb-8">
                    the page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <Link href="/" className="btn w-fit">
                    back to home
                </Link>
            </div>
        </PageShell>
    )
}
