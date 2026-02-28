"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

export function HeroCarousel({ slides }: { slides: any[] }) {
    const plugin = React.useRef(
        Autoplay({ delay: 5000, stopOnInteraction: true })
    )

    if (!slides || slides.length === 0) return null

    return (
        <Carousel
            plugins={[plugin.current]}
            className="w-full relative group"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
            opts={{ loop: true }}
        >
            <CarouselContent>
                {slides.map((slide) => (
                    <CarouselItem key={slide.id} className="relative w-full">
                        {/* 16:5 Desktop aspect ratio placeholder (h-[400px] or h-[600px] typically). 
                            Here we use object-cover to handle the exact box model. 
                            Min-height ensures it isn't completely flat if content is empty.
                         */}
                        <div className="relative w-full overflow-hidden rounded-xl h-[450px] md:h-[550px]">
                            {/* Responsive Images via picture element */}
                            <picture>
                                <source media="(min-width: 768px)" srcSet={slide.desktopImageUrl} />
                                <img
                                    src={slide.mobileImageUrl}
                                    alt={slide.title}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            </picture>

                            {/* Dark gradient overlay for text legibility */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6 md:p-12 text-white">
                                <div className="max-w-2xl space-y-4">
                                    {slide.subtitle && (
                                        <p className="text-sm md:text-base font-medium tracking-wider text-primary-foreground/90 uppercase">
                                            {slide.subtitle}
                                        </p>
                                    )}
                                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                                        {slide.title}
                                    </h2>
                                    {slide.description && (
                                        <p className="text-sm md:text-lg text-white/80 line-clamp-2 md:line-clamp-3">
                                            {slide.description}
                                        </p>
                                    )}
                                    {slide.ctaText && slide.ctaLink && (
                                        <div className="pt-2">
                                            <Button asChild size="lg" className="font-semibold shadow-lg">
                                                <Link href={slide.ctaLink}>
                                                    {slide.ctaText}
                                                </Link>
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>

            {/* Navigation arrows (hidden on mobile, shown on hover for desktop) */}
            <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
            </div>
        </Carousel>
    )
}
