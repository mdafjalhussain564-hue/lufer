import React, { useState } from 'react'
import cart from '../assets/cart.png'
import { Link } from 'react-router-dom';


const Navbar = () => {

    const [menu, setMenu] = useState(false);
    const [showSearch, setShowSearch] = useState(false);

    return (
        <>
            <div className='flex justify-around gap-70 py-2.5  bg-[#212529] text-white text-base hidden md:flex'>
                <p>Free shipping, 30-day return or refund guarantee.</p>

                <div className='flex gap-8 Nunito-Sans font-sans'>
                    <h2>SIGN IN</h2>
                    <h2>FAQS</h2>
                    <div className="group relative inline-block">
                        <button className="">
                            USD
                        </button>

                        <div className="absolute hidden group-hover:block bg-white rounded shadow-lg w-15 text-center text-black">
                            <a href="#" className="block">USD</a>
                            <a href="#" className="block">EUR</a>
                            <a href="#" className="block">USD</a>
                        </div>
                    </div>
                </div>
            </div>

            <nav className=" text-black md:p-4 mt-4 ml-0 md:ml-3 lg:ml-8">
                <div className="flex justify-between  items-center">
                    <h1 className="text-2xl font-bold ">
                        <img className=' w-23 sm:w-30 md:w-30' src="//lufers.com/cdn/shop/files/Vanilla_1x-1.1s-227px-47px.gif?v=1766179486&width=600" alt="" loading='eager' />
                    </h1>

                    <ul className="hidden lg:flex gap-2  md:gap-5 lg:gap-10 text-sm md:text-lg ml-0 md:ml-2 lg:ml-25 font-medium">
                        <li><Link to="/">HOME</Link></li>
                        <li><Link to="/shop">LEATHER JACKETS</Link></li>
                        <li><Link to="F1jacket">F1 JACKETS</Link></li>
                        <li><Link to="blog">HOODIES</Link></li>
                        <li>< Link to="Connacts">SWEATSHIRT</Link></li>
                        <li><Link to="Contact">CONTACT</Link></li>
                    </ul>

                    <div className='flex text-lg font-medium gap-4 ml-auto mr-3 md:mr-2 '>
                        {/* <input className='w-35 md:w-3xs border-none' type="search" placeholder='search' /> */}
                        <div className="relative flex items-center">
                            {/* Search Input */}
                            <input
                                type="text"
                                placeholder="Search products..."
                                className={`absolute right-8 top-1/2 -translate-y-1/2
                                     bg-white border
                                     px-4 py-0.5 md:py-1 shadow-lg outline-none
                                   transition-all duration-300
                                   ${showSearch
                                        ? "w-40 lg:w-[20vw] opacity-100"
                                        : "w-0 opacity-0 px-0 border-0"
                                    }`}
                            />

                            {/* Search Icon */}
                            <button
                                onClick={() => setShowSearch(!showSearch)}
                                className="text-xltransition z-10"
                            >
                                <i className="fa-solid fa-magnifying-glass"></i>
                            </button>
                        </div>

                        <li className='hidden md:block'><i class="fa-solid fa-user"></i></li>
                        <li className='list-none'><i class="fa-solid fa-cart-shopping"></i></li>

                    </div>


                    <button
                        className="md:hidden text-2xl mr-3"
                        onClick={() => setMenu(!menu)}
                    >
                        ☰
                    </button>
                </div>

                {menu && (
                    <ul className="md:hidden mt-4 flex flex-col gap-3">
                        <li>About Us</li>
                        <li>Shop Details</li>
                        <li>Shooping Cart</li>
                        <li>Check Out</li>
                        <li>Blog Deatils</li>
                        <li>HOODIES</li>
                        <li>SWEATSHIRT</li>
                        <li>Contacts</li>
                    </ul>

                )}
            </nav>
        </>
    )
}

export default Navbar

