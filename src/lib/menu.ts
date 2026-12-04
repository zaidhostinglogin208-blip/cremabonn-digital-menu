export type MenuItem = {
  id: string; name: string; price: number; category: string; available: boolean;
};

export const categories = [
  "Veg Savouries", "Chicken Savouries", "Pastries", "Brownie, Cake and Tart",
  "Bread and Loafs", "Cookies", "Appetizer", "Classic Sub", "Add-ons", "Brew",
  "Tea Riffic", "Mock-arita, Magic", "Fizz-astic", "Cool Crema Blends", "Milkshake", "Crusher"
];

export const seedMenu: Omit<MenuItem, "id">[] = [
  ...[
    ["Vegetable Patties",60],["Paneer Patties",60],["Cheese Corn Patties",50],["Paneer Double Deck Pizza",70],["Paneer Roll",70],["Cheese Corn Roll",60],["Paneer Hot Dog",70],["Cheesy Paneer Roll",70],["Korean Buns",80],["Mushroom Patty",55],["Paneer Bread Spring Roll",70],["Italian Tie(Veg)",80]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Veg Savouries",available:true})),
  ...[
    ["Chicken Patties",65],["Chicken Roll",80],["Chicken Hot Dog",80],["Chicken Cheese Pie",70],["Chicken Double Deck Pizza",80],["Cheesy Chicken Roll",85],["Chicken Crunch Rolls",85],["Chicken Cobb Crust",80]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Chicken Savouries",available:true})),
  ...[
    ["Pineapple Pastry",50],["Pista Pastry",60],["White Forest Pastry",60],["Black Forest Pastry",50],["Chocolate Pastry",50],["Red Velvet",60],["Strawberry",50],["Butter Scotch",50],["Triple Chocolate",145],["Choco Walnut Slice Of Pie",150],["Choco Truffle Cheese Cake",140],["Oreo Cream Cheese Cake",125],["Choco Lava Ooze",60],["Choco Glass Mousse",70],["Red Velvet Slice Of Pie",60]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Pastries",available:true})),
  ...[
    ["Choco Glaze Doughnut",60],["Chocolate Swiss Roll",70],["Chocolate Tart",50],["BROWNIE",100],["Biscoff Cheese Cake",105],["Chocolate Cheese Cake",125],["Blue Berry Cheese Cake",100]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Brownie, Cake and Tart",available:true})),
  ...[
    ["Fruit Bun",20],["Burger Bun",40],["Fruit Bread",60],["Brown Bread",55],["Atta Bread",60],["Milk Bread",60],["Multi Grain Bread",80],["Garlic Loaf",70]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Bread and Loafs",available:true})),
  ...[
    ["Shrewsburry",180],["Jeera Salted",150],["Kaju Butter",180],["Pizza Cookies",170],["Double Choco",180],["Peanut Butter",160],["Honey Almond",180],["Choco Kaju",180],["Chilli Coriander",190],["Honey Oats",190],["Multi Grain",190],["Dry Fruits",180],["Red Velvet Cookie",200],["Berry Butter Cookies",160],["Coffee Cookies",190],["Double Chocolate Cookies",180],["Almond Coconut Cookies",180],["Besan Cookies",160]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Cookies",available:true})),
  ...[
    ["FRENCH FRIES SALTED",99],["FRENCH FRIES PERIPERI",119],["CLASSIC GARLIC BREAD",99],["ITALIAN TOASTIES ( CHILLI CHEESE, GARLIC BREAD & BRUCHETTA)",109],["CHICKEN POPCORN",129],["Chicken Lolipop",129],["Chicken Cheese Cigar",149],["Fish Finger",139],["Fish And Chips",179],["Paneer Finger",119]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Appetizer",available:true})),
  ...[
    ["VEG SANDO",80],["CHICKEN SANDO",90],["CHEESE & CHICKEN SANDO",90]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Classic Sub",available:true})),
  ...[
    ["CHEESE SLICE",20],["VEGGIES",25]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Add-ons",available:true})),
  ...[
    ["ESPRESSO (SINGLE SHOT )",65],["ESPRESSO ( DOUBLE SHOT )",89],["AMERICANO",99],["CLASSIC FILTER COFFEE",89],["CAFE-AU-LATE",119],["CAFE-O-MOCHA",129],["HOT CHOCOLATE",119],["ADD - ON MARSHMALLOW ( 2PCS )",30],["Cappuccino",119],["Flat White",119]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Brew",available:true})),
  ...[
    ["DARJEELING TEA",59],["ASSAM TEA",49],["GREEN TEA",59],["MASALA TEA",89],["Ginger Tea",89],["Lemon Tea",59]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Tea Riffic",available:true})),
  ...[
    ["ADD - ON ICECREAM ( VANILLA )",40],["ADD - ON ICECREAM ( CHOCOLATE )",50],["ICED TEA ( CLASSIC LEMON / PEACH / GREEN APPLE & STRAWBERRY )",139],["VIRGIN MOJITO",119],["Mango Tango",129],["Pink Lemonade",129],["Green Apple Crush",119],["Strawberry Splash",119],["Blueberry Blast",119],["Peach Paradise",119],["Tom & Jerry",129]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Mock-arita, Magic",available:true})),
  ...[
    ["FRESH LIME SODA",89],["JUICE ( ORANGE / PINEAPPLE / MANGO / CRANBERRY )",79],["AERATED BEVERAGE(200ml)",20],["WATER 500 ML",10]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Fizz-astic",available:true})),
  ...[
    ["Cold Coffee Regular",139],["Hazelnut Cold Coffee Shake",149],["Iced Americano",119],["Iced Cappuccino",129],["Frappe(Hazelnut/Chocolate/Vanilla)",159],["Signature Brownie Frappe",169]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Cool Crema Blends",available:true})),
  ...[
    ["Classic Vanilla Shake",159],["Chocolate Indulgence",169],["Mango Magic",169],["Fresh Strawberry Bliss",169],["Mixed Berry Blast",179],["Choco Brownie Blast",199]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Milkshake",available:true})),
  ...[
    ["Strawberry/Mango/Blueberry/Peach/Green Apple",159],["Mixed Crush",169]
  ].map(([name,price])=>({name:String(name),price:Number(price),category:"Crusher",available:true}))
];
