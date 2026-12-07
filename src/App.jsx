import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Categories from "./pages/Categories.jsx";
import StockMovements from "./pages/StockMovements.jsx";
import Suppliers from "./pages/Suppliers.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import { CATEGORIES, initialMessages, initialProducts, initialSuppliers } from "./data/initialProducts.js";

const openingMovements = initialProducts
  .filter((product) => product.quantity > 0)
  .map((product, index) => ({
    id: `opening-${product.id}`,
    productId: product.id,
    product: product.name,
    supplierId: product.supplierId,
    supplier: initialSuppliers.find((supplier) => String(supplier.id) === String(product.supplierId))?.name || "",
    type: "in",
    quantity: product.quantity,
    date: new Date(Date.now() - index * 3600000).toISOString(),
    reason: "Opening balance",
  }));

const loadSavedData = (key, fallback) => {
  try {
    const saved = window.localStorage.getItem(`stockroom.${key}`);
    if (!saved) return fallback;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (error) {
    console.error(`Unable to load saved ${key} data.`, error);
    return fallback;
  }
};

export default function App() {
  const [products, setProducts] = useState(() => loadSavedData("products", initialProducts));
  const [categories, setCategories] = useState(() => loadSavedData("categories", CATEGORIES));
  const [suppliers, setSuppliers] = useState(() => loadSavedData("suppliers", initialSuppliers));
  const [movements, setMovements] = useState(() => loadSavedData("movements", openingMovements));
  const [messages, setMessages] = useState(initialMessages);
  const [toast, setToast] = useState(null);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    document.title = "StockRoom | Inventory management";
  }, []);

  useEffect(() => {
    [["products", products], ["categories", categories], ["suppliers", suppliers], ["movements", movements]]
      .forEach(([key, value]) => {
        try {
          window.localStorage.setItem(`stockroom.${key}`, JSON.stringify(value));
        } catch (error) {
          console.error(`Unable to save ${key} data.`, error);
          notify("Changes could not be saved in this browser.", "error");
        }
      });
  }, [products, categories, suppliers, movements]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const notify = (message, kind = "success") => {
    setToast({ id: Date.now(), message, kind });
  };

  const addMovement = (product, type, quantity, reason, supplier = "", supplierId = "") => {
    if (!quantity) return;
    setMovements((current) => [
      {
        id: `${Date.now()}-${Math.random()}`,
        productId: product.id,
        product: product.name,
        supplierId,
        supplier,
        type,
        quantity,
        date: new Date().toISOString(),
        reason,
      },
      ...current,
    ]);
  };

  const saveProduct = (data, editingProduct = null) => {
    if (editingProduct) {
      setProducts((current) =>
        current.map((product) =>
          product.id === editingProduct.id ? { ...product, ...data } : product
        )
      );
      if (data.quantity !== editingProduct.quantity) {
        const difference = data.quantity - editingProduct.quantity;
        addMovement(
          { ...editingProduct, ...data },
          difference > 0 ? "in" : "out",
          Math.abs(difference),
          "Product edit adjustment"
        );
      }
      notify(`${data.name} updated.`);
      return;
    }

      const productId = Math.max(0, ...products.map((item) => Number(item.id) || 0)) + 1;
      const product = {
        ...data,
        id: productId,
        sku: data.sku || `INV-${String(productId).padStart(6, "0")}`,
      };
    setProducts((current) => [...current, product]);
    addMovement(product, "in", product.quantity, "Initial stock");
    notify(`${product.name} added to inventory.`);
  };

  const deleteProduct = (id) => {
    const product = products.find((item) => item.id === id);
    if (!product) return;
    setProducts((current) => current.filter((item) => item.id !== id));
    notify(`${product.name} deleted.`);
  };

  const changeStock = (id, difference, reason = "Manual stock adjustment") => {
    const product = products.find((item) => item.id === id);
    if (!product) return false;
    const nextQuantity = product.quantity + difference;
    if (nextQuantity < 0) {
      notify("Stock cannot be reduced below zero.", "error");
      return false;
    }
    if (difference === 0) return true;
    setProducts((current) =>
      current.map((item) => item.id === id ? { ...item, quantity: nextQuantity } : item)
    );
    addMovement(product, difference > 0 ? "in" : "out", Math.abs(difference), reason);
    notify(`${product.name} stock updated.`);
    return true;
  };

  // Receive stock from a supplier: adds to the product quantity and logs a movement
  const receiveStock = (supplier, productId, quantity) => {
    const product = products.find((item) => String(item.id) === String(productId));
    if (!product || !(quantity > 0)) return false;
    setProducts((current) =>
      current.map((item) => item.id === product.id
        ? { ...item, quantity: item.quantity + quantity, supplierId: item.supplierId || supplier.id }
        : item)
    );
    addMovement(product, "in", quantity, `Received from ${supplier.name}`, supplier.name, supplier.id);
    notify(`${quantity} units of ${product.name} received from ${supplier.name}.`);
    return true;
  };

  const sendMessage = (data) => {
    setMessages((current) => [{ id: `m-${Date.now()}`, ...data, date: new Date().toISOString() }, ...current]);
    notify("Message sent. It now appears in your inbox below.");
  };
  const deleteMessage = (id) => {
    setMessages((current) => current.filter((item) => item.id !== id));
    notify("Message deleted.");
  };
  const clearMessages = () => {
    setMessages([]);
    notify("All messages cleared.");
  };

  const addCategory = (name) => {
    setCategories((current) => [...current, name]);
    notify(`${name} category added.`);
  };

  const renameCategory = (oldName, newName) => {
    setCategories((current) => current.map((name) => name === oldName ? newName : name));
    setProducts((current) =>
      current.map((product) =>
        product.category === oldName ? { ...product, category: newName } : product
      )
    );
    notify(`${oldName} category updated.`);
  };

  const deleteCategory = (name) => {
    setCategories((current) => current.filter((category) => category !== name));
    notify(`${name} category removed.`);
  };

  const saveSupplier = (data, supplier = null) => {
    if (supplier) {
      setSuppliers((current) =>
        current.map((item) => item.id === supplier.id ? { ...item, ...data } : item)
      );
      notify(`${data.name} supplier updated.`);
      return;
    }
    const supplierId = Math.max(0, ...suppliers.map((item) => Number(item.id) || 0)) + 1;
    setSuppliers((current) => [...current, { id: supplierId, ...data }]);
    notify(`${data.name} supplier added.`);
  };

  const deleteSupplier = (id) => {
    const supplier = suppliers.find((item) => item.id === id);
    setSuppliers((current) => current.filter((item) => item.id !== id));
    if (supplier) notify(`${supplier.name} supplier removed.`);
  };

  return (
    <div className={`app-shell${collapsed ? " sidebar-collapsed" : ""}`}>
      <Navbar collapsed={collapsed} productCount={products.length} messageCount={messages.length} onToggle={() => setCollapsed((value) => !value)} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home products={products} movements={movements} />} />
          <Route
            path="/products"
            element={
              <Products
                products={products}
                categories={categories}
                suppliers={suppliers}
                onSave={saveProduct}
                onDelete={deleteProduct}
                onStockChange={changeStock}
                notify={notify}
              />
            }
          />
          <Route path="/categories" element={
            <Categories
              categories={categories}
              products={products}
              onAdd={addCategory}
              onRename={renameCategory}
              onDelete={deleteCategory}
              notify={notify}
            />
          } />
          <Route path="/movements" element={<StockMovements movements={movements} />} />
          <Route path="/suppliers" element={
            <Suppliers
              suppliers={suppliers}
              products={products}
              movements={movements}
              onSave={saveSupplier}
              onDelete={deleteSupplier}
              onReceive={receiveStock}
            />
          } />
          <Route path="/about" element={<About products={products} suppliers={suppliers} movements={movements} />} />
          <Route path="/contact" element={<Contact messages={messages} onSend={sendMessage} onDelete={deleteMessage} onClear={clearMessages} />} />
          <Route path="*" element={<Home products={products} movements={movements} />} />
        </Routes>
        <footer className="footer">StockRoom · Inventory operations, made clearer</footer>
      </main>
      {toast && (
        <div className={`toast toast-${toast.kind}`} role="status" key={toast.id}>
          <span className="toast-indicator" />
          {toast.message}
          <button className="toast-close" aria-label="Dismiss notification" onClick={() => setToast(null)}>×</button>
        </div>
      )}
    </div>
  );
}
