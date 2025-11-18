import React from 'react'
import {  useDispatch, useSelector } from 'react-redux';
import { clearCart, setQuantity, removeFromCart } from '../store/cartReducer';

function CartDetails() {
const { cart } = useSelector(state => state);
 const dispatch = useDispatch();

  const subtotal = cart.reduce((s, it) => s + it.price * it.quantity, 0)



const format = value => value.toLocaleString(undefined, { style: 'currency', currency: 'USD' })

return (
    <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-6">Shopping Cart</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Cart items */}
            <div className="md:col-span-2 bg-white rounded-lg shadow p-4">
                {cart.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">Your cart is empty.</div>
                ) : (
                    cart.map(item => (
                        <div key={item.id} className="flex items-center gap-4 py-4 border-b last:border-b-0">
                            <img src={item.img} alt={item.name} className="w-20 h-20 object-cover rounded" />
                            <div className="flex-1">
                                <div className="font-medium">{item.name}</div>
                                <div className="text-sm text-gray-500">{format(item.price)} each</div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <button
                                    onClick={() => dispatch(setQuantity(item.id, item.quantity - 1))}
                                    className="w-8 h-8 flex items-center justify-center rounded border hover:bg-gray-100"
                                    aria-label="Decrease"
                                >
                                    −
                                </button>
                                <div className="w-10 text-center">{item.quantity}</div>
                                <button
                                    onClick={() => dispatch(setQuantity(item.id, item.quantity + 1))}
                                    className="w-8 h-8 flex items-center justify-center rounded border hover:bg-gray-100"
                                    aria-label="Increase"
                                >
                                    +
                                </button>
                            </div>

                            <div className="w-24 text-right font-medium">{format(item.price * item.quantity)}</div>

                            <button
                                onClick={() => dispatch(removeFromCart(item.id))}
                                className="ml-4 text-red-500 hover:underline text-sm"
                            >
                                Remove
                            </button>
                        </div>
                    ))
                )}
            </div>

            {/* Summary */}
            <aside className="bg-white rounded-lg shadow p-4">
                <h2 className="text-lg font-medium mb-4">Order Summary</h2>

                <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Items</span>
                    <span>{cart.reduce((c, it) => c + it.quantity, 0)}</span>
                </div>

                <div className="flex justify-between text-sm text-gray-600 mb-4">
                    <span>Subtotal</span>
                    <span className="font-semibold">{format(subtotal)}</span>
                </div>

                <div className="border-t pt-4">
                    <button
                        disabled={cart.length === 0}
                        className={
                            'w-full py-2 rounded text-white font-medium ' +
                            (cart.length === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700')
                        }
                    >
                        Checkout
                    </button>
                    <button
                        onClick={() => dispatch(clearCart())}
                        className="w-full mt-3 py-2 rounded border text-sm text-gray-700 hover:bg-gray-50"
                    >
                        Clear Cart
                    </button>
                </div>
            </aside>
        </div>
    </div>
)

}

export default CartDetails