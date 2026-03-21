import React, { useState, useRef } from 'react';

//Categories
const categories = [
  { id: 1, name: 'Apparel', image: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&q=80&w=400' },
  { id: 2, name: 'Bags', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=400' },
  { id: 3, name: 'Drinkware', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=400' },
  { id: 4, name: 'Lanyards', image: 'https://plus.unsplash.com/premium_photo-1691223714409-b0cb1629f0f7?q=80&w=1220&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
  { id: 5, name: 'Tech', image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&q=80&w=400' },
  { id: 6, name: 'Office', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8b2ZmaWNlfGVufDB8fDB8fHww' },
  { id: 7, name: 'Gifts', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=400' },
  { id: 8, name: 'Travel', image: 'https://images.unsplash.com/photo-1553531384-cc64ac80f931?auto=format&fit=crop&q=80&w=400' },
  { id: 9, name: 'Health', image: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=400' },
  { id: 10, name: 'Headwear', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=400' },
  { id: 11, name: 'Notebooks', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=400' },
  { id: 12, name: 'Writing', image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&q=80&w=400' }
];

// Helper Component for Image Loading
const CategoryImage = ({ src, alt }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full h-full bg-muted">
      {/* Skeleton Shimmer runs until image loads */}
      {!isLoaded && <div className="absolute inset-0 skeleton-shimmer"></div>}
      <img
        src={src}
        alt={alt}
        loading="lazy" // Native browser lazy loading
        onLoad={() => setIsLoaded(true)} // Triggers when image finishes downloading
        className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};

const TopCategories = () => {
  const scrollContainerRef = useRef(null);

  // Scroll function for the buttons
  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth / 2; // Scroll by half the container width
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-16 bg-card">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        <h2
          className="text-3xl md:text-4xl font-medium text-center mb-10 text-[#1E3A8A]"
          style={{ fontFamily: 'var(--font-jakarta)' }}
        >
          Top Categories
        </h2>

        {/* Carousel Container (Hides scrollbar, enables smooth snap scrolling) */}
        <div className="relative group">
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-6 snap-x snap-mandatory scrollbar-hide pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {categories.map((category) => (
              <div
                key={category.id}
                className="relative flex-none w-[80%] sm:w-[45%] lg:w-[calc(25%-1.125rem)] snap-start cursor-pointer overflow-hidden rounded-sm group"
              >
                {/* 1:1 Aspect Ratio Box */}
                <div className="aspect-square w-full">
                  <CategoryImage src={category.image} alt={category.name} />
                </div>

                {/* White Label Badge */}
                <div className="absolute bottom-5 left-0 right-0 flex justify-center">
                  <span className="bg-white text-gray-900 text-sm font-semibold px-5 py-1.5 shadow-sm transform transition-transform group-hover:-translate-y-1">
                    {category.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={() => scroll('left')}
            className="w-10 h-10 flex items-center justify-center border border-border rounded text-muted-foreground hover:border-primary hover:text-primary transition-colors bg-white shadow-sm hover:shadow-md"
            aria-label="Scroll Left"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-10 h-10 flex items-center justify-center border border-border rounded text-muted-foreground hover:border-primary hover:text-primary transition-colors bg-white shadow-sm hover:shadow-md"
            aria-label="Scroll Right"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

      </div>

      {/* Tailwind Utility to hide scrollbars globally if needed, though inline styles handle it above */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}} />
    </section>
  );
};

export default TopCategories;