import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import { ADMIN, LOW_STOCK_LIMIT } from "../data/initialProducts.js";

const currency = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;
const dateLabel = (date) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(date));

function StatCard({ label, value, note, icon, tone = "" }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon name={icon} size={20} /></div>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
      <p className="stat-note">{note}</p>
    </article>
  );
}

export default function Home({ products, movements }) {
  const today = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" })
    .format(new Date()).toUpperCase();
  const totalStock = products.reduce((sum, product) => sum + product.quantity, 0);
  const lowStock = products.filter((product) => product.quantity > 0 && product.quantity <= LOW_STOCK_LIMIT);
  const outOfStock = products.filter((product) => product.quantity === 0);
  const totalValue = products.reduce((sum, product) => sum + product.price * product.quantity, 0);
  const categoryTotals = products.reduce((totals, product) => {
    totals[product.category] = (totals[product.category] || 0) + product.quantity;
    return totals;
  }, {});
  const categoryEntries = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const largestCategory = categoryEntries[0]?.[1] || 1;
  const recentMovements = movements.slice(0, 5);

  return (
    <section>
      <div className="page-head dashboard-head">
        <div><span className="eyebrow">{today} · INVENTORY OVERVIEW</span><h1>Welcome back, {ADMIN.name.split(" ")[0]}</h1><p className="muted">Here’s what’s happening across your inventory today.</p></div>
      </div>
      <div className="stats-grid">
        <StatCard label="Total products" value={products.length} note="Across all categories" icon="box" />
        <StatCard label="Available stock" value={totalStock.toLocaleString("en-IN")} note="Units ready to ship" icon="package" tone="stat-icon-green" />
        <StatCard label="Low stock items" value={lowStock.length} note={`1–${LOW_STOCK_LIMIT} units remaining`} icon="activity" tone="stat-icon-amber" />
        <StatCard label="Out of stock" value={outOfStock.length} note="Items need restocking" icon="layers" tone="stat-icon-red" />
      </div>

      <div className="dashboard-grid">
        <section className="panel movements-panel">
          <div className="panel-heading"><div><h2>Recent stock movements</h2><p className="muted">A live log of inventory changes</p></div><Link to="/movements" className="text-link">View all <Icon name="chevron" size={15} /></Link></div>
          {recentMovements.length === 0 ? <div className="compact-empty"><Icon name="arrows" size={22} /><span>No stock activity yet.</span></div> : (
            <div className="recent-list">
              {recentMovements.map((movement) => <div className="recent-row" key={movement.id}>
                <span className={`movement-symbol ${movement.type === "in" ? "symbol-in" : "symbol-out"}`}><Icon name={movement.type === "in" ? "plus" : "minus"} size={16} /></span>
                <span className="recent-product"><strong>{movement.product}</strong><small>{movement.reason}</small></span>
                <span className={`movement-quantity ${movement.type === "in" ? "quantity-in" : "quantity-out"}`}>{movement.type === "in" ? "+" : "−"}{movement.quantity}</span>
                <span className="recent-date">{dateLabel(movement.date)}</span>
              </div>)}
            </div>
          )}
        </section>

        <section className="panel category-panel">
          <div className="panel-heading"><div><h2>Stock by category</h2><p className="muted">Available units in each group</p></div><Link to="/categories" className="panel-icon-link" aria-label="Manage categories"><Icon name="layers" size={18} /></Link></div>
          {categoryEntries.length === 0 ? <div className="compact-empty">No categorized stock yet.</div> : <div className="category-bars">
            {categoryEntries.map(([category, quantity], index) => <div className="category-bar-item" key={category}>
              <div className="bar-label"><span><i className={`bar-dot bar-dot-${index % 4}`} />{category}</span><strong>{quantity}</strong></div>
              <div className="bar-track"><span className={`bar-fill bar-fill-${index % 4}`} style={{ width: `${Math.max((quantity / largestCategory) * 100, 4)}%` }} /></div>
            </div>)}
          </div>}
          <div className="inventory-value"><span><span className="value-icon"><Icon name="bars" size={17} /></span>Inventory value</span><strong>{currency(totalValue)}</strong></div>
        </section>

        <section className="panel low-stock-panel">
          <div className="panel-heading"><div><h2>Low-stock alerts</h2><p className="muted">Products that need attention</p></div><span className="alert-count">{lowStock.length + outOfStock.length}</span></div>
          {lowStock.length + outOfStock.length === 0 ? <div className="all-stock-good"><span className="good-check">✓</span><div><strong>Stock levels look good</strong><small>All products are above the low-stock threshold.</small></div></div> : <div className="alert-list">
            {[...outOfStock, ...lowStock].slice(0, 5).map((product) => <div className="alert-row" key={product.id}>
              <span className={`alert-product-icon ${product.quantity === 0 ? "alert-icon-out" : ""}`}><Icon name="box" size={17} /></span>
              <span className="alert-product"><strong>{product.name}</strong><small>{product.category}</small></span>
              <span className={`status-badge status-${product.quantity === 0 ? "out" : "low"}`}>{product.quantity === 0 ? "Out" : `${product.quantity} left`}</span>
            </div>)}
          </div>}
          <Link to="/products" className="alert-footer">Review inventory <Icon name="chevron" size={15} /></Link>
        </section>

        <section className="inventory-summary-card">
          <div className="summary-card-top"><span><Icon name="activity" size={19} /></span><small>INVENTORY HEALTH</small></div>
          <h2>{products.length ? Math.round(((products.length - lowStock.length - outOfStock.length) / products.length) * 100) : 100}%</h2>
          <p>of your products are well stocked</p>
          <div className="health-track"><span style={{ width: `${products.length ? Math.round(((products.length - lowStock.length - outOfStock.length) / products.length) * 100) : 100}%` }} /></div>
          <div className="health-legend"><span><i /> Healthy</span><span><i /> Needs attention</span></div>
          <Link to="/movements" className="summary-link">View inventory activity <Icon name="chevron" size={15} /></Link>
        </section>
      </div>
    </section>
  );
}
