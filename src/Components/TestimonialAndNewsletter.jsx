import React, { useState, useEffect } from 'react';

const testimonials = [
    {
        id: 1,
        text: "We needed a way to make a lasting impression at trade shows, and Cosmo Promos delivered! Their design team created eye-catching promotional items that perfectly captured our brand. The quality was outstanding, and we've seen a significant increase in booth traffic and lead generation.",
        author: "Helena Gibbson"
    },
    {
        id: 2,
        text: "The customized corporate gift sets we ordered for our end-of-year client appreciation were a massive hit. The attention to detail, premium packaging, and flawless logo integration made us look incredibly professional. Highly recommended!",
        author: "Marcus Vance"
    },
    {
        id: 3,
        text: "Fast shipping, incredible customer service, and the water bottles we ordered look stunning. They guided us through the entire design process and ensured everything was perfect before production. We will definitely be ordering again.",
        author: "Sarah Jenkins"
    }
];

const TestimonialAndNewsletter = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    // Testimonial Auto-Rotate State
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000); // Rotates every 6 seconds
        return () => clearInterval(timer);
    }, []);

    const handleSubscribe = (e) => {
        e.preventDefault();
        setError('');
        setSuccess(false);
        if (!email) {
            setError('Email address is required.'); return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('Please enter a valid email address.'); return;
        }
        setSuccess(true);
        setEmail('');
        setTimeout(() => setSuccess(false), 3000);
    };

    return (
        <div className="bg-background">

        {/* testimonials */}
            <section className="py-16 md:py-24 bg-[#FAFAFA] border-y border-border">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                    <h2 className="text-3xl md:text-4xl font-medium text-[#1E3A8A] mb-8" style={{ fontFamily: 'var(--font-jakarta)' }}>
                        Testimonials
                    </h2>

                    <div className="w-14 h-14 bg-[#333333] text-white flex items-center justify-center mx-auto mb-8">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                    </div>

                 {/* rotating text */}
                    <div className="h-[120px] sm:h-[100px] flex flex-col items-center justify-center">
                        <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-medium max-w-3xl animate-fade-up-delay key={activeIndex}">
                            {testimonials[activeIndex].text}
                        </p>
                        <h4 className="mt-6 font-medium text-primary tracking-wide text-sm">
                            {testimonials[activeIndex].author}
                        </h4>
                    </div>

                    {/* Dots */}
                    <div className="flex justify-center space-x-3 mt-8">
                        {testimonials.map((_, idx) => (
                            <span
                                key={idx}
                                onClick={() => setActiveIndex(idx)}
                                className={`w-2 h-2 rounded-full cursor-pointer transition-colors ${idx === activeIndex ? 'bg-primary' : 'bg-gray-300 hover:bg-gray-400'}`}
                            ></span>
                        ))}
                    </div>
                </div>
            </section>

            {/* newsletter */}
            <section className="bg-card py-16 md:py-20 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Newsletter */}
                    <div className="flex flex-col justify-center pr-0 lg:pr-8">
                        <h2 className="text-3xl font-medium text-[#1E3A8A] mb-2" style={{ fontFamily: 'var(--font-jakarta)' }}>
                            Weekly Newsletter
                        </h2>
                        <p className="text-xl text-gray-600 mb-6 font-medium">
                            New Arrivals, Hot Deals &<br />Expert Tips
                        </p>
                        <p className="text-xs text-gray-500 mb-8 leading-relaxed max-w-sm">
                            We're committed to helping you grow your brand. That's why we're always here to share valuable insights, exclusive offers, and the latest trends in promotional products. Whether you're launching a campaign, planning an event, or simply want to elevate your brand presence.
                        </p>

                        <form onSubmit={handleSubscribe} className="relative w-full max-w-md">
                            <div className="flex w-full shadow-sm">
                                <div className="relative flex-grow">
                                    {/* Email Icon */}
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <input
                                        type="text"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Email Address"
                                        className="w-full bg-[#FAFAFA] text-gray-700 text-xs py-3 pl-10 pr-4 focus:outline-none border border-gray-200 focus:border-primary"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="bg-[#F97316] hover:bg-[#EA580C] text-white px-6 py-3 text-xs font-bold transition-colors flex items-center whitespace-nowrap"
                                >
                                    Subscribe
                                    <svg className="w-3 h-3 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </button>
                            </div>
                            {error && <p className="absolute -bottom-6 left-0 text-xs text-red-500">{error}</p>}
                            {success && <p className="absolute -bottom-6 left-0 text-xs text-green-600">Successfully subscribed!</p>}
                        </form>
                    </div>

                    {/*Travel Promo */}
                    <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[350px] bg-[#00AEEF] group cursor-pointer">
                        <img
                            src="https://images.unsplash.com/photo-1553531384-cc64ac80f931?auto=format&fit=crop&q=80&w=800"
                            alt="Travel Accessories"
                            className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-6 left-6">
                            <h3 className="text-3xl font-medium text-white leading-tight" style={{ fontFamily: 'var(--font-jakarta)' }}>
                                Travel<br />Accessories
                            </h3>
                        </div>
                        <div className="absolute bottom-6 right-6">
                            <span className="text-white text-sm font-medium hover:underline">View Products</span>
                        </div>
                    </div>

                    {/*  Gift Sets Promo */}
                    <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[350px] bg-[#333333] group cursor-pointer">
                        <img
                            src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&q=80&w=800"
                            alt="Gift Sets"
                            className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <p className="text-xs text-gray-300 mb-1">Collection of 2025</p>
                            <h3 className="text-4xl font-medium text-white mb-4" style={{ fontFamily: 'var(--font-jakarta)' }}>
                                Gift Sets
                            </h3>
                            <button className="bg-[#F97316] hover:bg-[#EA580C] text-white px-6 py-2 text-sm font-bold transition-colors shadow-lg">
                                Shop Now
                            </button>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default TestimonialAndNewsletter;