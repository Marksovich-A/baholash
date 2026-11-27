export const items = [
  {
    id: "item1",
    name: "Coca-Cola",
    category: "soda", // Kategoriya qo'shildi
    type: "Shirin va gazlangan",
    ratingSum: 504, 
    ratingCount: 120,
    worthYes: 102, // 120 ning 85% i
    worthNo: 18,   // 120 ning 15% i
    variants: [
      // volume endi Number, packaging inglizcha kodda, isSparkling mantiqiy (boolean) qilib ajratildi
      { id: "v1-1", packaging: "plastic", volume: 1.5, price: 12000, isSparkling: true },
      { id: "v1-2", packaging: "glass", volume: 0.5, price: 8000, isSparkling: true },
      { id: "v1-3", packaging: "can", volume: 0.33, price: 7000, isSparkling: true }
    ]
  },
  {
    id: "item2",
    name: "Fuzetea",
    category: "tea",
    type: "Sovuq choy",
    ratingSum: 315, 
    ratingCount: 70,
    worthYes: 63, // 70 ning 90% i
    worthNo: 7,
    variants: [
      { id: "v2-1", flavor: "Shaftolili", packaging: "plastic", volume: 1.0, price: 9000, isSparkling: false },
      { id: "v2-2", flavor: "Limon va yalpizli", packaging: "plastic", volume: 1.0, price: 9000, isSparkling: false },
      { id: "v2-3", flavor: "Qulupnayli", packaging: "plastic", volume: 0.5, price: 5000, isSparkling: false }
    ]
  },
  {
    id: "item3",
    name: "Hydrolife",
    category: "water",
    type: "Tabiiy mineral suv",
    ratingSum: 408, 
    ratingCount: 85,
    worthYes: 80, // 85 ning ~94% i
    worthNo: 5,
    variants: [
      { id: "v3-1", packaging: "plastic", volume: 1.5, price: 3000, isSparkling: false },
      { id: "v3-2", packaging: "plastic", volume: 1.5, price: 3000, isSparkling: true },
      { id: "v3-3", packaging: "glass", volume: 0.5, price: 5000, isSparkling: false }
    ]
  }
];