export const orders = [
  {
    id: "ORD-001",
    restaurant: { id: 1, name: "Nhà hàng Sài Gòn" },
    customer: { name: "Nguyễn Văn Nam", phone: "0901234567" },
    items: [
      { name: "Phở Bò Tái", quantity: 2, price: 65000 },
      { name: "Gỏi Cuốn", quantity: 1, price: 35000 },
      { name: "Nước Cam", quantity: 2, price: 25000 }
    ],
    total: 190000,
    status: "hoan-thanh",
    createdAt: "2024-10-07T08:30:00",
    deliveryTime: "2024-10-07T09:15:00",
    address: "123 Lê Văn Sỹ, Quận 3, TP.HCM",
    paymentMethod: "cash",
    notes: "Không hành"
  },
  {
    id: "ORD-002",
    restaurant: { id: 2, name: "Tokyo Sushi Bar" },
    customer: { name: "Trần Thị Lan", phone: "0912345678" },
    items: [
      { name: "Sushi Set A", quantity: 1, price: 280000 },
      { name: "Miso Soup", quantity: 2, price: 45000 }
    ],
    total: 325000,
    status: "dang-chuan-bi",
    createdAt: "2024-10-07T12:15:00",
    deliveryTime: null,
    address: "456 Nguyễn Thị Minh Khai, Quận 1, TP.HCM",
    paymentMethod: "card",
    notes: "Giao nhanh"
  },
  {
    id: "ORD-003",
    restaurant: { id: 3, name: "Pizza Corner" },
    customer: { name: "Lê Minh Tuấn", phone: "0923456789" },
    items: [
      { name: "Pizza Margherita", quantity: 1, price: 180000 },
      { name: "Coca Cola", quantity: 2, price: 20000 }
    ],
    total: 200000,
    status: "dang-giao",
    createdAt: "2024-10-07T18:45:00",
    deliveryTime: null,
    address: "789 Cách Mạng Tháng 8, Quận 10, TP.HCM",
    paymentMethod: "online",
    notes: ""
  },
  {
    id: "ORD-004",
    restaurant: { id: 1, name: "Nhà hàng Sài Gòn" },
    customer: { name: "Phạm Thị Hoa", phone: "0934567890" },
    items: [
      { name: "Cơm Tấm", quantity: 1, price: 55000 },
      { name: "Chả Cá", quantity: 1, price: 85000 }
    ],
    total: 140000,
    status: "da-huy",
    createdAt: "2024-10-07T11:20:00",
    deliveryTime: null,
    address: "321 Võ Văn Tần, Quận 3, TP.HCM",
    paymentMethod: "cash",
    notes: "Khách hủy"
  },
  {
    id: "ORD-005",
    restaurant: { id: 5, name: "BBQ House" },
    customer: { name: "Hoàng Văn Đức", phone: "0945678901" },
    items: [
      { name: "BBQ Set for 2", quantity: 1, price: 450000 },
      { name: "Kimchi", quantity: 1, price: 35000 },
      { name: "Soju", quantity: 1, price: 120000 }
    ],
    total: 605000,
    status: "da-xac-nhan",
    createdAt: "2024-10-07T19:30:00",
    deliveryTime: null,
    address: "654 Điện Biên Phủ, Quận Bình Thạnh, TP.HCM",
    paymentMethod: "card",
    notes: "Giao sau 20:00"
  },
  {
    id: "ORD-006",
    restaurant: { id: 2, name: "Tokyo Sushi Bar" },
    customer: { name: "Nguyễn Thị Mai", phone: "0956789012" },
    items: [
      { name: "Sashimi Set", quantity: 1, price: 350000 },
      { name: "Green Tea", quantity: 1, price: 30000 }
    ],
    total: 380000,
    status: "cho-xu-ly",
    createdAt: "2024-10-08T10:15:00",
    deliveryTime: null,
    address: "987 Lý Tự Trọng, Quận 1, TP.HCM",
    paymentMethod: "online",
    notes: "Gọi trước khi giao"
  }
];

export const getOrders = () => orders;
export const getOrderById = (id) => orders.find(o => o.id === id);
export const getOrdersByStatus = (status) => orders.filter(o => o.status === status);
export const getOrdersByRestaurant = (restaurantId) => orders.filter(o => o.restaurantId === restaurantId);

export const orderStatuses = {
  'cho-xu-ly': { label: "Chờ xử lý", variant: "warning" },
  'da-xac-nhan': { label: "Đã xác nhận", variant: "info" },
  'dang-chuan-bi': { label: "Đang chuẩn bị", variant: "warning" },
  'dang-giao': { label: "Đang giao", variant: "primary" },
  'hoan-thanh': { label: "Hoàn thành", variant: "success" },
  'da-huy': { label: "Đã hủy", variant: "danger" }
};