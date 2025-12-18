

import React, { createContext, useContext, useEffect, useState } from 'react'

import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
// import { api } from '../Service/api'   
import { AuthContext } from './AuthContext'
import api from '../Service/api'

export const Wishcontext = createContext()

function WishlistProvider({ children }) {
  const { user, setUser } = useContext(AuthContext)
  const [wish, setWish] = useState([])
  const [wishLength, setWishLength] = useState(0)
  const navigate = useNavigate()

  // Load wishlist
  useEffect(() => {
    const storedUser = user || JSON.parse(localStorage.getItem("user"))

    if (storedUser?.id) {
      const wishlist = storedUser.wishlist || []
      setWish(wishlist)
      setWishLength(wishlist.length)
    } else {
      setWish([])
      setWishLength(0)
    }
  }, [user])

  // Add / Remove wishlist
  const addtowish = async (product) => {
    if (!user?.id) {
      toast.error("Please log in to add items to wishlist")
      navigate("/login")
      return
    }

    const currentWish = user.wishlist || []

    //  BROKEN before — FIXED now
    const inwish = currentWish.some((item) => item.id === product.id)

    const updatedWish = inwish
      ? currentWish.filter((item) => item.id !== product.id) // Remove
      : [...currentWish, product] // Add

    const updatedUser = { ...user, wishlist: updatedWish }

    setUser(updatedUser)
    setWish(updatedWish)
    setWishLength(updatedWish.length)

    try {
      await api.patch(`/user/${user.id}`, { wishlist: updatedWish })
      localStorage.setItem("user", JSON.stringify(updatedUser))
      toast.success(inwish ? "Removed from wishlist" : "Added to wishlist")
    } catch (err) {
      console.error("Failed to update wishlist:", err.message)
      toast.error("Failed to update wishlist")
    }
  }

  return (
    <Wishcontext.Provider value={{ wish, wishLength, addtowish }}>
      {children}
    </Wishcontext.Provider>
  )
}

export default WishlistProvider
