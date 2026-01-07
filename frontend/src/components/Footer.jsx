import React from 'react'
import { Link } from 'react-router-dom'
import {FaFacebook, FaInstagram, FaPinterest, FaTwitterSquare} from 'react-icons/fa'
const Footer = () => {
    return (
        <footer className='bg-gray-900 text-gray-200 py-10'>
            <div className='max-w-7xl mx-auto px4 md:flex md:justify-between'>
                {/* info */}
                <div className='mb-6 md:mb-0'>
                    <Link to='/'>
                        <img src="/Ekart.png" alt="" className='w-32' />
                    </Link>
                    <p className='mt-2 text-sm'>Powering Your World with the Best in Electronics.</p>
                    <p className='mt-2 text-sm'>123 Electronics St, Style City, NY 106306</p>
                    <p className='text-sm'> Email: support@gmail.com</p>
                    <p className='text-sm'>Phone: (011) 465-7890</p>
                </div>
                {/* customer service link */}
                <div className='mb-6 md:mb-0'>
                    <h3 className='text-xl font-semibold'>Customer Service</h3>
                    <ul className='mt-2 text-sm space-y-2'>
                        <li>Contact us</li>
                        <li>Shipping & Returns</li>
                        <li>FAQs</li>
                        <li>Order Tracking</li>
                        <li>Size Guide</li>
                    </ul>
                </div>
                {/* social media links */}
                <div className='mb-6 md:mb-0'>
                    <h3 className='text-xl font-semibold'>Follow Us</h3>
                    <div className='flex space-x-4 mt-2'>
                        <FaFacebook/>
                        <FaInstagram/>
                        <FaTwitterSquare/>
                        <FaPinterest/>
                    </div>
                </div>
                {/* newsletter subscription */}
                <div>
                    <h3 className='text-xl font-semibold'>Stay in the Loop</h3>
                    <p className='mt-2 text-sm'>Subscribe to get special offers, free giveaways, and more</p>
                    <form action="" className='mt-4 flex'>
                        <input 
                        type="text" 
                        placeholder='Your email address'
                        className='w-full p-2 mr-0.5 rounded-l-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500'
                        />
                        <button type='submit' className='bg-pink-600 text-white px-4 rounded-r-md hover:bg-red-700'>Subscribe</button>
                    </form>
                </div>
            </div>
            {/* bottom section */}
            <div className='mt-8 border-t border-r-gray-700 pt-6 text-center text-sm'>
                <p>&copy; {new Date().getFullYear()} <span className='text-pink-600'>Ekart</span>. All rights reserved</p>
            </div>
        </footer>
    )
}

export default Footer