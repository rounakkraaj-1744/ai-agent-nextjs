import ReportSection from "@/components/ReportSection";
import { Suspense } from "react";

export default function Report () {
    return (
        <Suspense fallback={<div className="min-h-screen bg-pf-parchment flex items-center justify-center text-pf-navy/40">Loading workspace...</div>}>
            <ReportSection/>
        </Suspense>
    )
}