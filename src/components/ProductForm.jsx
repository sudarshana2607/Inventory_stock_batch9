import { useState } from "react";
import Icon from "./Icon.jsx";

export default function ProductForm({ initial, categories, suppliers, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    sku: initial?.sku ?? "",
    category: initial?.category ?? categories[0] ?? "",
    price: initial?.price ?? "",
    quantity: initial?.quantity ?? "",
    image: initial?.image ?? "",
    supplierId: initial?.supplierId ?? "",
  });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const price = Number(form.price);
    const quantity = Number(form.quantity);
    if (!form.name.trim()) return setError("Enter a product name to continue.");
    if (form.price === "" || !Number.isFinite(price) || price < 0)
      return setError("Price must be a valid amount of zero or more.");
    if (form.quantity === "" || !Number.isInteger(quantity) || quantity < 0)
      return setError("Quantity must be a whole number of zero or more.");

    onSave({
      name: form.name.trim(),
      sku: form.sku.trim(),
      category: form.category,
      price,
      quantity,
      image: form.image.trim(),
      supplierId: form.supplierId || "",
    });
  };

  return (
    <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section className="modal product-modal" role="dialog" aria-modal="true" aria-labelledby="product-form-title">
        <div className="modal-heading">
          <div>
            <span className="eyebrow">{initial ? "PRODUCT DETAILS" : "NEW INVENTORY ITEM"}</span>
            <h2 id="product-form-title">{initial ? "Edit product" : "Add a product"}</h2>
            <p className="muted">Keep your catalog accurate and up to date.</p>
          </div>
          <button type="button" className="icon-btn quiet" aria-label="Close form" onClick={onCancel}><Icon name="close" size={18} /></button>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-grid product-form-grid">
            <label className="span-two">
              Product name
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Wireless keyboard" autoFocus />
            </label>
            <label>
              SKU
              <input name="sku" value={form.sku} onChange={handleChange} placeholder="Auto-generated if blank" />
            </label>
            <label>
              Category
              <select name="category" value={form.category} onChange={handleChange} required>
                {categories.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
            <label>
              Unit price (₹)
              <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} placeholder="0.00" />
            </label>
            <label>
              Available quantity
              <input name="quantity" type="number" min="0" step="1" value={form.quantity} onChange={handleChange} placeholder="0" />
            </label>
            <label>
              Supplier
              <select name="supplierId" value={form.supplierId} onChange={handleChange}>
                <option value="">Not assigned</option>
                {suppliers.map((supplier) => <option key={supplier.id} value={supplier.id}>{supplier.name}</option>)}
              </select>
            </label>
            <label>
              Image URL <span className="label-optional">Optional</span>
              <input name="image" type="url" value={form.image} onChange={handleChange} placeholder="https://…" />
            </label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
            <button type="submit" className="btn btn-primary">{initial ? "Save changes" : "Add product"}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
