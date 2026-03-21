import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-background border-t border-border pt-10 mt-10">

            {/* top badges strip (logos / trust indicators) */}
            <div className="w-full border-b border-border bg-[#F5F5F5]">
                <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-y md:divide-y-0 divide-white border-x border-white">

                       {/* asi badge */}
                    <div className="flex items-center justify-center py-6 bg-[#F5F5F5]">
                        <div className="flex flex-col items-center">
                            <div className="text-red-600 font-bold text-3xl italic tracking-tighter flex items-center">
                                <span className="text-4xl text-red-600 mr-1">@</span>asi
                            </div>
                            <span className="text-[8px] font-bold text-red-600 uppercase tracking-widest mt-1">5-Star Supplier</span>
                        </div>
                    </div>

                     {/* sage badge */}
                    <div className="flex items-center justify-center py-6 bg-[#F5F5F5]">
                        <div className="flex items-center text-red-700 font-bold">
                            <span className="text-3xl italic mr-1">A+</span>
                            <div className="flex flex-col leading-none">
                                <span className="text-xs">2025</span>
                                <span className="text-lg">SAGE</span>
                            </div>
                        </div>
                    </div>
  {/* upic badge */}
                    <div className="flex items-center justify-center py-6 bg-[#F5F5F5]">
                        <div className="flex flex-col items-center text-gray-800">
                            <span className="text-2xl font-serif font-bold italic tracking-wider">UPIC</span>
                            <span className="text-xs tracking-widest">COSMO01</span>
                        </div>
                    </div>

 {/* counselor badge */}
                    <div className="flex items-center justify-center py-6 bg-[#F5F5F5]">
                        <div className="bg-yellow-400 p-1.5 border border-yellow-500 shadow-sm flex flex-col items-center">
                            <span className="text-[10px] font-bold text-black uppercase">Counselor</span>
                            <span className="text-[8px] text-black font-semibold">Distributor Choice Awards</span>
                            <div className="w-full h-px bg-black my-0.5"></div>
                            <span className="text-[9px] font-bold text-black uppercase">Finalist</span>
                        </div>
                    </div>
  {/* ppai badge */}    
                    <div className="flex items-center justify-center py-6 bg-[#F5F5F5]">
                        <div className="flex items-center text-blue-900 font-bold">
                            <div className="w-6 h-6 rounded-full border-2 border-blue-900 flex items-center justify-center mr-2">
                                <div className="w-3 h-3 bg-blue-900 rounded-full"></div>
                            </div>
                            <div className="flex flex-col leading-none">
                                <span className="text-sm">PPAI CODE</span>
                                <span className="text-xs">& CONDUCT</span>
                            </div>
                        </div>
                    </div>

                   {/* simple circular badge */}
                    <div className="flex items-center justify-center py-6 bg-[#F5F5F5]">
                        <div className="w-12 h-12 rounded-full border border-blue-800 flex items-center justify-center text-blue-800 flex-col leading-none">
                            <span className="text-[8px] font-bold">We</span>
                            <span className="text-sm font-black uppercase">Are</span>
                        </div>
                    </div>

                </div>
            </div>

{/* main footer content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">

                   {/* categories */}
                    <div>
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-6" style={{ fontFamily: 'var(--font-jakarta)' }}>Categories</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground font-medium">
                            <li><a href="#" className="hover:text-primary transition-colors">Apparel</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Bags</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Backpacks</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Travel & Luggage</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Office</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Kids</a></li>
                        </ul>
                    </div>

                    {/* Information */}
                    <div>
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-6" style={{ fontFamily: 'var(--font-jakarta)' }}>Information</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground font-medium">
                            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Customer Service</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Orders & Returns</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Site Map</a></li>
                        </ul>
                    </div>

                  {/* useful links */}
                    <div>
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-6" style={{ fontFamily: 'var(--font-jakarta)' }}>Useful Links</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground font-medium">
                            <li><a href="#" className="hover:text-primary transition-colors">Store Location</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">My Account</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Order Tracking</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Size Guide</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">FAQs</a></li>
                        </ul>
                    </div>

               {/* contaact and social */}
                    <div>
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-6" style={{ fontFamily: 'var(--font-jakarta)' }}>Contact Us</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                            <li className="flex items-start">
                                <svg className="w-5 h-5 mr-3 mt-0.5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <span>123 Bag Street, New York, NY 10001, USA</span>
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 mr-3 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 mr-3 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                <span>support@bagandbag.com</span>
                            </li>
                        </ul>

                      {/* social icons */}
                        <div className="flex space-x-4 mt-8">
                            <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                            </a>
                            <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg>
                            </a>
                            <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                            </a>
                        </div>
                    </div>

                </div>
            </div>

       {/* bottom strip (copyright + payments) */}
            <div className="bg-secondary border-t border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
                   {/* copyright */}
                    <p>© 2025 Bag & Bag Store. All Rights Reserved.</p>
                    <div className="flex items-center space-x-3">
                        {/* payment icons */}
                        <div className="bg-white px-2 py-1 rounded border border-border font-bold text-blue-900 italic">VISA</div>
                           {/* mastercard style */}
                        <div className="bg-white px-2 py-1 rounded border border-border flex">
                            <div className="w-3 h-3 rounded-full bg-red-500 -mr-1 mix-blend-multiply"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500 mix-blend-multiply"></div>
                        </div>
                        <div className="bg-white px-2 py-1 rounded border border-border font-bold text-blue-500 italic">PayPal</div>
                    </div>
                </div>
            </div>

        </footer>
    );
};

export default Footer;