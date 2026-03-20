"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useCallback } from "react";
import { Presentation } from "@slideskit/core";
import "@slideskit/core/styles.css";

import plotTwistPresentation from "@/presentations/plotTwist";

function PlotTwistContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const slideFromUrl = Math.max(1, parseInt(searchParams.get("slide") ?? "1", 10));
    const slideIndex = slideFromUrl - 1;

    const handleSlideChange = useCallback(
        (index) => {
            router.replace(`/plot-twist?slide=${index + 1}`, { scroll: false });
        },
        [router],
    );

    return (
        <Presentation
            presentation={plotTwistPresentation}
            homeLink="/"
            initialSlide={slideIndex}
            slide={slideIndex}
            onSlideChange={handleSlideChange}
        />
    );
}

export default function PlotTwistPage() {
    return (
        <div className="min-h-screen bg-[#344e41]">
            <Suspense fallback={<div className="min-h-screen bg-[#344e41]" />}>
                <PlotTwistContent />
            </Suspense>
        </div>
    );
}
