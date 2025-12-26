
import React, { useContext, useState } from 'react';
import { Lock, Mail, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
// import { api } from '../Service/api';
import { AuthContext } from '../Context/AuthContext';
import api from '../Service/api';
import { toast } from 'react-toastify';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const { loginUser,loginAdmin } = useContext(AuthContext);

const navigate=useNavigate()
  const handleSubmit =async (e) => {
    e.preventDefault();
    // Handle login logic here
    try{
        const res=await api.get("/user")

        const foundUser=res.data.find(
            (u)=>u.email===email && u.password===password
        )
        if(!foundUser){
           toast.error("Invalid email or password")
           return
          }
            
         
        if (foundUser.isBlock && !foundUser.isAdmin) {
      alert("Your account is blocked");
      return;
    }
  //  Admin Login
       
  if(foundUser.isAdmin){
    loginAdmin(foundUser)
    navigate("/admin/dashboard",{replace:true})
    return
  }

  // Normal user

  await loginUser(foundUser)
  navigate("/",{replace:true})
}catch(error){
  console.error(error)
  toast.error("Login Failed")
}} 


  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-rose-50 to-white p-4">
      <div className="absolute top-8 left-8 flex items-center space-x-2">
        <Heart className="w-8 h-8 text-rose-300" fill="#f9a8d4" />
        <span className="text-2xl font-serif font-bold text-gray-700">Lil_Bunny</span>
      </div>

      <div className="w-full max-w-md">
        {/* Login Card */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-soft-xl p-8 border border-white/40">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-linear-to-br from-rose-100 to-pink-100 flex items-center justify-center shadow-soft">
                <Lock className="w-7 h-7 text-rose-400" />
              </div>
            </div>
            <h1 className="text-3xl font-serif font-semibold text-gray-800 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-500 font-light">
              Sign in to your premium baby product account
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label className="block text-gray-700 mb-2 text-sm font-medium">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-rose-300" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/50 border border-rose-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all duration-200 placeholder:text-rose-200 text-gray-700"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-gray-700 mb-2 text-sm font-medium">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-rose-300" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/50 border border-rose-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all duration-200 placeholder:text-rose-200 text-gray-700"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-rose-400 border-rose-300 rounded focus:ring-rose-300"
                />
                <label htmlFor="remember" className="ml-2 text-gray-600 text-sm">
                  Remember me
                </label>
              </div>
              <a
                href="register"
                className="text-sm text-rose-400 hover:text-rose-500 transition-colors duration-200"
              >
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-linear-to-r from-rose-400 to-pink-400 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl hover:from-rose-500 hover:to-pink-500 transform hover:-translate-y-0.5 transition-all duration-200 active:translate-y-0"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center">
            <div className="grow border-t border-rose-100"></div>
            <span className="shrink mx-4 text-gray-400 text-sm">or continue with</span>
            <div className="grow border-t border-rose-100"></div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center py-3 bg-white/50 border border-rose-100 rounded-xl hover:bg-white/80 transition-all duration-200">
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-gray-700 font-medium">Google</span>
            </button>
            <button className="flex items-center justify-center py-3 bg-white/50 border border-rose-100 rounded-xl hover:bg-white/80 transition-all duration-200">
              <svg className="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span className="text-gray-700 font-medium">Facebook</span>
            </button>
          </div>

          {/* Registration Link */}
          <div className="text-center mt-8 pt-6 border-t border-rose-100">
            <p className="text-gray-600">
              New to Lil_Bunny ?{' '}
              <a
                href="register"
                className="text-rose-400 font-semibold hover:text-rose-500 transition-colors duration-200 inline-flex items-center"
              >
                Create an account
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
              </a>
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-center text-gray-400 text-sm mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-rose-200/20 rounded-full -translate-x-20 translate-y-20 blur-3xl"></div>
      <div className="absolute top-0 left-0 w-64 h-64 bg-pink-200/20 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
    </div>
  );
};

export default Login;