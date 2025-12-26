// // import { useParams } from "react-router-dom";
// // import { useEffect, useState } from "react";
// // import api from "../../../Service/api";

// // function OrderItems() {
// //   const { orderId } = useParams();
// //   const [items, setItems] = useState([]);

// // //   useEffect(() => {
// // //     api.get(`/orders/${orderId}`)
// // //       .then(res => setItems(res.data.items));
// // //   }, [orderId]);

// // useEffect(() => {
// //   const fetchOrderItems = async () => {
// //     const { data: users } = await api.get("/user");

// //     const order = users
// //       .flatMap(user => user.orders || [])
// //       .find(o => o.id.toString() === orderId);

// //     if (order) {
// //       setItems(order.items);
// //     }
// //   };

// //   fetchOrderItems();
// // }, [orderId]);

// //   return (
// //     <div className="max-w-4xl mx-auto bg-white rounded-lg border p-6">
// //       <h2 className="text-xl font-semibold mb-6">Order Items</h2>

// //       <div className="space-y-4">
// //         {items.map((item, idx) => (
// //           <div
// //             key={idx}
// //             className="flex items-center gap-4 p-4 border rounded-lg"
// //           >
// //             <img
// //               src={item.image}
// //               className="h-14 w-14 rounded-md object-cover"
// //             />
// //             <div className="flex-1">
// //               <p className="font-medium">{item.name}</p>
// //               <p className="text-sm text-gray-500">
// //                 Quantity: {item.quantity}
// //               </p>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// export default OrderItems;
// function OrderItems() {
//   const { orderId } = useParams();
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchOrderItems = async () => {
//       try {
//         const { data: users } = await api.get("/user");

//         const order = users
//           .flatMap(user => user.orders || [])
//           .find(o => o.id.toString() === orderId);

//         setItems(order?.items || []);
//       } catch (error) {
//         console.error("Failed to fetch order items", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrderItems();
//   }, [orderId]);

//   if (loading) {
//     return <p className="text-center">Loading items...</p>;
//   }

//   if (items.length === 0) {
//     return <p className="text-center text-gray-500">No items found</p>;
//   }

//   return (
//     <div className="max-w-4xl mx-auto bg-white rounded-lg border p-6">
//       <h2 className="text-xl font-semibold mb-6">
//         Order Items ({items.length})
//       </h2>

//       <div className="space-y-4">
//         {items.map((item, idx) => (
//           <div
//             key={idx}
//             className="flex items-center gap-4 p-4 border rounded-lg"
//           >
//             <img
//               src={item.image}
//               alt={item.name}
//               className="h-14 w-14 rounded-md object-cover"
//             />
//             <div className="flex-1">
//               <p className="font-medium">{item.name}</p>
//               <p className="text-sm text-gray-500">
//                 Quantity: {item.quantity}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../../Service/api";

function OrderItems() {
  const { orderId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const { data: users } = await api.get("/user");

        const order = users
          .flatMap(u => u.orders || [])
          .find(o => o.id.toString() === orderId);

        setItems(order?.items || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [orderId]);

  if (loading) return <p className="text-center">Loading...</p>;
  if (!items.length) return <p className="text-center">No items found</p>;

  return (
    <div className="max-w-4xl mx-auto bg-white border rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">
        Order Items ({items.length})
      </h2>

      {items.map((item, i) => (
        <div
          key={i}
          className="flex gap-4 items-center border p-4 rounded-lg mb-3"
        >
          <img
            src={item.image}
            alt={item.name}
            className="h-14 w-14 rounded object-cover"
          />
          <div>
            <p className="font-medium">{item.name}</p>
            <p className="text-sm text-gray-500">
              Quantity: {item.quantity}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrderItems;
