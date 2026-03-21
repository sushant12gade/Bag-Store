import React from 'react';

// 1. Local JSON Data Structure For Product Data
const productsData = [
    {
        "id": 1,
        "title": "Travel Document Case",
        "category": "Travel Accessories",
        "price": 29.99,
        "originalPrice": 49.99,
        "badge": null,
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400"
    },
    {
        "id": 2,
        "title": "Canvas Crossbody Bag",
        "category": "Bags",
        "price": 34.99,
        "originalPrice": null,
        "badge": "HOT",
        "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=400"
    },
    {
        "id": 3,
        "title": "Utility Laptop Backpack",
        "category": "Office",
        "price": 89.99,
        "originalPrice": 120.00,
        "badge": "-25%",
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400"
    },
    {
        "id": 4,
        "title": "Athletic Sling Bag",
        "category": "Sports",
        "price": 45.00,
        "originalPrice": null,
        "badge": null,
        "image": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=400"
    },
    {
        "id": 5,
        "title": "Smart Vacuum Flask",
        "category": "Accessories",
        "price": 24.99,
        "originalPrice": 35.00,
        "badge": "NEW",
        "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=400"
    },
    {
        "id": 6,
        "title": "Waterproof Bluetooth Speaker",
        "category": "Electronics",
        "price": 59.99,
        "originalPrice": null,
        "badge": null,
        "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=400"
    },
    {
        "id": 7,
        "title": "Nylon Camera Insert",
        "category": "Photography",
        "price": 39.99,
        "originalPrice": 55.00,
        "badge": "HOT",
        "image": "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400"
    },
    {
        "id": 8,
        "title": "Premium Leather Diary",
        "category": "Stationery",
        "price": 19.99,
        "originalPrice": null,
        "badge": null,
        "image": "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400"
    }
];

export default function FeaturedProducts() {
    return (
        <section className="py-16 md:py-24 bg-secondary/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                 {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground" style={{ fontFamily: 'var(--font-jakarta)' }}>
                        Featured Products
                    </h2>
                    <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
                    {productsData.map((product) => (
                        <div key={product.id} className="group flex flex-col bg-card rounded-lg overflow-hidden border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">

                            {/* Image Container */}
                            <div className="relative aspect-square overflow-hidden bg-white p-4 flex items-center justify-center">
                                {product.badge && (
                                    <span className={`absolute top-3 left-3 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider z-10 
                    ${product.badge === 'HOT' ? 'bg-destructive text-destructive-foreground' :
                                            product.badge === 'NEW' ? 'bg-primary text-primary-foreground' :
                                                'bg-foreground text-background'}`}>
                                        {product.badge}
                                    </span>
                                )}
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                                    loading="lazy"
                                />

                                {/* Hover Overlay Actions */}
                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <button className="bg-white p-2 rounded-full shadow-md text-foreground hover:text-primary hover:scale-110 transition-all">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                    </button>
                                    <button className="bg-white p-2 rounded-full shadow-md text-foreground hover:text-primary hover:scale-110 transition-all">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                    </button>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="p-5 flex flex-col flex-grow">
                                <span className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-medium">
                                    {product.category}
                                </span>
                                <h3 className="text-sm font-semibold text-foreground mb-2 line-clamp-2 flex-grow hover:text-primary cursor-pointer transition-colors">
                                    {product.title}
                                </h3>

                                <div className="flex items-center gap-2 mt-auto pt-2">
                                    <span className="text-lg font-bold text-primary">
                                        ${product.price.toFixed(2)}
                                    </span>
                                    {product.originalPrice && (
                                        <span className="text-sm text-muted-foreground line-through decoration-muted-foreground/50">
                                            ${product.originalPrice.toFixed(2)}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="mt-12 text-center">
                    <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded text-sm font-semibold transition-all shadow-md hover:shadow-primary/30 hover:-translate-y-0.5">
                        View All Products
                    </button>
                </div>

            </div>
        </section>
    );
}