import { ShoppingCart } from 'lucide-react';
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from './ui/button';
import axios from 'axios';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import store from '@/redux/store';
import { setUser } from '@/redux/userSlice';

const Navbar = () => {
    const {user} = useSelector(store=>store.user);
    const {cart} = useSelector(store => store.product)
    const accessToken = localStorage.getItem('accessToken')
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async()=>{
        try {
            const res = await axios.post("http://localhost:9000/api/user/logout",{},{
                headers:{
                    Authorization:`Bearer ${accessToken}`
                }
            })
            if(res.data.success){
                dispatch(setUser(null))
                toast.success(res.data.message)
                navigate("/")
            }
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <header className='bg-pink-200 fixed w-full z-20 border-b border-pink-200'>
            <div className='max-w-7xl mx-auto flex justify-between items-center py-3'>
                {/* logo section */}
                <div>
                    <img src="/Ekart.png" alt="EKart" className='w-25 font-extrabold italic  ' />
                </div>
                {/* nav section */}
                <nav className='flex gap-10 justify-between items-center'>
                    <ul className='flex gap-7 items-center text-xl font-semibold'>
                        <Link to='/'><li>Home</li></Link>
                        <Link to='/products'><li>Products</li></Link>
                        {
                            user && <Link to={`/profile/${user._id}`}><li>Hello, {user.firstName}</li></Link>
                        }
                    </ul>
                    <Link to='/cart' className='relative'>
                    <ShoppingCart/>
                    <span className='bg-pink-500 absolute text-white -top-3 -right-4 px-2 rounded-full'>{cart?.items?.length || 0}</span>
                    </Link>
                    {
                        user ? <Button onClick={logoutHandler} className="bg-pink-500 text-white cursor-pointer">Logout</Button> : <Button className="bg-linear-to-tl from-blue-600 to-purple-600 text-white cursor-pointer" onClick={()=>navigate('/login')}>Login</Button>
                    }
                </nav>
            </div>
        </header>
    )
}

export default Navbar