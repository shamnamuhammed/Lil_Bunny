import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
// import { api } from '../Service/api'
import { AuthContext } from './AuthContext'
import api from '../Service/api'


export const Cartcontext = createContext()

function CartProvider({ children }) {
    const [cart, setCart] = useState([])
    const { user, setUser } = useContext(AuthContext)
    const [cartlength, setCartLength] = useState(0)
    const navigate = useNavigate()

    // -------------------Render Page------------------
    
    useEffect(() => {
        if (user?.id) {
            setCart(Array.isArray(user.cart) ? user.cart : []);
            setCartLength(
                (user.cart || []).reduce((sum, item) => sum + (item.quantity || 1), 0)
            );
        } else {
            setCart([]);
            setCartLength(0);
        }
    }, [user]);


    // ----------Add to Cart-----------
    const addtocart = async (product) => {
        if (!user?.id) {
            toast.error("Please log in to add items to cart")
            navigate("/login")
            return

        }
        const existing = cart.find(item => item.id === product.id)
        let updatedCart

        if (existing) {
            updatedCart = cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: (item.quantity) + 1 }
                    : item
            )
        } else {
            const productWithId = { ...product, cartid: `${product.id}-${Date.now()}`, quantity: 1 }
            updatedCart = [...cart, productWithId]
        }

        const updatedUser = { ...user, cart: updatedCart }
        setUser(updatedUser)
        setCart(updatedCart)
        const cartCount = updatedCart.reduce((t, item) => t + item.quantity, 0)
        setCartLength(cartCount)


        try {
            await api.patch(`/user/${user.id}`, { cart: updatedCart })
            localStorage.setItem("user", JSON.stringify(updatedUser))
            toast.success("Cart updated Successfully")
        } catch (err) {
            console.log(err.message)
            toast.error("Failed to update cart")
        }
    }

    // ----------------Quantity-------------------

    const updateQty = async (cartid, delta) => {
        if (!user?.id) return

        const updatedCart = cart.map(item =>
            item.cartid === cartid
                ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                : item
        )
        const updateUser = { ...user, cart: updatedCart }
        setUser(updateUser)
        setCart(updatedCart)
        setCartLength(updatedCart.length)

        try {
            await api.patch(`/user/${user.id}`, { cart: updatedCart })
            localStorage.setItem("user", JSON.stringify(updateUser))
            toast.success("quantity updated")
        } catch (err) {
            console.log(err.message)
            toast.error("Failed to update quantity")

        }
    }

    const increaseQty = (cartid) => updateQty(cartid, 1)
    const decreaseQty = (cartid) => updateQty(cartid, -1)


    // ---------------------Remove fron Cart------------------

    const removeFromCart = async (id) => {
        if (!user?.id) return

        const updatedCart = cart.filter(
            (item => item.cartid || item.id) !== id
    )
        const updatedUser = { ...user, cart: updatedCart }

        setUser(updatedUser)
        setCart(updatedCart)
        setCartLength(updatedCart.length)

        try {
            await api.patch(`/user/${user.id}`, { cart: updatedCart })
            localStorage.setItem("user", JSON.stringify(updatedUser))
            toast.success("item removed from cart")
        } catch (err) {
            console.log(err.message)
            toast.error("Failed to remove item")
        }

    }
    return (
        <Cartcontext.Provider value={{
            cart,
            cartlength,
            setCart,
            addtocart,
            removeFromCart,
            increaseQty,
            decreaseQty
        }}>
            {children}
        </Cartcontext.Provider>
    )
}

export default CartProvider