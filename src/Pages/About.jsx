// // src/pages/AboutUs.jsx
// import React from 'react';
// import { FaHeart, FaShieldAlt, FaBabyCarriage, FaLeaf, FaCrown, FaHandsHelping, FaPaw, FaQuoteLeft, FaStar, FaBaby, FaRecycle, FaCertificate } from 'react-icons/fa';

// const About = () => {
//   return (
//     <div className="min-h-screen bg-linear-to-b from-rose-50 to-white font-quicksand">
//       {/* Header Section */}
//       <div className="container mx-auto px-4 py-12 md:py-16">
//         <div className="text-center mb-12">
//           {/* Logo */}
//           <div className="flex justify-center items-center mb-8">
//             <div className="relative">
//               <div className="w-20 h-20 rounded-full bg-pink-100 flex items-center justify-center">
//                 <FaPaw className="text-4xl text-pink-400" />
//               </div>
//               <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center border-4 border-white">
//                 <FaStar className="text-sm text-yellow-400" />
//               </div>
//             </div>
//             <h1 className="font-amatic text-6xl md:text-7xl font-bold text-pink-400 ml-4">lil_bunny</h1>
//           </div>
          
//           {/* Headline */}
//           <h2 className="font-amatic text-4xl md:text-5xl font-bold text-gray-800 mb-6">
//             Every Little Hug Starts Here
//           </h2>
          
//           {/* Mission Statement */}
//           <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//             At lil_bunny, we believe your baby's world should be as soft, safe, and magical as a dream. 
//             Our mission is to wrap your little one in products that whisper love with every touch.
//           </p>
//         </div>

//         {/* Main Content */}
//         <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
//           {/* Left Column - Story */}
//           <div className="lg:w-1/2">
//             {/* Story Card */}
//             <div className="bg-white rounded-3xl p-6 md:p-8 shadow-soft mb-8">
//               <div className="flex items-start mb-6">
//                 <div className="w-14 h-14 rounded-full bg-pink-50 flex items-center justify-center mr-4 shrink-0">
//                   <FaHeart className="text-2xl text-pink-400" />
//                 </div>
//                 <h3 className="font-amatic text-3xl md:text-4xl font-bold text-gray-800">
//                   Our Story: A Parent's Promise
//                 </h3>
//               </div>
              
//               <div className="pl-0 lg:pl-16">
//                 <p className="text-gray-700 mb-6 leading-relaxed">
//                   lil_bunny began with a simple wish from two new parents, Sophie and Leo. 
//                   After welcoming their daughter, Luna, they searched everywhere for baby products 
//                   that were truly gentle, truly safe, and truly beautiful.
//                 </p>
                
//                 <p className="text-gray-700 mb-6 leading-relaxed">
//                   Frustrated by harsh materials and confusing labels, they dreamed of a place where 
//                   every choice was easy and every product felt like a hug. They wanted a brand that 
//                   celebrated the tender moments of early childhood.
//                 </p>
                
//                 <p className="text-gray-700 leading-relaxed">
//                   That dream became lil_bunny—a collection where safety meets sweetness, and every 
//                   detail is crafted with the care your little one deserves.
//                 </p>
//               </div>
              
//               {/* Trust Card */}
//               <div className="mt-8 p-5 bg-pink-50 rounded-2xl border-l-4 border-pink-400">
//                 <div className="flex items-start">
//                   <FaShieldAlt className="text-2xl text-pink-400 mr-4 mt-1 shrink-0" />
//                   <div>
//                     <h4 className="font-bold text-gray-800 text-lg mb-2">Why Parents Choose lil_bunny</h4>
//                     <p className="text-gray-700">
//                       We do the worrying so you don't have to. Each product undergoes rigorous 
//                       safety checks and carries trusted certifications. When you see our bunny 
//                       emblem, you can breathe easy.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             {/* Testimonial */}
//             <div className="bg-linear-to-r from-pink-50 to-rose-50 rounded-3xl p-6 md:p-8 shadow-lg shadow-rose-100">
//               <div className="flex items-start">
//                 <div className="text-3xl text-pink-400 mr-4 mt-1">
//                   <FaQuoteLeft />
//                 </div>
//                 <div>
//                   <p className="text-gray-700 italic text-lg mb-6 leading-relaxed">
//                     "From the moment our baby arrived, lil_bunny has been our comfort. Knowing every 
//                     product is safe and soft lets us focus on what matters most—those precious first smiles."
//                   </p>
//                   <div className="flex items-center">
//                     <div className="w-12 h-12 rounded-full bg-pink-200 flex items-center justify-center text-pink-700 font-bold mr-4">
//                       J
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800">Jamie & Alex</p>
//                       <p className="text-gray-600 text-sm">Parents to Noah, 6 months</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           {/* Right Column - Values & CTA */}
//           <div className="lg:w-1/2">
//             {/* Values Title */}
//             <h3 className="font-amatic text-4xl font-bold text-gray-800 mb-8 text-center lg:text-left">
//               Our Gentle Promise
//             </h3>
            
//             {/* Values Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//               {/* Value 1 */}
//               <div className="bg-white rounded-2xl p-6 shadow-lg shadow-rose-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
//                 <div className="flex items-start">
//                   <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mr-4 shrink-0">
//                     <FaBabyCarriage className="text-2xl text-blue-400" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-xl text-gray-800 mb-2">Gentle on Newborn Skin</h4>
//                     <p className="text-gray-600">
//                       Every fabric is chosen to feel like a whisper against delicate skin. 
//                       No rough seams, no harsh dyes—just cloud-soft comfort.
//                     </p>
//                   </div>
//                 </div>
//               </div>
              
//               {/* Value 2 */}
//               <div className="bg-white rounded-2xl p-6 shadow-lg shadow-rose-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
//                 <div className="flex items-start">
//                   <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mr-4 shrink-0">
//                     <FaLeaf className="text-2xl text-green-400" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-xl text-gray-800 mb-2">Eco-Friendly & Pure</h4>
//                     <p className="text-gray-600">
//                       We use only non-toxic, sustainable materials that are safe for your 
//                       baby and our planet. Because their future matters.
//                     </p>
//                   </div>
//                 </div>
//               </div>
              
//               {/* Value 3 */}
//               <div className="bg-white rounded-2xl p-6 shadow-lg shadow-rose-100 :shadow-lg transition-all duration-300 hover:-translate-y-1">
//                 <div className="flex items-start">
//                   <div className="w-16 h-16 rounded-2xl bg-purple-50 flex items-center justify-center mr-4 shrink-0">
//                     <FaCrown className="text-2xl text-purple-400" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-xl text-gray-800 mb-2">Premium Quality, Always</h4>
//                     <p className="text-gray-600">
//                       Thoughtful craftsmanship that lasts through countless cuddles, 
//                       washes, and milestones. Made to be treasured.
//                     </p>
//                   </div>
//                 </div>
//               </div>
              
//               {/* Value 4 */}
//               <div className="bg-white rounded-2xl p-6 shadow-lg shadow-rose-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
//                 <div className="flex items-start">
//                   <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mr- shrink-0">
//                     <FaHandsHelping className="text-2xl text-amber-400" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-xl text-gray-800 mb-2">Safety First, Always</h4>
//                     <p className="text-gray-600">
//                       Every product meets the highest safety standards. Because peace of mind 
//                       is the most precious gift we can give you.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             {/* CTA Section */}
//             <div className="bg-linear-to-br from-pink-400 via-rose-400 to-pink-500 text-white rounded-3xl p-8 shadow-soft relative overflow-hidden">
//               {/* Decorative Paw Prints */}
//               <div className="absolute top-4 left-4 text-white opacity-20">
//                 <FaPaw className="text-5xl" />
//               </div>
//               <div className="absolute bottom-4 right-4 text-white opacity-20">
//                 <FaPaw className="text-5xl" />
//               </div>
              
//               <div className="relative z-10">
//                 <h3 className="font-amatic text-3xl font-bold mb-4">
//                   Ready to Wrap Your Little One in Love?
//                 </h3>
//                 <p className="text-pink-100 mb-8">
//                   Discover our collection of gentle essentials designed for your baby's precious beginnings.
//                 </p>
                
//                 {/* CTA Buttons */}
//                 <div className="flex flex-col sm:flex-row gap-4 mb-8">
//                   <a 
//                     href="/products" 
//                     className="bg-white text-pink-600 hover:bg-pink-50 font-semibold py-4 px-8 rounded-full transition duration-300 transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center"
//                   >
//                     <FaPaw className="mr-3" />
//                     Explore Our Collection
//                   </a>
//                   <a 
//                     href="/story" 
//                     className="border-2 border-white text-white hover:bg-white hover:text-pink-600 font-semibold py-4 px-8 rounded-full transition duration-300 flex items-center justify-center"
//                   >
//                     <FaHeart className="mr-3" />
//                     Meet Our Story
//                   </a>
//                 </div>
                
//                 {/* Trust Badges */}
//                 <div className="pt-6 border-t border-pink-300/40">
//                   <p className="text-center text-pink-100 text-sm mb-4">Certified Safe & Gentle</p>
//                   <div className="flex flex-wrap justify-center gap-3">
//                     <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
//                       <FaCertificate className="mr-2" />
//                       <span className="text-sm">Non-Toxic</span>
//                     </div>
//                     <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
//                       <FaRecycle className="mr-2" />
//                       <span className="text-sm">Eco-Friendly</span>
//                     </div>
//                     <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
//                       <FaBaby className="mr-2" />
//                       <span className="text-sm">Baby-Safe</span>
//                     </div>
//                     <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
//                       <FaStar className="mr-2" />
//                       <span className="text-sm">Premium Quality</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         {/* Bunny Icon Separator */}
//         <div className="flex justify-center my-16">
//           <div className="flex space-x-8">
//             <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center">
//               <FaPaw className="text-2xl text-pink-400" />
//             </div>
//             <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
//               <FaPaw className="text-2xl text-blue-400" />
//             </div>
//             <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
//               <FaPaw className="text-2xl text-yellow-400" />
//             </div>
//           </div>
//         </div>
        
//         {/* Final Message */}
//         <div className="max-w-3xl mx-auto text-center">
//           <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed">
//             At lil_bunny, we're more than a brand—we're a promise. A promise to cradle your 
//             little one in safety, comfort, and pure love, from their very first moment.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default About;


// src/pages/AboutUs.jsx
// import React from 'react';
// import { FaHeart, FaShieldAlt, FaBabyCarriage, FaLeaf, FaStar } from 'react-icons/fa';

// const AboutUs = () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-b from-white to-rose-25 font-sans">
//       {/* Hero Section */}
//       <div className="relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-r from-rose-50/50 to-pink-50/30"></div>
        
//         <div className="container mx-auto px-6 py-20 md:py-28 relative">
//           {/* Logo & Brand */}
//           <div className="flex justify-center items-center mb-12">
//             <div className="relative">
//               <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center shadow-sm">
//                 <FaHeart className="text-2xl text-rose-400" />
//               </div>
//               <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white border-2 border-rose-100 flex items-center justify-center">
//                 <div className="w-2 h-2 rounded-full bg-rose-400"></div>
//               </div>
//             </div>
//             <h1 className="text-4xl font-serif font-light text-gray-800 ml-4 tracking-tight">
//               lil_bunny
//             </h1>
//           </div>

//           {/* Headline */}
//           <div className="max-w-2xl mx-auto text-center mb-16">
//             <h2 className="text-5xl md:text-6xl font-serif font-light text-gray-800 mb-8 leading-tight">
//               Where Safety Meets<br />
//               <span className="text-rose-400 font-normal">Softness</span>
//             </h2>
//             <p className="text-lg text-gray-600 leading-relaxed">
//               A premium collection of baby essentials designed with uncompromising 
//               safety standards and timeless elegance for your little one's precious beginnings.
//             </p>
//           </div>

//           {/* Divider */}
//           <div className="flex justify-center mb-16">
//             <div className="w-24 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent"></div>
//           </div>
//         </div>
//       </div>

//       {/* Story Section */}
//       <div className="container mx-auto px-6 -mt-8 mb-20">
//         <div className="bg-white rounded-2xl shadow-soft p-8 md:p-12 max-w-4xl mx-auto">
//           <div className="flex items-start mb-8">
//             <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center mr-4">
//               <FaHeart className="text-xl text-rose-400" />
//             </div>
//             <div>
//               <h3 className="text-2xl font-serif font-light text-gray-800 mb-2">
//                 Our Origin
//               </h3>
//               <p className="text-gray-500 text-sm">Founded by parents, for parents</p>
//             </div>
//           </div>

//           <div className="space-y-6 text-gray-700 leading-relaxed">
//             <p>
//               Born from the search for truly gentle baby products, lil_bunny emerged 
//               when founders Sophie and Leo couldn't find essentials that matched 
//               their standards for both safety and sophistication.
//             </p>
//             <p>
//               We believe your baby's world should be free from compromise—where 
//               every product is as safe as it is beautiful, as soft as it is durable.
//             </p>
//             <p>
//               Today, each piece in our collection carries this same dedication 
//               to purity, quality, and thoughtful design.
//             </p>
//           </div>

//           {/* Trust Badge */}
//           <div className="mt-8 pt-8 border-t border-gray-100">
//             <div className="flex items-center justify-center space-x-8">
//               <div className="flex items-center">
//                 <FaShieldAlt className="text-rose-400 mr-3" />
//                 <span className="text-gray-700">Certified Non-Toxic</span>
//               </div>
//               <div className="h-4 w-px bg-gray-200"></div>
//               <div className="flex items-center">
//                 <FaStar className="text-rose-400 mr-3" />
//                 <span className="text-gray-700">Premium Quality</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Values Grid */}
//       <div className="container mx-auto px-6 mb-20">
//         <div className="text-center mb-12">
//           <h3 className="text-3xl font-serif font-light text-gray-800 mb-4">
//             Our Philosophy
//           </h3>
//           <p className="text-gray-600 max-w-md mx-auto">
//             Four principles that guide every product we create
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
//           {/* Value 1 */}
//           <div className="group">
//             <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-soft transition-all duration-300 border border-gray-100 hover:border-rose-100">
//               <div className="flex items-start mb-6">
//                 <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose-50 to-pink-50 flex items-center justify-center group-hover:scale-105 transition-transform">
//                   <FaBabyCarriage className="text-xl text-rose-400" />
//                 </div>
//               </div>
//               <h4 className="text-xl font-light text-gray-800 mb-3">
//                 Cloud-Soft Comfort
//               </h4>
//               <p className="text-gray-600 leading-relaxed">
//                 Every fabric is chosen for its whisper-soft touch against delicate skin, 
//                 with seamless construction for uninterrupted comfort.
//               </p>
//             </div>
//           </div>

//           {/* Value 2 */}
//           <div className="group">
//             <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-soft transition-all duration-300 border border-gray-100 hover:border-rose-100">
//               <div className="flex items-start mb-6">
//                 <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center group-hover:scale-105 transition-transform">
//                   <FaLeaf className="text-xl text-emerald-400" />
//                 </div>
//               </div>
//               <h4 className="text-xl font-light text-gray-800 mb-3">
//                 Pure Materials
//               </h4>
//               <p className="text-gray-600 leading-relaxed">
//                 We use only non-toxic, sustainable materials that are gentle 
//                 for your baby and respectful of our planet's future.
//               </p>
//             </div>
//           </div>

//           {/* Value 3 */}
//           <div className="group">
//             <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-soft transition-all duration-300 border border-gray-100 hover:border-rose-100">
//               <div className="flex items-start mb-6">
//                 <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center group-hover:scale-105 transition-transform">
//                   <FaShieldAlt className="text-xl text-blue-400" />
//                 </div>
//               </div>
//               <h4 className="text-xl font-light text-gray-800 mb-3">
//                 Uncompromising Safety
//               </h4>
//               <p className="text-gray-600 leading-relaxed">
//                 Every product undergoes rigorous safety testing, exceeding 
//                 industry standards to ensure complete peace of mind.
//               </p>
//             </div>
//           </div>

//           {/* Value 4 */}
//           <div className="group">
//             <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-soft transition-all duration-300 border border-gray-100 hover:border-rose-100">
//               <div className="flex items-start mb-6">
//                 <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center group-hover:scale-105 transition-transform">
//                   <FaStar className="text-xl text-amber-400" />
//                 </div>
//               </div>
//               <h4 className="text-xl font-light text-gray-800 mb-3">
//                 Timeless Design
//               </h4>
//               <p className="text-gray-600 leading-relaxed">
//                 Thoughtful craftsmanship and elegant aesthetics that 
//                 endure through countless cuddles and milestones.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* CTA Section */}
//       <div className="container mx-auto px-6 mb-20">
//         <div className="max-w-3xl mx-auto text-center">
//           <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-12">
//             <h3 className="text-3xl font-serif font-light text-gray-800 mb-6">
//               Experience the lil_bunny Difference
//             </h3>
//             <p className="text-gray-600 mb-8 max-w-md mx-auto">
//               Discover our curated collection of essentials designed 
//               for your baby's gentle beginnings.
//             </p>
            
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <button className="px-8 py-3 bg-rose-400 text-white rounded-full hover:bg-rose-500 transition-colors duration-200 font-medium">
//                 View Collection
//               </button>
//               <button className="px-8 py-3 bg-white text-rose-400 rounded-full hover:bg-gray-50 transition-colors duration-200 font-medium border border-rose-200">
//                 Our Story
//               </button>
//             </div>

//             {/* Trust Indicators */}
//             <div className="mt-12 pt-8 border-t border-rose-100">
//               <p className="text-sm text-gray-500 mb-4">Trusted by parents worldwide</p>
//               <div className="flex justify-center space-x-6">
//                 <div className="text-center">
//                   <div className="text-2xl font-light text-gray-800 mb-1">10K+</div>
//                   <div className="text-xs text-gray-500">Happy Families</div>
//                 </div>
//                 <div className="h-8 w-px bg-gray-200"></div>
//                 <div className="text-center">
//                   <div className="text-2xl font-light text-gray-800 mb-1">50+</div>
//                   <div className="text-xs text-gray-500">Safety Certifications</div>
//                 </div>
//                 <div className="h-8 w-px bg-gray-200"></div>
//                 <div className="text-center">
//                   <div className="text-2xl font-light text-gray-800 mb-1">100%</div>
//                   <div className="text-xs text-gray-500">Non-Toxic Materials</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Final Quote */}
//       <div className="container mx-auto px-6 mb-20">
//         <div className="max-w-2xl mx-auto text-center">
//           <div className="relative">
//             <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center">
//               <FaHeart className="text-rose-400" />
//             </div>
//             <blockquote className="pt-8">
//               <p className="text-2xl font-serif font-light text-gray-700 italic leading-relaxed mb-6">
//                 "At lil_bunny, we believe the smallest details make the biggest 
//                 difference in your baby's world."
//               </p>
//               <div className="text-gray-500 text-sm">
//                 — Sophie & Leo, Founders
//               </div>
//             </blockquote>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AboutUs;


// src/pages/AboutUs.jsx
import React from 'react';
import { FaHeart, FaShieldAlt, FaLeaf, FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';

const AboutUs = () => {
  const values = [
    {
      icon: FaHeart,
      title: "Designed with Love",
      description: "Every product crafted with parental care",
      color: "from-rose-50 to-pink-50",
      iconColor: "text-rose-400"
    },
    {
      icon: FaShieldAlt,
      title: "Safety First",
      description: "Certified non-toxic materials",
      color: "from-blue-50 to-cyan-50",
      iconColor: "text-blue-400"
    },
    {
      icon: FaLeaf,
      title: "Eco-Conscious",
      description: "Sustainable & biodegradable",
      color: "from-emerald-50 to-green-50",
      iconColor: "text-emerald-400"
    },
    {
      icon: FaStar,
      title: "Premium Quality",
      description: "Luxury that lasts",
      color: "from-amber-50 to-orange-50",
      iconColor: "text-amber-400"
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-rose-25">
      {/* Hero Section with Visual Focus */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-linear-to-br from-rose-50/30 via-white to-pink-50/20"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-linear-to-r from-rose-100 to-pink-100 opacity-30 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-linear-to-r from-blue-50 to-cyan-50 opacity-20 blur-3xl"></div>

        <div className="relative container mx-auto px-6 py-12">
          {/* Logo Animation */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-8"
          >
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-linear-to-br from-rose-100 to-pink-100 flex items-center justify-center shadow-lg">
                <FaHeart className="text-3xl text-rose-500 animate-pulse" />
              </div>
              <div className="absolute -inset-2 rounded-full border-2 border-rose-200 animate-ping opacity-20"></div>
            </div>
          </motion.div>

          {/* Main Headline */}
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-7xl font-serif font-light text-gray-900 mb-6 leading-tight"
            >
              Love.<br/>
              <span className="text-rose-400 font-normal">Safety.</span><br/>
              <span className="font-normal">Pure.</span>
            </motion.h1>

            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-600 mb-12 max-w-md mx-auto"
            >
              Premium baby essentials for their perfect beginning.
            </motion.p>

            {/* Animated Button */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <button className="group relative px-12 py-4 bg-linear-to-r from-rose-400 to-pink-400 text-white rounded-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105">
                <span className="relative z-10 flex items-center text-lg">
                  Explore Collection
                  <svg className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-rose-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Showcase */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-light text-gray-900 mb-4">
              Our Promise to You
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Four pillars that define everything we create
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className={`absolute inset-0 bg-linear-to-br ${value.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl`}></div>
                  
                  <div className="relative z-10">
                    <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${value.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <value.icon className={`text-2xl ${value.iconColor}`} />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section - Visual Timeline */}
      <section className="py-20 bg-linear-to-b from-rose-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <motion.div
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-4xl font-serif font-light text-gray-900 mb-6">
                    Born from<br/>
                    <span className="text-rose-400 font-normal">Parental Love</span>
                  </h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 mr-4"></div>
                      <p className="text-gray-700">
                        Founded by parents who couldn't find safe, beautiful baby products
                      </p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 mr-4"></div>
                      <p className="text-gray-700">
                        Every product is tested, loved, and approved by our parent community
                      </p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 mr-4"></div>
                      <p className="text-gray-700">
                        Committed to making parenthood easier and more beautiful
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Visual Stats */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: "10K+", label: "Happy Families" },
                  { number: "100%", label: "Non-Toxic" },
                  { number: "50+", label: "Certifications" },
                  { number: "24/7", label: "Support" }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow"
                  >
                    <div className="text-3xl font-bold text-gray-900 mb-2">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-500">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with Visual Impact */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-linear-to-r from-rose-400/10 to-pink-400/10 rounded-3xl blur-3xl"></div>
            
            <div className="relative bg-linear-to-r from-rose-500 to-pink-500 rounded-3xl p-12 text-center overflow-hidden">
              {/* Floating Hearts */}
              <div className="absolute top-4 left-4 animate-bounce">
                <FaHeart className="text-white/20 text-4xl" />
              </div>
              <div className="absolute bottom-4 right-4 animate-bounce" style={{ animationDelay: '0.5s' }}>
                <FaHeart className="text-white/20 text-4xl" />
              </div>

              <h3 className="text-4xl font-serif font-light text-white mb-6">
                Ready for Peace of Mind?
              </h3>
              
              <p className="text-rose-100 mb-10 max-w-md mx-auto text-lg">
                Discover products trusted by thousands of parents worldwide.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-10 py-4 bg-white text-rose-500 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 hover:scale-105">
                  Shop Now
                </button>
                <button className="px-10 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 hover:scale-105">
                  Meet Our Story
                </button>
              </div>

              {/* Trust Badges */}
              <div className="mt-12 pt-8 border-t border-white/20">
                <div className="flex flex-wrap justify-center gap-6">
                  <div className="flex items-center text-white/80">
                    <FaShieldAlt className="mr-2" />
                    <span className="text-sm">Safety Certified</span>
                  </div>
                  <div className="flex items-center text-white/80">
                    <FaLeaf className="mr-2" />
                    <span className="text-sm">Eco-Friendly</span>
                  </div>
                  <div className="flex items-center text-white/80">
                    <FaStar className="mr-2" />
                    <span className="text-sm">Premium Quality</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Quote */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="text-rose-400 text-6xl mb-4">"</div>
              <p className="text-2xl font-serif font-light text-gray-800 mb-8 italic">
                We believe the best gifts you can give your baby are safety, comfort, and love.
              </p>
              <div className="text-gray-500">
                — Sophie & Leo, Founders
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;