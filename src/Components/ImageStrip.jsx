import React from 'react';

const stripImages = [
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400", // Notebook/Pen
    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=400", // Blue Bag
    "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=400", // Orange Mouse/Tech
    "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=400", // Mugs
    "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&q=80&w=400", // Folder/Padfolio
    "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?auto=format&fit=crop&q=80&w=400", // Keychains/Lanyards
];

const ImageStrip = () => {
    return (
        <div className="w-full flex flex-row overflow-hidden">
            {stripImages.map((src, index) => (
                <div key={index} className="w-1/2 md:w-1/3 lg:w-1/6 aspect-square relative group">
                    <img
                        src={src}
                        alt={`Promotional Item ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Optional hover overlay to make it interactive */}
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
            ))}
        </div>
    );
};

export default ImageStrip;