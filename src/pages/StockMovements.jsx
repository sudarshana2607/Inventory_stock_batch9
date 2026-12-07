import { useMemo, useState } from "react";
import Icon from "../components/Icon.jsx";

const formatDate = (date) => new Intl.DateTimeFormat("en-IN", {
  day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
}).format(new Date(date));

export default function StockMovements({ movements }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const filtered = useMemo(() => movements.filter((movement) => {
    const query = search.trim().toLowerCase();
    return (!query || `${movement.product} ${movement.reason} ${movement.supplier || ""}`.toLowerCase().includes(query)) &&
      (type === "all" || movement.type === type);
  }), [movements, search, type]);
  const totalIn = movements.filter((movement) => movement.type === "in").reduce((sum, movement) => sum + movement.quantity, 0);
  const totalOut = movements.filter((movement) => movement.type === "out").reduce((sum, movement) => sum + movement.quantity, 0);

  return (
    <section>
      <div className="page-head"><div><span className="eyebrow">INVENTORY AUDIT</span><h1>Stock movements</h1><p className="muted">A clear history of every stock adjustment in your inventory.</p></div></div>
      <div className="movement-summary">
        <div><span className="movement-summary-icon movement-summary-in"><Icon name="plus" /></span><span><small>Units received</small><strong>{totalIn.toLocaleString("en-IN")}</strong></span></div>
        <div><span className="movement-summary-icon movement-summary-out"><Icon name="minus" /></span><span><small>Units dispatched</small><strong>{totalOut.toLocaleString("en-IN")}</strong></span></div>
        <div><span className="movement-summary-icon"><Icon name="activity" /></span><span><small>Total transactions</small><strong>{movements.length.toLocaleString("en-IN")}</strong></span></div>
      </div>
      <section className="panel product-table-panel">
        <div className="table-toolbar">
          <div><h2>Movement history <span className="count-pill">{filtered.length}</span></h2><p className="muted">All additions and deductions are recorded here.</p></div>
          <div className="table-filters">
            <label className="search-control"><Icon name="search" size={17} /><input aria-label="Search movement history" placeholder="Search product, supplier or reason..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            <select aria-label="Filter movement type" value={type} onChange={(event) => setType(event.target.value)}><option value="all">All movements</option><option value="in">Stock in</option><option value="out">Stock out</option></select>
          </div>
        </div>
        {filtered.length === 0 ? <div className="empty-state"><span className="empty-icon"><Icon name="arrows" size={25} /></span><h3>{movements.length ? "No movements found" : "No stock movements yet"}</h3><p className="muted">{movements.length ? "Try a different search or movement type." : "Stock changes will appear here as your team updates inventory."}</p></div> : (
          <div className="table-wrap">
            <table className="movement-table">
              <thead><tr><th>PRODUCT</th><th>SUPPLIER</th><th>MOVEMENT TYPE</th><th>QUANTITY</th><th>DATE &amp; TIME</th><th>REASON</th></tr></thead>
              <tbody>{filtered.map((movement) => <tr key={movement.id}>
                <td data-label="Product"><div className="movement-product"><span className={`movement-symbol ${movement.type === "in" ? "symbol-in" : "symbol-out"}`}><Icon name="box" size={16} /></span><strong>{movement.product}</strong></div></td>
                <td data-label="Supplier">{movement.supplier || "—"}</td>
                <td data-label="Movement type"><span className={`movement-type ${movement.type === "in" ? "type-in" : "type-out"}`}><i />{movement.type === "in" ? "Stock in" : "Stock out"}</span></td>
                <td data-label="Quantity"><strong className={movement.type === "in" ? "quantity-in" : "quantity-out"}>{movement.type === "in" ? "+" : "−"}{movement.quantity} units</strong></td>
                <td data-label="Date"><span className="movement-date"><Icon name="clock" size={15} />{formatDate(movement.date)}</span></td>
                <td data-label="Reason" className="reason-cell">{movement.reason}</td>
              </tr>)}</tbody>
            </table>
          </div>
        )}
        {filtered.length > 0 && <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> transactions</span><span>Changes are recorded automatically</span></div>}
      </section>
    </section>
  );
}
