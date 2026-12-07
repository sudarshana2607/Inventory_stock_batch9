// Quantity at or below this number counts as "low stock"
export const LOW_STOCK_LIMIT = 5;

export const CATEGORIES = ["Electronics", "Stationery", "Furniture", "Groceries", "Other"];

export const initialProducts = [
  { id: 1, name: "Wireless Mouse", sku: "ELE-2041", supplierId: 1, category: "Electronics", price: 899, quantity: 24, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=120&h=120&q=75" },
  { id: 2, name: "USB-C Cable", sku: "ELE-2042", supplierId: 1, category: "Electronics", price: 349, quantity: 4, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=120&h=120&q=75" },
  { id: 3, name: "A4 Notebook", sku: "STA-1028", supplierId: 2, category: "Stationery", price: 120, quantity: 60, image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=120&h=120&q=75" },
  { id: 4, name: "Gel Pen Pack", sku: "STA-1032", supplierId: 2, category: "Stationery", price: 80, quantity: 3, image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=120&h=120&q=75" },
  { id: 5, name: "Office Chair", sku: "FUR-3011", supplierId: 3, category: "Furniture", price: 5499, quantity: 8, image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=120&h=120&q=75" },
  { id: 6, name: "Filter Coffee 500g", sku: "GRO-4018", category: "Groceries", price: 410, quantity: 15, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=120&h=120&q=75" },
];

export const initialSuppliers = [
  { id: 1, name: "Northstar Supply Co.", contact: "Aarav Mehta", email: "orders@northstar.example", phone: "+91 98765 12001" },
  { id: 2, name: "Paper & Co.", contact: "Mira Shah", email: "hello@paperco.example", phone: "+91 98765 12002" },
  { id: 3, name: "Workspace Essentials", contact: "Kabir Rao", email: "sales@workspace.example", phone: "+91 98765 12003" },
];

// The admin / account owner shown in the sidebar and on the About page
export const ADMIN = {
  name: "Alexandra Smith",
  role: "Inventory manager",
  workspace: "Westfield Goods",
  email: "alexandra@westfieldgoods.example",
  phone: "+91 98765 43200",
  since: "March 2024",
  duties: ["Stock control", "Supplier orders", "Low-stock reviews", "Monthly audits"],
};

export const initialMessages = [
  {
    id: "m-1",
    name: "Rohan Iyer",
    email: "rohan@example.com",
    message: "Can we get a weekly low-stock summary by email? It would help our purchase planning.",
    date: new Date(Date.now() - 86400000).toISOString(),
  },
];
