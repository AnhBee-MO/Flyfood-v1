export const dashboardStats = {
  totalRevenue: 892000000,
  totalOrders: 8920,
  activeRestaurants: 4,
  averageOrderValue: 185000,
  growthRate: {
    revenue: 12.5,
    orders: 8.3,
    restaurants: 0,
    averageOrder: 3.8
  }
};

export const revenueData = [
  { month: "Jan", revenue: 65000000, orders: 650 },
  { month: "Feb", revenue: 72000000, orders: 720 },
  { month: "Mar", revenue: 68000000, orders: 680 },
  { month: "Apr", revenue: 78000000, orders: 780 },
  { month: "May", revenue: 85000000, orders: 850 },
  { month: "Jun", revenue: 92000000, orders: 920 },
  { month: "Jul", revenue: 88000000, orders: 880 },
  { month: "Aug", revenue: 95000000, orders: 950 },
  { month: "Sep", revenue: 102000000, orders: 1020 },
  { month: "Oct", revenue: 89000000, orders: 890 }
];

export const topRestaurants = [
  {
    id: 3,
    name: "Pizza Corner",
    revenue: 156000000,
    orders: 2100,
    rating: 4.2,
    growth: 15.2
  },
  {
    id: 1,
    name: "Nhà hàng Sài Gòn",
    revenue: 125000000,
    orders: 1250,
    rating: 4.5,
    growth: 8.7
  },
  {
    id: 5,
    name: "BBQ House",
    revenue: 234000000,
    orders: 1680,
    rating: 4.6,
    growth: 22.1
  },
  {
    id: 2,
    name: "Tokyo Sushi Bar",
    revenue: 98000000,
    orders: 890,
    rating: 4.8,
    growth: 5.3
  }
];

export const orderStatusDistribution = [
  { status: "delivered", count: 5420, percentage: 60.8 },
  { status: "on_delivery", count: 1250, percentage: 14.0 },
  { status: "preparing", count: 1890, percentage: 21.2 },
  { status: "cancelled", count: 360, percentage: 4.0 }
];

export const popularDishes = [
  {
    name: "Phở Bò Tái",
    restaurant: "Nhà hàng Sài Gòn",
    orders: 450,
    revenue: 29250000
  },
  {
    name: "Pizza Margherita",
    restaurant: "Pizza Corner",
    orders: 380,
    revenue: 68400000
  },
  {
    name: "BBQ Set for 2",
    restaurant: "BBQ House",
    orders: 320,
    revenue: 144000000
  },
  {
    name: "Sushi Set A",
    restaurant: "Tokyo Sushi Bar",
    orders: 280,
    revenue: 78400000
  },
  {
    name: "Bulgogi",
    restaurant: "BBQ House",
    orders: 250,
    revenue: 45000000
  }
];

export const hourlyOrderData = [
  { hour: "06:00", orders: 12 },
  { hour: "07:00", orders: 28 },
  { hour: "08:00", orders: 45 },
  { hour: "09:00", orders: 32 },
  { hour: "10:00", orders: 25 },
  { hour: "11:00", orders: 58 },
  { hour: "12:00", orders: 125 },
  { hour: "13:00", orders: 98 },
  { hour: "14:00", orders: 42 },
  { hour: "15:00", orders: 35 },
  { hour: "16:00", orders: 28 },
  { hour: "17:00", orders: 48 },
  { hour: "18:00", orders: 85 },
  { hour: "19:00", orders: 112 },
  { hour: "20:00", orders: 95 },
  { hour: "21:00", orders: 68 },
  { hour: "22:00", orders: 42 },
  { hour: "23:00", orders: 25 }
];

export const getDashboardStats = () => dashboardStats;
export const getRevenueData = () => revenueData;
export const getTopRestaurants = () => topRestaurants;
export const getOrderStatusDistribution = () => orderStatusDistribution;
export const getPopularDishes = () => popularDishes;
export const getHourlyOrderData = () => hourlyOrderData;