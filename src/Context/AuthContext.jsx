import React, { createContext,  useEffect, useState } from 'react'
// import { api } from '../Service/api'
import { toast } from 'react-toastify'
import api from '../Service/api'
import ConfirmModal from '../Admin/Components/ConfirmModal'
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext()

function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [admin, setAdmin] = useState(null)
    const [loading, setLoading] = useState(true)

const navigate = useNavigate();

    const [modalConfig, setModalConfig] = useState({
        show: false,
        onConfirm: null,
        title: "",
        message: "",
        confirmText: "confirm",
        type: "default"
    })
// AuthContext.js - Add proper admin login
const loginAdmin = (adminData) => {
  setAdmin(adminData);
  sessionStorage.setItem("admin", JSON.stringify(adminData));
  // Clear regular user state if exists
  setUser(null);
  sessionStorage.removeItem("user");
};

    

    //------------------- Modal Control--------------------
    // const openModal = (config) => setModalConfig((prev) => ({ ...prev, ...config, show: true }))
    // const closeModal = () => setModalConfig((prev )=> ({ ...prev, show: false, onConfirm: null }))
    const openModal = (config) => setModalConfig({ ...config, show: true });
    const closeModal = () => setModalConfig((prev) => ({ ...prev, show: false }));


    //   --------------------Load user/admin from localStorage------------------------
    // useEffect(() => {
    //     try {
    //         const storedUser = sessionStorage.getItem('user')
    //         const storedAdmin = sessionStorage.getItem('admin')

    //         if (storedAdmin) setAdmin(JSON.parse(storedAdmin))

    //         if (storedUser) setUser(JSON.parse(storedUser))
    //         } catch (err){

    //         console.log("Failed to load." ,err)

    //         }finally{
    //             setLoading(false)
    //         }},[])
        useEffect(() => {
             let mounted = true;

            const loadUser = async () => {

                try {

                    const res = await api.get("/users/me/");

                    if (mounted) {
                       setUser(res.data.data);
                    }

                } catch (err) {
                     if (mounted) {

                        setUser(null);
                    }

                } finally {
                    if (mounted) {
                     setLoading(false);

                }}

    };

    loadUser();
     return () => {
        mounted = false;
    };

}, []);
           

    // -------------------------------Auto-check if user is Blocked---------------------

    useEffect(() => {
        if (!user|| user.isAdmin) return

        const checkBlockStatus = async () => {
            try {
                const { data: latestUser } = await api.get(`/user/me/`)
                if (latestUser.isBlock) {
                 toast.error("Your account has been blocked. Please contact support.")
                   handleLogout()
                }
            } catch (err) {
                console.error("Error checking block status:", err)
            }
        }
        checkBlockStatus()
        const interval = setInterval(checkBlockStatus, 10000)
        return () => clearInterval(interval)

    }, [user])

    // ----------------------------Forced Logout-----------------
    // const handleForcedLogout = () => {
    //     sessionStorage.removeItem("user")
    //     setUser(null)
    //     // window.location.href = "/login"
    //     navigate("/login");
    // }

    // -----------------------LocalStorage sync-----------------
    useEffect(() => {
        if (user && !user.isAdmin) sessionStorage.setItem("user", JSON.stringify(user))
    }, [user])
    useEffect(() => {
        if (admin && admin.isAdmin) sessionStorage.setItem("admin", JSON.stringify(admin))
    }, [admin])

    // ----------------Login and Merge Orders-------------

    const loginUser = (userData) => {
       setUser(userData);
        };
    

   

    // -------------------Logout------------------



    const handleLogout = async () => {
    try {
        await api.post("/users/logout/");
    } catch (err) {
        console.log(err);
    }

    setUser(null);
    setAdmin(null);

    closeModal();

    toast.success("Logged out successfully");

    navigate("/login");
};


    // ------------------Confirm Delete & Add--------------
    const confirmDelete = (onDeleteAction) => {
        openModal({
            title: "Delete Item",
            message: "This action cannot be undone.Do you want to continue?",
            confirmText: "Delete",
            type: "delete",
            onConfirm: () => {
                onDeleteAction()
                closeModal()
            }
        })
    }
    const confirmAdd = (onAddAction) => {
        openModal({
            title: "Add Item",
            message: "Do you want to add item?",
            confirmText: "Add",
            type: "add",
            onConfirm: () => {
                onAddAction()
                closeModal()
            }

        })
    }


    // -----------------------Place Order--------------------



    const placeOrder = async ({ address, paymentMethod, cart }) => {
        if (!user?.id) {
            toast.error("Login required");
            return;
        }

        if (!Array.isArray(cart) || cart.length === 0) {
            toast.error("Cart empty");
            return;
        }

        try {
            const total = cart.reduce(
                (sum, item) =>
                    sum + (item.new_price || item.price || 0) * (item.quantity || 1),
                0
            );

            const newOrder = {
                id: Date.now(), // unique order id
                items: cart,
                address,
                paymentMethod,
                total,
                status: "placed",
                date: new Date().toISOString(),
            };

            // ✅ merge order into user
            const updatedUser = {
                ...user,
                orders: [...(user.orders || []), newOrder],
                cart: []
            };

            // ✅ update DB
            await api.patch(`/user/${user.id}`, updatedUser);

            // ✅ update context + sessionStorage
            setUser(updatedUser);
            sessionStorage.setItem("user", JSON.stringify(updatedUser));

            toast.success("Order placed successfully");
        } catch (err) {
            console.error("Order error:", err);
            toast.error("Failed to place order");
        }
    };


            return (
        <AuthContext.Provider
            value={{
                user,
                admin,
                loading,
                loginUser,
                logout: handleLogout,
                confirmDelete,
                confirmAdd,
                placeOrder,
                setUser,
                modalConfig,
                openModal,
                closeModal,
                loginAdmin


            }}>
            {children}

            {/* ---------------------Modal---------------------- */}
            <ConfirmModal
                show={modalConfig.show}
                onClose={closeModal}
                onConfirm={modalConfig.onConfirm}
                title={modalConfig.title}
                message={modalConfig.message}
                confirmText={modalConfig.confirmText}
                type={modalConfig.type}></ConfirmModal>
            


        </AuthContext.Provider>
    )
}

export default AuthProvider