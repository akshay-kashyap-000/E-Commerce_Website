import React from 'react'
import { Button } from './ui/button'
import { ShoppingCart } from 'lucide-react'
import { Skeleton } from './ui/skeleton'
import axios from 'axios'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setCart } from '@/redux/productSlice'

const ProductCard = ({ product, loading }) => {
    const { productImg, productPrice, productName } = product;
    const accessToken = localStorage.getItem('accessToken')
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const addToCart = async(productId) => {
        try {
            const res = await axios.post("http://localhost:9000/api/cart/add",{productId},{
                headers:{
                    Authorization:`Bearer ${accessToken}`
                }
                
            })
            if(res.data.success){
                toast.success("Product added to Cart")
                dispatch(setCart(res.data.data.cart))
            }
        } catch (error) {
            console.error(error)
        }
    }
    return (
        <div className='shadow-lg border  rounded-lg overflow-hidden h-max transition-transform duration-200 hover:scale-103 cursor-pointer'>
            <div className='w-full h-full aspect-square overflow-hidden'>
                {
                    loading ? <Skeleton className='h-full w-full bg-pink-100' /> : <img src={productImg[0]?.url} alt="" className='w-full h-full transition-transform duration-300 hover:scale-105 cursor-pointer' />
                }
            </div>
            {
                loading ? <div className='px-2 space-y-2 my-2'>
                    <Skeleton className='w-full h-4 bg-gray-200' />
                    <Skeleton className='w-full h-4 bg-gray-200' />
                    <Skeleton className='w-37 h-8 bg-gray-200' />
                </div> : <div className='px-2 space-y-1'>
                    <h1 className='font-semibold h-12 line-clamp-2'>{productName}</h1>
                    <h2 className='font-bold'>₹{productPrice}</h2>
                    <Button onClick={()=>addToCart(product._id)} className='bg-pink-600 mb-3 w-full'><ShoppingCart />Add to Cart</Button>
                </div>
            }

        </div>
    )
}

export default ProductCard