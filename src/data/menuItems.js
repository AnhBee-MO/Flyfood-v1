export const menuItems = [
  {
    id: 1,
    restaurantId: 1,
    name: "Phở Bò Tái",
    description: "Phở bò truyền thống với thịt bò tái, hành lá và rau thơm",
    price: 65000,
    category: "Phở",
    image: "/assets/images/default-food.svg",
    available: true,
    preparationTime: 15,
    ingredients: ["Bánh phở", "Thịt bò tái", "Hành lá", "Rau thơm", "Nước dùng"]
  },
  {
    id: 2,
    restaurantId: 1,
    name: "Phở Gà",
    description: "Phở gà thơm ngon với thịt gà luộc và nước dùng trong",
    price: 60000,
    category: "Phở",
    image: "/assets/images/default-food.svg",
    available: true,
    preparationTime: 12,
    ingredients: ["Bánh phở", "Thịt gà", "Hành lá", "Rau thơm", "Nước dùng gà"]
  },
  {
    id: 3,
    restaurantId: 2,
    name: "Bún Bò Huế",
    description: "Bún bò Huế cay nồng đặc trưng miền Trung",
    price: 70000,
    category: "Bún",
    image: "/assets/images/default-food.svg",
    available: true,
    preparationTime: 18,
    ingredients: ["Bún", "Thịt bò", "Chả cua", "Tôm", "Nước dùng cay"]
  },
  {
    id: 4,
    restaurantId: 2,
    name: "Cơm Tấm Sườn Nướng",
    description: "Cơm tấm với sườn nướng thơm lừng, chả trứng và bì",
    price: 75000,
    category: "Cơm",
    image: "/assets/images/default-food.svg",
    available: true,
    preparationTime: 20,
    ingredients: ["Cơm tấm", "Sườn nướng", "Chả trứng", "Bì", "Nước mắm pha"]
  },
  {
    id: 5,
    restaurantId: 3,
    name: "Bánh Mì Thịt Nướng",
    description: "Bánh mì giòn với thịt nướng, pate và rau sống",
    price: 25000,
    category: "Bánh mì",
    image: "/assets/images/default-food.svg",
    available: true,
    preparationTime: 8,
    ingredients: ["Bánh mì", "Thịt nướng", "Pate", "Rau sống", "Đồ chua"]
  },
  {
    id: 6,
    restaurantId: 3,
    name: "Chè Ba Màu",
    description: "Chè ba màu truyền thống với đậu xanh, đậu đỏ và thạch",
    price: 20000,
    category: "Chè",
    image: "/assets/images/default-food.svg",
    available: true,
    preparationTime: 5,
    ingredients: ["Đậu xanh", "Đậu đỏ", "Thạch", "Nước cốt dừa", "Đá bào"]
  },
  {
    id: 7,
    restaurantId: 4,
    name: "Gỏi Cuốn Tôm Thịt",
    description: "Gỏi cuốn tươi với tôm, thịt và rau sống, chấm nước mắm",
    price: 45000,
    category: "Gỏi",
    image: "/assets/images/default-food.svg",
    available: true,
    preparationTime: 10,
    ingredients: ["Bánh tráng", "Tôm", "Thịt luộc", "Rau sống", "Bún"]
  },
  {
    id: 8,
    restaurantId: 4,
    name: "Cà Phê Sữa Đá",
    description: "Cà phê phin truyền thống với sữa đặc và đá",
    price: 18000,
    category: "Đồ uống",
    image: "/assets/images/default-food.svg",
    available: true,
    preparationTime: 5,
    ingredients: ["Cà phê phin", "Sữa đặc", "Đá"]
  },
  {
    id: 9,
    restaurantId: 5,
    name: "Bánh Xèo",
    description: "Bánh xèo giòn với tôm, thịt và giá đỗ",
    price: 55000,
    category: "Bánh",
    image: "/assets/images/default-food.svg",
    available: true,
    preparationTime: 15,
    ingredients: ["Bột bánh xèo", "Tôm", "Thịt", "Giá đỗ", "Rau sống"]
  },
  {
    id: 10,
    restaurantId: 5,
    name: "Trà Đá",
    description: "Trà đá mát lạnh, thức uống phổ biến",
    price: 5000,
    category: "Đồ uống",
    image: "/assets/images/default-food.svg",
    available: true,
    preparationTime: 2,
    ingredients: ["Trà", "Đá", "Đường"]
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