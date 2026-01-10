import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'
import { useSelector } from 'react-redux'
import userLogo from '../assets/profile.jpg'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
const Cart = () => {
    const {cart} = useSelector(store => store.product)
    console.log(cart)

    const subtotal = cart?.totalPrice;
    const shipping = subtotal > 299 ? 0 : 49;
    const tax = Number((subtotal * 0.05).toFixed(2))// 5%
    const total = subtotal + tax + shipping

    return (
        <div className='pt-20 bg-gray-50 min-h-screen'>
            {
                cart?.items?.length > 0 ? <div className='max-w-7xl mx-auto'>
                    <h1 className='text-2xl font-bold text-gray-800 mb-7'>Shoping cart</h1>
                    <div className='max-w-7xl mx-auto flex gap-7'>
                        <div className='flex flex-col gap-5 flex-1'>
                            {cart.items?.map((product, index)=>{
                                return <Card key={index}>
                                    <div className='flex justify-between items-center pr-7'>
                                        <div className='flex items-center w-87.5'>
                                            <img src={product?.productId.productImg?.[0]?.url || userLogo } alt="" className='w-25 h-25'/>
                                            <div className='w-70 ml-5'>
                                                <h1 className='font-semibold truncate'>{product?.productId?.productName}</h1>
                                                <p>₹{product?.productId?.productPrice}</p>
                                            </div>
                                        </div>
                                        <div className='flex gap-5 items-center'>
                                            <Button variant='outline'>-</Button>
                                            <span>{product?.quantity}</span>
                                            <Button variant='outline'>+</Button>
                                        </div>
                                        <p>₹{(product?.productId?.productPrice) * (product?.quantity)}</p>
                                        <p className='flex text-red-500 items-center gap-1 cursor-pointer'><Trash2 className='w-4 h-4'/>Remove</p>
                                    </div>
                                </Card>
                            })}
                        </div>
                        <div>
                            <Card className='w-100 '>
                                <CardHeader>
                                    <CardTitle>
                                        Order Summary
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className='space-y-4'>
                                    <div className='flex justify-between'>
                                        <span>Subtotal ({cart?.items?.length}) items</span>
                                        <span>₹{cart?.totalPrice?.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span>Shipping</span>
                                        <span>₹{shipping}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span>Tax(5%)</span>
                                        <span>₹{tax}</span>
                                    </div>
                                    <Separator/>
                                    <div className='flex justify-between font-bold text-lg'>
                                        <span>Total</span>
                                        <span>₹{total}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div> : <div></div>
            }
        </div>
    )
}

export default Cart