
import React, { useContext, useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Wishcontext } from '../Context/WhishContext';
import { Cartcontext } from '../Context/CartContext';
import Footer from '../Pages/Footer';
import api from '../Service/api';
// import { api } from '../Service/api';

// Custom Icons
const StarIcon = ({ filled }) => (
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.5"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      fill={filled ? 'currentColor' : 'none'}
    />
  </svg>
);

const HeartIcon = ({ filled }) => (
  <svg
    className="w-8 h-8"
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.5"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z"
      fill={filled ? 'currentColor' : 'none'}
    />
  </svg>
);

function ProductDetails() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [animateHeart, setAnimateHeart] = useState(false);

  const { id } = useParams();
  const { wish, addtowish } = useContext(Wishcontext);
  const { cart, increaseQty, decreaseQty, addtocart } = useContext(Cartcontext);
  const navigate = useNavigate();
  const imageRef = useRef(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        // Fetch single product
        const res = await api.get(`/product/${id}`);
        setProduct(res.data);

        // Recommended products (same category if exists)
        if (res.data.category) {
          const recRes = await api.get(`/product?category=${res.data.category}`);
          setRecommendedProducts(
            recRes.data.filter((p) => p.id !== parseInt(id))
          );
        } else {
          // Fallback: show other products
          const recRes = await api.get('/product');
          setRecommendedProducts(
            recRes.data.filter((p) => p.id !== parseInt(id))
          );
        }
      } catch (err) {
        console.error('Error fetching product:', err.message);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  const incart = cart.find((item) => item.id === product?.id);
  // const isInWish = wish.some((item) => item.id === product.id);

const isInWish = product
  ? wish.some((item) => item?.id === product.id)
  : false;

  const handleWishlistClick = () => {
    if (!product) return;
    addtowish(product);
    setAnimateHeart(true);
    setTimeout(() => setAnimateHeart(false), 600);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Loading product...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold mb-4">Product not found</h2>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-3 bg-pink-500 text-white rounded-xl"
        >
          Back to Products
        </button>
      </div>
    );
  }

  const images = [product.image, product.image_url].filter(Boolean);
  const rating = product.rating || 4.8;
  const reviewCount = product.review_count || 120;
  const discount = product.old_price
    ? Math.round((1 - product.new_price / product.old_price) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 font-['Poppins']">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate("/shop")}
          className="mb-4 text-gray-600 hover:text-pink-500"
        >
          ← Back
        </button>

        <div className="flex flex-col lg:flex-row bg-white rounded-2xl shadow p-6">
          {/* Left Column - Images */}
          <div className="lg:w-1/2 flex flex-col">
            <img
              ref={imageRef}
              src={images[selectedImage] || '/placeholder.jpg'}
              alt={product.name}
              className="w-full h-auto object-contain rounded-xl mb-4"
            />
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Thumbnail ${idx}`}
                    className={`w-20 h-20 object-cover rounded-xl cursor-pointer border-2 ${
                      selectedImage === idx ? 'border-pink-500' : 'border-transparent'
                    }`}
                    onClick={() => setSelectedImage(idx)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Info */}
          <div className="lg:w-1/2 lg:pl-6 mt-6 lg:mt-0 flex flex-col">
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-bold">₹{product.new_price}</span>
              {product.old_price && (
                <span className="line-through text-gray-400">₹{product.old_price}</span>
              )}
              {discount > 0 && (
                <span className="text-green-600 font-semibold">-{discount}%</span>
              )}
            </div>
            <p className="mb-4 text-gray-700">{product.description}</p>

            <div className="flex items-center gap-4 mb-6">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} filled={i < Math.floor(rating)} />
              ))}
              <span className="text-gray-500">({reviewCount} reviews)</span>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-4">
              {!incart && (
                <button
                  onClick={() => addtocart(product)}
                  className="px-6 py-3 bg-pink-500 text-white rounded-xl"
                >
                  Add to Cart
                </button>
              )}
              {incart && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQty(incart.cartid)}
                    className="px-3 py-1 bg-gray-200 rounded"
                  >
                    -
                  </button>
                  <span>{incart.quantity}</span>
                  <button
                    onClick={() => increaseQty(incart.cartid)}
                    className="px-3 py-1 bg-gray-200 rounded"
                  >
                    +
                  </button>
                </div>
              )}
              
              <button
                onClick={handleWishlistClick}
                className={isInWish ? "text-red-500" : "text-white-bd-black"}

              >
                {/* <HeartIcon filled={wish.some((item) => item.id === product.id)} /> */}
                <HeartIcon filled={isInWish} />

              </button>
            </div>
          </div>
        </div>

        {/* Recommended Products */}
        {recommendedProducts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-4">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recommendedProducts.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-white rounded-xl p-4 shadow cursor-pointer"
                  onClick={() => navigate(`/products/${rec.id}`)}
                >
                  <img
                    src={rec.image || '/placeholder.jpg'}
                    alt={rec.name}
                    className="w-full h-40 object-cover rounded-xl mb-2"
                  />
                  <h3 className="font-semibold">{rec.name}</h3>
                  <span className="text-pink-500 font-bold">₹{rec.new_price}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />

      <style>{`
        @keyframes heartPop {
          0% { transform: scale(1); }
          50% { transform: scale(1.3); }
          100% { transform: scale(1); }
        }
        .animate-heart-pop {
          animation: heartPop 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}

export default ProductDetails;
