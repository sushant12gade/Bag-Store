import React, { useState, useEffect } from 'react';

const HeroBanner = () => {
    // Carousel State
    const [currentSlide, setCurrentSlide] = useState(0);

// static slide data for banner
    const slides = [
        {
            id: 0,
            image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop', // A mountain/lake image matching the vibe
            title: "MEN'S BAGS",
            subtitle: "2025 Collection",
            buttonText: "Shop Now"
        },
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop',
            title: "TRAVEL GEAR",
            subtitle: "Explore The World",
            buttonText: "Discover"
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=2000&auto=format&fit=crop',
            title: "OFFICE ESSENTIALS",
            subtitle: "Professional Backpacks",
            buttonText: "View Deals"
        }
    ];

  // auto change slide every 5 sec
// clear interval on unmount
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 5000); // Change slide every 5 seconds
        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <section className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] flex items-center overflow-hidden group">

        {/* /* background images (fade effect) */ }
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                    style={{
                        backgroundImage: `url("${slide.image}")`,
                        backgroundPosition: 'center',
                        backgroundSize: 'cover',
                        backgroundRepeat: 'no-repeat'
                    }}
                >
                    {/* /* dark overlay for readability */ }
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>
            ))}

            {/* Hero Content (Changes based on current slide) */}
            <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8">
                <div className="max-w-xl transition-all duration-500 transform translate-y-0 opacity-100" key={currentSlide}>
                    <h1
                        className="text-white font-extrabold text-5xl md:text-6xl lg:text-[72px] tracking-tight leading-none mb-4 animate-fade-up-delay"
                        style={{ fontFamily: 'var(--font-jakarta)' }}
                    >
                        {slides[currentSlide].title}
                    </h1>
                    <p className="text-2xl md:text-3xl text-white font-medium tracking-wide mb-8">
                        {slides[currentSlide].subtitle}
                    </p>

                    <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3.5 rounded-sm text-sm font-semibold transition-all hover:shadow-lg">
                        {slides[currentSlide].buttonText}
                    </button>
                </div>
            </div>

            {/* Carousel Navigation Dots */}
            <div className="absolute bottom-10 left-4 sm:left-6 lg:left-8 z-10 flex space-x-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* "Hi!" Chat Box (Bottom Right) */}
            <div className="absolute bottom-8 right-8 z-20">
                <button className="bg-primary text-primary-foreground px-4 py-2.5 rounded shadow-xl flex items-center gap-2 font-bold hover:bg-primary/90 transition-colors">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z" />
                    </svg>
                    Hi!
                </button>
            </div>

        </section>
    );
};

export default HeroBanner;