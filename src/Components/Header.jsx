import React, { useEffect, useState } from 'react';

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

// state for dark mode and mobile menu
// toggle 'dark' class on root element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <header className="w-full bg-background border-b border-border transition-colors duration-300 relative z-50">
      
     {/* top strip (offer + quick links) */}
      <div className="bg-secondary text-secondary-foreground text-xs py-2 px-4 sm:px-6 lg:px-8 flex justify-center sm:justify-between items-center transition-colors duration-300 text-center sm:text-left">
        <p className="tracking-wide font-medium">Free Shipping on All Orders Over $50</p>
        <div className="hidden sm:flex space-x-4">
          <a href="#" className="hover:text-primary transition-colors">My Account</a>
          <a href="#" className="hover:text-primary transition-colors">Contact</a>
          <a href="#" className="hover:text-primary transition-colors">Help Center</a>
          <div className="flex items-center cursor-pointer hover:text-primary transition-colors">
            <span>English</span>
            <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>
      </div>

{/* main header */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">

    {/* logo (icon + brand text) */}
        <div className="flex items-center flex-shrink-0 cursor-pointer">
          <div className="mr-1 sm:mr-2">
            <svg className="w-7 h-7 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 8V6C16 3.79086 14.2091 2 12 2C9.79086 2 8 3.79086 8 6V8" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
              <path d="M4 10C4 8.89543 4.89543 8 6 8H18C19.1046 8 20 8.89543 20 10V20C20 21.1046 19.1046 22 18 22H6C4.89543 22 4 21.1046 4 20V10Z" fill="#F97316" />
              <path d="M4 14L10 20H6C4.89543 20 4 19.1046 4 18V14Z" fill="#1E3A8A" />
              <circle cx="9" cy="12" r="1.5" fill="white" />
              <circle cx="15" cy="12" r="1.5" fill="white" />
            </svg>
          </div>
          <div className="flex items-center font-bold text-base sm:text-lg md:text-xl tracking-tight" style={{ fontFamily: 'var(--font-jakarta)' }}>
            <span className="text-[#F97316]">ONLINE</span>
            <span className="text-[#1E3A8A] ml-1">SHOPPING</span>
          </div>
        </div>

{/* search (desktop only) */}
        <div className="hidden lg:flex flex-1 max-w-xl xl:max-w-2xl mx-8">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search here.."
              className="w-full bg-secondary/80 text-sm text-foreground rounded-md py-2.5 pl-4 pr-10 focus:outline-none focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground"
            />
            <button className="absolute right-0 top-0 mt-2.5 mr-3 text-muted-foreground hover:text-primary transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
          </div>
        </div>

     {/* actions (icons section) */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
        {/* dark mode toggle */}
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="text-muted-foreground hover:text-primary transition-colors p-1" aria-label="Toggle Dark Mode">
            {isDarkMode ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            )}
          </button>

  {/* compare icon (hidden on mobile) */}
          <button className="hidden sm:flex relative w-10 h-10 items-center justify-center rounded border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-background">2</span>
          </button>

   {/* wishlist */}
          <button className="hidden md:flex w-10 h-10 items-center justify-center rounded border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </button>

      {/* cart */}
          <button className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          </button>

  {/* user profile */}
          <button className="hidden sm:flex w-10 h-10 items-center justify-center rounded border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </button>

      {/* mobile menu toggle */}
          <button 
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>

        </div>
      </div>
{/* desktop nav */}
      <nav className="hidden lg:block border-t border-border">
        <ul className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-[13px] font-semibold text-foreground relative">
          
          <li className="py-3 hover:text-primary cursor-pointer transition-colors">2025 New Products</li>
          
 {/* dropdown using css hover */}
          {/* <li className="py-3 flex items-center hover:text-primary cursor-pointer transition-colors group">
            Apparel <ChevronDown />
            <div className="absolute top-full left-0 mt-0 w-48 bg-card border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <ul className="flex flex-col text-sm text-muted-foreground py-2">
                <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">T-Shirts</li>
                <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Jackets & Outerwear</li>
                <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Activewear</li>
                <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Headwear</li>
              </ul>
            </div>
          </li> */}

<li className="relative py-3 flex items-center hover:text-primary cursor-pointer transition-colors group">
  Apparel <ChevronDown />

  {/* dropdown */}
  <div className="absolute top-full left-0 mt-0 w-52 bg-card border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
    <ul className="flex flex-col text-sm text-muted-foreground py-2">
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">T-Shirts</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Jackets & Outerwear</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Activewear</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Headwear</li>
    </ul>
  </div>
</li>




          <li className="py-3 hover:text-primary cursor-pointer transition-colors">Bags</li>
          
          {/* DRINKWARE with Pure CSS Dropdown */}
          <li className="py-3 flex items-center hover:text-primary cursor-pointer transition-colors group">
            Drinkware <ChevronDown />
            <div className="absolute top-full left-[25%] mt-0 w-48 bg-card border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <ul className="flex flex-col text-sm text-muted-foreground py-2">
                <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Water Bottles</li>
                <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Coffee Mugs</li>
                <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Tumblers</li>
              </ul>
            </div>
          </li>

          <li className="py-3 hover:text-primary cursor-pointer transition-colors">Health & Wellness</li>
          <li className="py-3 hover:text-primary cursor-pointer transition-colors">Office</li>
          
          {/* <li className="py-3 flex items-center hover:text-primary cursor-pointer transition-colors">Tech <ChevronDown /></li> */}


<li className="py-3 flex items-center hover:text-primary cursor-pointer transition-colors group">
  Tech <ChevronDown />
  
  <div className="absolute top-full left-[55%] mt-0 w-48 bg-card border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
    <ul className="flex flex-col text-sm text-muted-foreground py-2">
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Headphones</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Speakers</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Smart Watches</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Power Banks</li>
    </ul>
  </div>
</li>

          
          {/* <li className="py-3 flex items-center hover:text-primary cursor-pointer transition-colors">Gifts <ChevronDown /></li> */}

          <li className="py-3 flex items-center hover:text-primary cursor-pointer transition-colors group">
  Gifts <ChevronDown />

  <div className="absolute top-full left-[65%] mt-0 w-48 bg-card border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
    <ul className="flex flex-col text-sm text-muted-foreground py-2">
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Corporate Gifts</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Gift Sets</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Customized Gifts</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Festive Gifts</li>
    </ul>
  </div>
</li>

          {/* <li className="py-3 flex items-center hover:text-primary cursor-pointer transition-colors">Tradeshow <ChevronDown /></li> */}

<li className="py-3 flex items-center hover:text-primary cursor-pointer transition-colors group">
  Tradeshow <ChevronDown />

  <div className="absolute top-full left-[75%] mt-0 w-48 bg-card border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
    <ul className="flex flex-col text-sm text-muted-foreground py-2">
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Booth Displays</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Banners & Stands</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Promotional Kits</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Giveaways</li>
    </ul>
  </div>
</li>

          {/* <li className="py-3 flex items-center hover:text-primary cursor-pointer transition-colors">Travel <ChevronDown /></li> */}


<li className="py-3 flex items-center hover:text-primary cursor-pointer transition-colors group">
  Travel <ChevronDown />

  <div className="absolute top-full left-[85%] mt-0 w-48 bg-card border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
    <ul className="flex flex-col text-sm text-muted-foreground py-2">
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Suitcases</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Travel Bags</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Accessories</li>
      <li className="px-4 py-2 hover:bg-secondary hover:text-primary transition-colors">Neck Pillows</li>
    </ul>
  </div>
</li>


        </ul>
      </nav>

     {/* mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-card border-b border-border shadow-2xl z-50 overflow-y-auto max-h-[80vh]">
          
       {/* mobile search */}
          <div className="p-4 border-b border-border">
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="Search here.." 
                className="w-full bg-input text-foreground text-sm rounded-md py-3 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="absolute right-0 top-0 mt-3 mr-3 text-muted-foreground">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </button>
            </div>
          </div>

      {/* mobile nav links */}
          <ul className="flex flex-col px-4 py-2 text-sm font-semibold text-foreground">
            <li className="py-3 border-b border-border hover:text-primary cursor-pointer">2025 New Products</li>
            <li className="py-3 border-b border-border flex justify-between items-center hover:text-primary cursor-pointer">Apparel <ChevronDown /></li>
            <li className="py-3 border-b border-border hover:text-primary cursor-pointer">Bags</li>
            <li className="py-3 border-b border-border flex justify-between items-center hover:text-primary cursor-pointer">Drinkware <ChevronDown /></li>
            <li className="py-3 border-b border-border hover:text-primary cursor-pointer">Health & Wellness</li>
            <li className="py-3 border-b border-border hover:text-primary cursor-pointer">Office</li>
            <li className="py-3 border-b border-border flex justify-between items-center hover:text-primary cursor-pointer">Tech <ChevronDown /></li>
            <li className="py-3 border-b border-border flex justify-between items-center hover:text-primary cursor-pointer">Gifts <ChevronDown /></li>
            <li className="py-3 flex justify-between items-center hover:text-primary cursor-pointer">Tradeshow <ChevronDown /></li>
          </ul>
        </div>
      )}

    </header>
  );
};
// small reusable chevron icon
const ChevronDown = () => (
  <svg className="w-3 h-3 ml-1 text-muted-foreground transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

export default Header;