import { ErrorMessage, Field, Form, Formik } from 'formik'
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import * as yup from "yup";
// import { api } from '../Service/api';
import { toast } from 'react-toastify';
import { User, Mail, Lock, Eye, EyeOff, Heart } from 'lucide-react';
import api from '../Service/api';

function Registration() {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const navigate = useNavigate()

    const initialValues = {
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    }

    const validation = yup.object({
        name: yup.string().min(2, "Name too short").max(50, "Too long").required("Required"),
        email: yup.string().email("Invalid email").required("Required"),
        password: yup.string().min(6, "Min 6 characters")
            .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Must contain uppercase, lowercase, number")
            .required("Required"),
        confirmPassword: yup.string().oneOf([yup.ref("password")], "Passwords must match").required("Required"),
    })

    const register = async (values, { setSubmitting, resetForm }) => {
        try {
            // check if user exist
            const res = await api.get("/user")
            const existing = res.data.find((u) => u.email === values.email)
            if (existing) return toast.error("Email already registered")

            const newUser = {
                name: values.name,
                email: values.email,
                password: values.password,
                isBlock: false,
                role: "user",
                cart: [],
                orders: [],
                wishlist: []
            }
            delete newUser.confirmPassword

            await api.post("/user", newUser)
            toast.success("Registered successfully!")
            resetForm()
            navigate("/login")
        } catch (err) {
            toast.error("Registration failed")
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-rose-50 to-white p-4">
            {/* Brand Logo */}
            <Link to="/" className="absolute top-8 left-8 flex items-center space-x-2 hover:opacity-80 transition-opacity">
                <Heart className="w-8 h-8 text-rose-300" fill="#f9a8d4" />
                <span className="text-2xl font-serif font-bold text-gray-700">Lil_Bunny</span>
            </Link>

            {/* Registration Card */}
            <div className="w-full max-w-lg">
                <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-soft-xl p-8 md:p-10 border border-white/40">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="flex justify-center mb-4">
                            <div className="w-16 h-16 rounded-full bg-linear-to-br from-rose-100 to-pink-100 flex items-center justify-center shadow-soft">
                                <User className="w-7 h-7 text-rose-400" />
                            </div>
                        </div>
                        <h1 className="text-3xl font-serif font-semibold text-gray-800 mb-2">
                            Create Your Account
                        </h1>
                        <p className="text-gray-500 font-light">
                            Join our premium baby products community
                        </p>
                    </div>

                    <Formik
                        initialValues={initialValues}
                        validationSchema={validation}
                        onSubmit={register}
                    >
                        {({ touched, errors, isSubmitting }) => (
                            <Form className="space-y-6">
                                {/* Name Field */}
                                <div>
                                    <label className="block text-gray-700 mb-2 text-sm font-medium">
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <User className="h-5 w-5 text-rose-300" />
                                        </div>
                                        <Field
                                            name="name"
                                            type="text"
                                            placeholder="Enter your full name"
                                            className={`w-full pl-10 pr-4 py-3 bg-white/50 border rounded-xl focus:outline-none transition-all duration-200 placeholder:text-rose-200 text-gray-700 ${
                                                errors.name && touched.name
                                                    ? "border-rose-300 focus:ring-2 focus:ring-rose-300"
                                                    : "border-rose-100 focus:ring-2 focus:ring-rose-300 focus:border-transparent"
                                            }`}
                                        />
                                    </div>
                                    <ErrorMessage
                                        name="name"
                                        component="div"
                                        className="mt-2 text-sm text-rose-500"
                                    />
                                </div>

                                {/* Email Field */}
                                <div>
                                    <label className="block text-gray-700 mb-2 text-sm font-medium">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Mail className="h-5 w-5 text-rose-300" />
                                        </div>
                                        <Field
                                            name="email"
                                            type="email"
                                            placeholder="your@email.com"
                                            className={`w-full pl-10 pr-4 py-3 bg-white/50 border rounded-xl focus:outline-none transition-all duration-200 placeholder:text-rose-200 text-gray-700 ${
                                                errors.email && touched.email
                                                    ? "border-rose-300 focus:ring-2 focus:ring-rose-300"
                                                    : "border-rose-100 focus:ring-2 focus:ring-rose-300 focus:border-transparent"
                                            }`}
                                        />
                                    </div>
                                    <ErrorMessage
                                        name="email"
                                        component="div"
                                        className="mt-2 text-sm text-rose-500"
                                    />
                                </div>

                                {/* Password Field */}
                                <div>
                                    <label className="block text-gray-700 mb-2 text-sm font-medium">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Lock className="h-5 w-5 text-rose-300" />
                                        </div>
                                        <Field
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Create a strong password"
                                            className={`w-full pl-10 pr-12 py-3 bg-white/50 border rounded-xl focus:outline-none transition-all duration-200 placeholder:text-rose-200 text-gray-700 ${
                                                errors.password && touched.password
                                                    ? "border-rose-300 focus:ring-2 focus:ring-rose-300"
                                                    : "border-rose-100 focus:ring-2 focus:ring-rose-300 focus:border-transparent"
                                            }`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-rose-400 hover:text-rose-500"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-5 w-5" />
                                            ) : (
                                                <Eye className="h-5 w-5" />
                                            )}
                                        </button>
                                    </div>
                                    <ErrorMessage
                                        name="password"
                                        component="div"
                                        className="mt-2 text-sm text-rose-500"
                                    />
                                    <div className="mt-2 text-xs text-gray-500">
                                        Must contain: uppercase, lowercase, and number
                                    </div>
                                </div>

                                {/* Confirm Password Field */}
                                <div>
                                    <label className="block text-gray-700 mb-2 text-sm font-medium">
                                        Confirm Password
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Lock className="h-5 w-5 text-rose-300" />
                                        </div>
                                        <Field
                                            name="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            placeholder="Confirm your password"
                                            className={`w-full pl-10 pr-12 py-3 bg-white/50 border rounded-xl focus:outline-none transition-all duration-200 placeholder:text-rose-200 text-gray-700 ${
                                                errors.confirmPassword && touched.confirmPassword
                                                    ? "border-rose-300 focus:ring-2 focus:ring-rose-300"
                                                    : "border-rose-100 focus:ring-2 focus:ring-rose-300 focus:border-transparent"
                                            }`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-rose-400 hover:text-rose-500"
                                        >
                                            {showConfirmPassword ? (
                                                <EyeOff className="h-5 w-5" />
                                            ) : (
                                                <Eye className="h-5 w-5" />
                                            )}
                                        </button>
                                    </div>
                                    <ErrorMessage
                                        name="confirmPassword"
                                        component="div"
                                        className="mt-2 text-sm text-rose-500"
                                    />
                                </div>

                                {/* Terms and Conditions */}
                                <div className="flex items-start space-x-2">
                                    <Field
                                        type="checkbox"
                                        name="terms"
                                        className="mt-1 h-4 w-4 text-rose-400 border-rose-300 rounded focus:ring-rose-300"
                                    />
                                    <label className="text-sm text-gray-600">
                                        I agree to the{' '}
                                        <Link to="/terms" className="text-rose-400 hover:text-rose-500">
                                            Terms of Service
                                        </Link>{' '}
                                        and{' '}
                                        <Link to="/privacy" className="text-rose-400 hover:text-rose-500">
                                            Privacy Policy
                                        </Link>
                                    </label>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-linear-to-r from-rose-400 to-pink-400 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl hover:from-rose-500 hover:to-pink-500 transform hover:-translate-y-0.5 transition-all duration-200 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-lg"
                                >
                                    {isSubmitting ? (
                                        <span className="flex items-center justify-center">
                                            <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                                            </svg>
                                            <Link to="/login">
                                              Creating Account...
                                              </Link>
                                          
                                        </span>
                                    ) : (
                                        "Create Account"
                                    )}
                                </button>
                            </Form>
                        )}
                    </Formik>

                    {/* Login Link */}
                    <div className="text-center mt-8 pt-6 border-t border-rose-100">
                        <p className="text-gray-600">
                            Already have an account?{' '}
                            <button
                                onClick={() => navigate("/login")}
                                className="text-rose-400 font-semibold hover:text-rose-500 transition-colors duration-200 inline-flex items-center"
                            >
                                Sign in here
                                <svg
                                    className="w-4 h-4 ml-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                                    />
                                </svg>
                            </button>
                        </p>
                    </div>
                </div>

                {/* Security Note */}
                <p className="text-center text-gray-400 text-sm mt-6 max-w-md mx-auto">
                    <Lock className="inline-block w-3 h-3 mr-1" />
                    Your information is secured with industry-standard encryption
                </p>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-200/20 rounded-full translate-x-20 translate-y-20 blur-3xl"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200/20 rounded-full translate-x-20 -translate-y-20 blur-3xl"></div>
        </div>
    )
}

export default Registration