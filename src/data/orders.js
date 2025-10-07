export const orders = [
  {
    id: "ORD-001",
    restaurantId: 1,
    restaurantName: "Nhà hàng Sài Gòn",
    customerName: "Nguyễn Văn Nam",
    customerPhone: "0901234567",
    items: [
      { name: "Phở Bò Tái", quantity: 2, price: 65000 },
      { name: "Gỏi Cuốn", quantity: 1, price: 35000 },
      { name: "Nước Cam", quantity: 2, price: 25000 }
    ],
    totalAmount: 190000,
    status: "delivered",
    orderTime: "2024-10-07T08:30:00",
    deliveryTime: "2024-10-07T09:15:00",
    address: "123 Lê Văn Sỹ, Quận 3, TP.HCM",
    paymentMethod: "cash",
    notes: "Không hành"
  },
  {
    id: "ORD-002",
    restaurantId: 2,
    restaurantName: "Tokyo Sushi Bar",
    customerName: "Trần Thị Lan",
    customerPhone: "0912345678",
    items: [
      { name: "Sushi Set A", quantity: 1, price: 280000 },
      { name: "Miso Soup", quantity: 2, price: 45000 }
    ],
    totalAmount: 325000,
    status: "preparing",
    orderTime: "2024-10-07T12:15:00",
    deliveryTime: null,
    address: "456 Nguyễn Thị Minh Khai, Quận 1, TP.HCM",
    paymentMethod: "card",
    notes: "Giao nhanh"
  },
  {
    id: "ORD-003",
    restaurantId: 3,
    restaurantName: "Pizza Corner",
    customerName: "Lê Minh Tuấn",
    customerPhone: "0923456789",
    items: [
      { name: "Pizza Margherita", quantity: 1, price: 180000 },
      { name: "Coca Cola", quantity: 2, price: 20000 }
    ],
    totalAmount: 200000,
    status: "on_delivery",
    orderTime: "2024-10-07T18:45:00",
    deliveryTime: null,
    address: "789 Cách Mạng Tháng 8, Quận 10, TP.HCM",
    paymentMethod: "online",
    notes: ""
  },
  {
    id: "ORD-004",
    restaurantId: 1,
    restaurantName: "Nhà hàng Sài Gòn",
    customerName: "Phạm Thị Hoa",
    customerPhone: "0934567890",
    items: [
      { name: "Cơm Tấm", quantity: 1, price: 55000 },
      { name: "Chả Cá", quantity: 1, price: 85000 }
    ],
    totalAmount: 140000,
    status: "cancelled",
    orderTime: "2024-10-07T11:20:00",
    deliveryTime: null,
    address: "321 Võ Văn Tần, Quận 3, TP.HCM",
    paymentMethod: "cash",
    notes: "Khách hủy"
  },
  {
    id: "ORD-005",
    restaurantId: 5,
    restaurantName: "BBQ House",
    customerName: "Hoàng Văn Đức",
    customerPhone: "0945678901",
    items: [
      { name: "BBQ Set for 2", quantity: 1, price: 450000 },
      { name: "Kimchi", quantity: 1, price: 35000 },
      { name: "Soju", quantity: 1, price: 120000 }
    ],
    totalAmount: 605000,
    status: "confirmed",
    orderTime: "2024-10-07T19:30:00",
    deliveryTime: null,
    address: "654 Điện Biên Phủ, Quận Bình Thạnh, TP.HCM",
    paymentMethod: "card",
    notes: "Giao sau 20:00"
  }
];

export const getOrders = () => orders;
export const getOrderById = (id) => orders.find(o => o.id === id);
export const getOrdersByStatus = (status) => orders.filter(o => o.status === status);
export const getOrdersByRestaurant = (restaurantId) => orders.filter(o => o.restaurantId === restaurantId);

export const orderStatuses = {
  confirmed: { label: "Đã xác nhận", color: "blue" },
  preparing: { label: "Đang chuẩn bị", color: "yellow" },
  on_delivery: { label: "Đang giao", color: "purple" },
  delivered: { label: "Đã giao", color: "green" },
  cancelled: { label: "Đã hủy", color: "red" }
};