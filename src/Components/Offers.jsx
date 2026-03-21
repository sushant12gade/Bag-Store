import React, { useState } from 'react';

// data for offer cards
const offerSlides = [
    {
        id: 0,
        image: 'https://images.unsplash.com/photo-1504198458649-3128b932f49e?auto=format&fit=crop&q=80&w=800',
        title: 'Sport Bags',
        subtitle: 'Durable and spacious',
        button: 'Shop Now'
    },
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=1000',
        title: 'Exclusive Collection',
        subtitle: "Don't miss the last opportunity",
        button: '50% OFF'
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800',
        title: 'Tech Accessories',
        subtitle: 'Upgrade your setup',
        button: 'View Deals'
    }
];

const Offers = () => {
    const [currentIndex, setCurrentIndex] = useState(1);

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev === 0 ? offerSlides.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev === offerSlides.length - 1 ? 0 : prev + 1));
    };

    return (
        <section className="py-16 bg-card overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

          {/* Video bnner */}
                <div className="relative w-full aspect-[21/9] md:h-[400px] mb-16 rounded overflow-hidden group cursor-pointer bg-black">
                    <img
                        src="https://images.unsplash.com/photo-1605464315542-bda3e2f4e605?auto=format&fit=crop&q=80&w=2070"
                        alt="Marshall Earbuds Promotional Video"
                        className="w-full h-full object-cover opacity-80 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
                            <svg className="w-8 h-8 md:w-10 md:h-10 text-gray-900 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* offer heading and subheading */}
                <h2
                    className="text-3xl md:text-4xl font-medium text-center mb-12 text-[#1E3A8A]"
                    style={{ fontFamily: 'var(--font-jakarta)' }}
                >
                    Offers
                </h2>

              
                <div className="relative w-full h-[250px] md:h-[400px] flex items-center">
                    {offerSlides.map((slide, index) => {
                        let position = 'right';
                        if (index === currentIndex) position = 'center';
                        else if (index === (currentIndex - 1 + offerSlides.length) % offerSlides.length) position = 'left';

                        let transformStyle = {};
                        if (position === 'center') {
                            transformStyle = { transform: 'translateX(-50%) scale(1)', zIndex: 20, opacity: 1 };
                        } else if (position === 'left') {
                            transformStyle = { transform: 'translateX(calc(-150% - 2rem)) scale(0.9)', zIndex: 10, cursor: 'pointer' };
                        } else if (position === 'right') {
                            transformStyle = { transform: 'translateX(calc(50% + 2rem)) scale(0.9)', zIndex: 10, cursor: 'pointer' };
                        }

                        return (
                            <div
                                key={slide.id}
                                onClick={() => position !== 'center' && setCurrentIndex(index)}
                                className="absolute left-[50%] w-[75%] md:w-[50%] h-full transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] rounded-sm overflow-hidden"
                                style={transformStyle}
                            >
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="w-full h-full object-cover"
                                />

                               {/* show overlay on all items */}
                                {position === 'center' && (
                                    <div className="absolute bottom-0 left-0 right-0 h-1/3 min-h-[100px] bg-black/75 flex flex-row items-center justify-between px-6 sm:px-8 py-4 backdrop-blur-sm animate-fade-up-delay">
                                        <div className="flex flex-col">
                                            <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-white mb-1 tracking-wide" style={{ fontFamily: 'var(--font-jakarta)' }}>
                                                {slide.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-gray-300 font-medium">
                                                {slide.subtitle}
                                            </p>
                                        </div>
                                        <button className="bg-[#F97316] hover:bg-[#EA580C] text-white px-4 sm:px-6 py-2.5 rounded-sm text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shadow-md">
                                            {slide.button}
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

            {/* carousel controls */}
                <div className="flex justify-center items-center gap-4 mt-12">
                    <button
                        onClick={handlePrev}
                        className="w-10 h-10 flex items-center justify-center border border-border rounded-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors bg-white shadow-sm"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={handleNext}
                        className="w-10 h-10 flex items-center justify-center border border-border rounded-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors bg-white shadow-sm"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

            </div>
        </section>
    );
};

export default Offers;