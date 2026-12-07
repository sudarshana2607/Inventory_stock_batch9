import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import ProductForm from "../components/ProductForm.jsx";
import { LOW_STOCK_LIMIT } from "../data/initialProducts.js";

const currency = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;
const stockLabel = (quantity) => quantity === 0 ? "Out of stock" : quantity <= LOW_STOCK_LIMIT ? "Low stock" : "In stock";

function ProductImage({ product }) {
  const initials = product.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return (
    <span className="product-image">
      {product.image && <img src={product.image} alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} />}
      <span>{initials}</span>
    </span>
  );
}

function ProductDetails({ product, suppliers, onClose }) {
  const supplier = suppliers.find((item) => String(item.id) === String(product.supplierId));
  return (
    <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal details-modal" role="dialog" aria-modal="true" aria-labelledby="product-details-title">
        <div className="modal-heading">
          <div className="detail-product-heading"><ProductImage product={product} /><div><span className="eyebrow">{product.sku}</span><h2 id="product-details-title">{product.name}</h2></div></div>
          <button className="icon-btn quiet" aria-label="Close details" onClick={onClose}><Icon name="close" size={18} /></button>
        </div>
        <dl className="details">
          <dt>Category</dt><dd>{product.category}</dd>
          <dt>Unit price</dt><dd>{currency(product.price)}</dd>
          <dt>Available stock</dt><dd>{product.quantity} units</dd>
          <dt>Stock status</dt><dd><span className={`status-badge status-${product.quantity === 0 ? "out" : product.quantity <= LOW_STOCK_LIMIT ? "low" : "in"}`}>{stockLabel(product.quantity)}</span></dd>
          <dt>Inventory value</dt><dd>{currency(product.price * product.quantity)}</dd>
          <dt>Supplier</dt><dd>{supplier?.name || "Not assigned"}</dd>
        </dl>
        <div className="modal-actions"><button className="btn btn-primary" onClick={onClose}>Done</button></div>
      </section>
    </div>
  );
}

export default function Products({ products, categories, suppliers, onSave, onDelete, onStockChange }) {
  const [searchParams] = useSearchParams();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState(() => {
    const category = searchParams.get("category");
    return categories.includes(category) ? category : "all";
  });
  const [stockFilter, setStockFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    const category = searchParams.get("category");
    setCategoryFilter(categories.includes(category) ? category : "all");
  }, [searchParams, categories]);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products
      .filter((product) => (
        (!query || `${product.name} ${product.sku} ${product.category}`.toLowerCase().includes(query)) &&
        (categoryFilter === "all" || product.category === categoryFilter) &&
        (stockFilter === "all" ||
          (stockFilter === "in" && product.quantity > LOW_STOCK_LIMIT) ||
          (stockFilter === "low" && product.quantity > 0 && product.quantity <= LOW_STOCK_LIMIT) ||
          (stockFilter === "out" && product.quantity === 0))
      ))
      .sort((a, b) => {
        if (sortBy === "quantity") return a.quantity - b.quantity;
        if (sortBy === "price") return a.price - b.price;
        return a.name.localeCompare(b.name);
      });
  }, [products, search, categoryFilter, stockFilter, sortBy]);

  const openAdd = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (product) => { setEditing(product); setFormOpen(true); };
  const closeForm = () => { setFormOpen(false); setEditing(null); };
  const submitProduct = (data) => {
    onSave(data, editing);
    closeForm();
  };
  const confirmDelete = () => {
    onDelete(deleting.id);
    setDeleting(null);
    if (viewing?.id === deleting.id) setViewing(null);
  };

  return (
    <section>
      <div className="page-head">
        <div><span className="eyebrow">INVENTORY</span><h1>Products</h1><p className="muted">Manage your catalog, stock levels and product details.</p></div>
        <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={18} /> Add product</button>
      </div>
      <div className="product-summary">
        <div><span className="summary-icon"><Icon name="box" /></span><span><strong>{products.length}</strong><small>Active products</small></span></div>
        <span className="summary-divider" />
        <div><span className="summary-icon summary-icon-green"><Icon name="layers" /></span><span><strong>{categories.length}</strong><small>Categories</small></span></div>
        <span className="summary-note">Inventory updates are reflected across your dashboard.</span>
      </div>
      <section className="panel product-table-panel">
        <div className="table-toolbar">
          <div><h2>All products <span className="count-pill">{products.length}</span></h2><p className="muted">Your complete inventory catalog</p></div>
          <div className="table-filters">
            <label className="search-control"><Icon name="search" size={17} /><input aria-label="Search products" placeholder="Search products..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            <select aria-label="Filter by category" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
              <option value="all">All categories</option>{categories.map((category) => <option key={category}>{category}</option>)}
            </select>
            <select aria-label="Filter by stock status" value={stockFilter} onChange={(event) => setStockFilter(event.target.value)}>
              <option value="all">All stock</option><option value="in">In stock</option><option value="low">Low stock</option><option value="out">Out of stock</option>
            </select>
            <select aria-label="Sort products" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="name">Sort: Name</option><option value="quantity">Sort: Quantity</option><option value="price">Sort: Price</option>
            </select>
          </div>
        </div>
        {visibleProducts.length === 0 ? (
          <div className="empty-state"><span className="empty-icon"><Icon name="box" size={25} /></span><h3>{products.length ? "No products found" : "Your catalog is ready"}</h3><p className="muted">{products.length ? "Try changing the search or filters." : "Add a product to start managing your inventory."}</p>{!products.length && <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={17} /> Add first product</button>}</div>
        ) : (
          <div className="table-wrap">
            <table className="product-table">
              <thead><tr><th>PRODUCT</th><th>SKU</th><th>CATEGORY</th><th>PRICE</th><th>AVAILABLE</th><th>STATUS</th><th className="actions-heading">ACTIONS</th></tr></thead>
              <tbody>
                {visibleProducts.map((product) => {
                  const status = product.quantity === 0 ? "out" : product.quantity <= LOW_STOCK_LIMIT ? "low" : "in";
                  return (
                    <tr key={product.id}>
                      <td data-label="Product"><div className="product-cell"><ProductImage product={product} /><span><strong>{product.name}</strong><small>{product.category}</small></span></div></td>
                      <td data-label="SKU" className="sku-cell">{product.sku || "—"}</td>
                      <td data-label="Category"><span className="category-chip">{product.category}</span></td>
                      <td data-label="Price" className="price-cell">{currency(product.price)}</td>
                      <td data-label="Available"><div className="quantity-control">
                        <button className="icon-btn quiet" aria-label={`Decrease ${product.name} stock`} disabled={product.quantity === 0} onClick={() => onStockChange(product.id, -1)}><Icon name="minus" size={15} /></button>
                        <strong>{product.quantity}</strong>
                        <button className="icon-btn quiet" aria-label={`Increase ${product.name} stock`} onClick={() => onStockChange(product.id, 1)}><Icon name="plus" size={15} /></button>
                      </div></td>
                      <td data-label="Status"><span className={`status-badge status-${status}`}><span />{stockLabel(product.quantity)}</span></td>
                      <td data-label="Actions"><div className="row-actions">
                        <button className="icon-btn quiet" title="View product" aria-label={`View ${product.name}`} onClick={() => setViewing(product)}><Icon name="eye" size={17} /></button>
                        <button className="icon-btn quiet" title="Edit product" aria-label={`Edit ${product.name}`} onClick={() => openEdit(product)}><Icon name="edit" size={17} /></button>
                        <button className="icon-btn quiet action-delete" title="Delete product" aria-label={`Delete ${product.name}`} onClick={() => setDeleting(product)}><Icon name="trash" size={17} /></button>
                      </div></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {visibleProducts.length > 0 && <div className="table-footer"><span>Showing <strong>{visibleProducts.length}</strong> of <strong>{products.length}</strong> products</span><span>Low stock threshold: {LOW_STOCK_LIMIT} units</span></div>}
      </section>

      {formOpen && <ProductForm key={editing?.id || "new"} initial={editing} categories={categories} suppliers={suppliers} onSave={submitProduct} onCancel={closeForm} />}
      {viewing && <ProductDetails product={products.find((item) => item.id === viewing.id) || viewing} suppliers={suppliers} onClose={() => setViewing(null)} />}
      {deleting && <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && setDeleting(null)}>
        <section className="modal confirm-modal" role="dialog" aria-modal="true" aria-labelledby="delete-product-heading">
          <span className="confirm-icon confirm-icon-danger"><Icon name="trash" size={21} /></span>
          <h2 id="delete-product-heading">Delete this product?</h2>
          <p className="muted"><strong>{deleting.name}</strong> will be removed from your inventory. This action cannot be undone.</p>
          <div className="modal-actions"><button className="btn btn-ghost" onClick={() => setDeleting(null)}>Keep product</button><button className="btn btn-danger-solid" onClick={confirmDelete}>Delete product</button></div>
        </section>
      </div>}
    </section>
  );
}
