export const menuItems = [
  // Nhà hàng Sài Gòn
  {
    id: 1,
    restaurantId: 1,
    name: "Phở Bò Tái",
    description: "Phở bò tái truyền thống với nước dùng đậm đà",
    price: 65000,
    category: "Món chính",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300",
    available: true,
    preparationTime: 15,
    ingredients: ["Bánh phở", "Thịt bò tái", "Hành lá", "Ngò gai"]
  },
  {
    id: 2,
    restaurantId: 1,
    name: "Gỏi Cuốn",
    description: "Gỏi cuốn tôm thịt tươi ngon với nước chấm đặc biệt",
    price: 35000,
    category: "Khai vị",
    image: "https://images.unsplash.com/photo-1559847844-d721426d6edc?w=300",
    available: true,
    preparationTime: 10,
    ingredients: ["Bánh tráng", "Tôm", "Thịt ba chỉ", "Bún", "Rau sống"]
  },
  {
    id: 3,
    restaurantId: 1,
    name: "Cơm Tấm",
    description: "Cơm tấm sườn nướng với chả trứng và bì",
    price: 55000,
    category: "Món chính",
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=300",
    available: true,
    preparationTime: 20,
    ingredients: ["Cơm tấm", "Sườn nướng", "Chả trứng", "Bì", "Đồ chua"]
  },

  // Tokyo Sushi Bar
  {
    id: 4,
    restaurantId: 2,
    name: "Sushi Set A",
    description: "Set sushi cao cấp gồm 12 miếng sushi tươi ngon",
    price: 280000,
    category: "Set menu",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300",
    available: true,
    preparationTime: 25,
    ingredients: ["Cá hồi", "Cá ngừ", "Tôm", "Cơm sushi", "Wasabi"]
  },
  {
    id: 5,
    restaurantId: 2,
    name: "Ramen Tonkotsu",
    description: "Ramen nước dùng xương heo đậm đà với thịt xá xíu",
    price: 120000,
    category: "Món chính",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300",
    available: true,
    preparationTime: 18,
    ingredients: ["Mì ramen", "Nước dùng tonkotsu", "Thịt xá xíu", "Trứng"]
  },

  // Pizza Corner
  {
    id: 6,
    restaurantId: 3,
    name: "Pizza Margherita",
    description: "Pizza truyền thống Ý với cà chua, mozzarella và húng quế",
    price: 180000,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300",
    available: true,
    preparationTime: 22,
    ingredients: ["Bột pizza", "Cà chua", "Mozzarella", "Húng quế"]
  },
  {
    id: 7,
    restaurantId: 3,
    name: "Pizza Pepperoni",
    description: "Pizza với xúc xích pepperoni và phô mai mozzarella",
    price: 220000,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300",
    available: true,
    preparationTime: 22,
    ingredients: ["Bột pizza", "Pepperoni", "Mozzarella", "Sốt cà chua"]
  },

  // BBQ House
  {
    id: 8,
    restaurantId: 5,
    name: "BBQ Set for 2",
    description: "Set nướng Hàn Quốc cho 2 người với thịt bò và thịt heo",
    price: 450000,
    category: "Set menu",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=300",
    available: true,
    preparationTime: 30,
    ingredients: ["Thịt bò", "Thịt heo", "Kimchi", "Rau sống", "Banchan"]
  },
  {
    id: 9,
    restaurantId: 5,
    name: "Bulgogi",
    description: "Thịt bò nướng kiểu Hàn với gia vị đặc trưng",
    price: 180000,
    category: "Món chính",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300",
    available: true,
    preparationTime: 25,
    ingredients: ["Thịt bò", "Nước sốt bulgogi", "Hành tây", "Tỏi"]
  }
];

export const getMenuItems = () => menuItems;
export const getMenuItemById = (id) => menuItems.find(item => item.id === parseInt(id));
export const getMenuItemsByRestaurant = (restaurantId) => 
  menuItems.filter(item => item.restaurantId === parseInt(restaurantId));
export const getAvailableMenuItems = () => menuItems.filter(item => item.available);

export const categories = [
  "Tất cả",
  "Khai vị", 
  "Món chính",
  "Pizza",
  "Set menu",
  "Đồ uống",
  "Tráng miệng"
];