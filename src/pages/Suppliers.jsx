import { useMemo, useState } from "react";
import Icon from "../components/Icon.jsx";

const emptySupplier = { name: "", contact: "", email: "", phone: "" };
const formatDate = (date) => new Intl.DateTimeFormat("en-IN", {
  day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
}).format(new Date(date));

export default function Suppliers({ suppliers, products, movements, onSave, onDelete, onReceive }) {
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptySupplier);
  const [error, setError] = useState("");
  const [receiving, setReceiving] = useState(null);
  const [receiveForm, setReceiveForm] = useState({ productId: "", quantity: "" });
  const [receiveError, setReceiveError] = useState("");

  const visible = useMemo(() => suppliers.filter((supplier) =>
    `${supplier.name} ${supplier.contact} ${supplier.email}`.toLowerCase().includes(search.trim().toLowerCase())
  ), [suppliers, search]);
  const supplierHistory = useMemo(
    () => movements.filter((movement) => movement.supplierId),
    [movements]
  );

  const openAdd = () => { setEditing(null); setForm(emptySupplier); setError(""); setFormOpen(true); };
  const openEdit = (supplier) => { setEditing(supplier); setForm({ name: supplier.name, contact: supplier.contact, email: supplier.email, phone: supplier.phone }); setError(""); setFormOpen(true); };
  const closeForm = () => { setFormOpen(false); setEditing(null); };
  const save = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return setError("Enter a supplier name.");
    if (!form.email.trim()) return setError("Enter a contact email.");
    onSave({ ...form, name: form.name.trim(), contact: form.contact.trim(), email: form.email.trim(), phone: form.phone.trim() }, editing);
    closeForm();
  };
  const openReceive = (supplier) => {
    const first = products.find((product) => String(product.supplierId) === String(supplier.id));
    setReceiving(supplier);
    setReceiveForm({ productId: first ? String(first.id) : "", quantity: "" });
    setReceiveError("");
  };
  const submitReceive = (event) => {
    event.preventDefault();
    const quantity = Number(receiveForm.quantity);
    if (!receiveForm.productId) return setReceiveError("Choose a product to restock.");
    if (!Number.isInteger(quantity) || quantity < 1) return setReceiveError("Enter a whole number of 1 or more.");
    if (onReceive(receiving, receiveForm.productId, quantity)) setReceiving(null);
  };
  const confirmDelete = () => {
    const assigned = products.some((product) => String(product.supplierId) === String(deleting.id));
    if (assigned) {
      setError("This supplier is assigned to products. Update those products before removing the supplier.");
      return;
    }
    onDelete(deleting.id);
    setDeleting(null);
    setError("");
  };

  return (
    <section>
      <div className="page-head"><div><span className="eyebrow">PARTNER DIRECTORY</span><h1>Suppliers</h1><p className="muted">Manage vendors and add the stock they deliver. Use “Receive stock” on any supplier.</p></div><button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={18} /> Add supplier</button></div>
      <div className="category-overview">
        <div><span className="overview-icon"><Icon name="truck" /></span><span><strong>{suppliers.length}</strong><small>Active suppliers</small></span></div>
        <p>Keep supplier contact details close to your product catalog.</p>
      </div>
      <section className="panel product-table-panel">
        <div className="table-toolbar">
          <div><h2>Supplier directory <span className="count-pill">{suppliers.length}</span></h2><p className="muted">Your inventory partners</p></div>
          <label className="search-control"><Icon name="search" size={17} /><input aria-label="Search suppliers" placeholder="Search suppliers..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>
        </div>
        {visible.length === 0 ? <div className="empty-state"><span className="empty-icon"><Icon name="truck" size={25} /></span><h3>{suppliers.length ? "No suppliers found" : "No suppliers added"}</h3><p className="muted">{suppliers.length ? "Try a different search." : "Add a supplier to keep vendor details in one place."}</p>{!suppliers.length && <button className="btn btn-primary" onClick={openAdd}>Add supplier</button>}</div> : (
          <div className="table-wrap">
            <table className="supplier-table">
              <thead><tr><th>SUPPLIER</th><th>CONTACT PERSON</th><th>EMAIL</th><th>PHONE</th><th>PRODUCTS</th><th>ACTIONS</th></tr></thead>
              <tbody>{visible.map((supplier) => {
                const assignedCount = products.filter((product) => String(product.supplierId) === String(supplier.id)).length;
                return <tr key={supplier.id}>
                  <td data-label="Supplier"><div className="supplier-name"><span>{supplier.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</span><strong>{supplier.name}</strong></div></td>
                  <td data-label="Contact">{supplier.contact || "—"}</td>
                  <td data-label="Email"><a className="table-email" href={`mailto:${supplier.email}`}>{supplier.email}</a></td>
                  <td data-label="Phone">{supplier.phone || "—"}</td>
                  <td data-label="Products"><span className="count-pill">{assignedCount}</span></td>
                  <td data-label="Actions"><div className="row-actions">
                    <button className="btn receive-btn" onClick={() => openReceive(supplier)}><Icon name="receive" size={16} /> Receive stock</button>
                    <button className="icon-btn quiet" aria-label={`Edit ${supplier.name}`} onClick={() => openEdit(supplier)}><Icon name="edit" size={17} /></button>
                    <button className="icon-btn quiet action-delete" aria-label={`Delete ${supplier.name}`} onClick={() => { setDeleting(supplier); setError(""); }}><Icon name="trash" size={17} /></button>
                  </div></td>
                </tr>;
              })}</tbody>
            </table>
          </div>
        )}
      </section>
      <section className="panel product-table-panel supplier-history-panel">
        <div className="table-toolbar">
          <div><h2>Supplier stock history <span className="count-pill">{supplierHistory.length}</span></h2><p className="muted">Stock receipts and opening balances associated with suppliers</p></div>
        </div>
        {supplierHistory.length === 0 ? (
          <div className="empty-state"><span className="empty-icon"><Icon name="receive" size={25} /></span><h3>No supplier stock history yet</h3><p className="muted">Use “Receive stock” to record deliveries from a supplier.</p></div>
        ) : (
          <div className="table-wrap">
            <table className="movement-table supplier-history-table">
              <thead><tr><th>SUPPLIER</th><th>PRODUCT</th><th>QUANTITY</th><th>DATE &amp; TIME</th><th>REASON</th></tr></thead>
              <tbody>{supplierHistory.map((movement) => (
                <tr key={movement.id}>
                  <td data-label="Supplier">{movement.supplier || suppliers.find((supplier) => String(supplier.id) === String(movement.supplierId))?.name || "—"}</td>
                  <td data-label="Product"><strong>{movement.product}</strong></td>
                  <td data-label="Quantity"><strong className="quantity-in">+{movement.quantity} units</strong></td>
                  <td data-label="Date"><span className="movement-date"><Icon name="clock" size={15} />{formatDate(movement.date)}</span></td>
                  <td data-label="Reason" className="reason-cell">{movement.reason}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
        {supplierHistory.length > 0 && <div className="table-footer"><span>Showing <strong>{supplierHistory.length}</strong> supplier stock records</span><span>Saved in this browser</span></div>}
      </section>

      {formOpen && <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && closeForm()}>
        <section className="modal small-modal" role="dialog" aria-modal="true" aria-labelledby="supplier-form-title">
          <div className="modal-heading"><div><span className="eyebrow">PARTNER DIRECTORY</span><h2 id="supplier-form-title">{editing ? "Edit supplier" : "Add supplier"}</h2><p className="muted">Contact information for your vendor.</p></div><button className="icon-btn quiet" aria-label="Close dialog" onClick={closeForm}><Icon name="close" size={18} /></button></div>
          <form className="form" onSubmit={save}>
            <label>Supplier name<input autoFocus value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Company or business name" /></label>
            <label>Contact person<input value={form.contact} onChange={(event) => setForm({ ...form, contact: event.target.value })} placeholder="Full name" /></label>
            <label>Email address<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="name@company.com" /></label>
            <label>Phone number<input type="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="+91 00000 00000" /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="modal-actions"><button type="button" className="btn btn-ghost" onClick={closeForm}>Cancel</button><button type="submit" className="btn btn-primary">{editing ? "Save changes" : "Add supplier"}</button></div>
          </form>
        </section>
      </div>}
      {receiving && (() => {
        const own = products.filter((product) => String(product.supplierId) === String(receiving.id));
        const others = products.filter((product) => String(product.supplierId) !== String(receiving.id));
        const label = (product) => `${product.name} (${product.quantity} in stock)`;
        return <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && setReceiving(null)}>
          <section className="modal small-modal" role="dialog" aria-modal="true" aria-labelledby="receive-title">
            <div className="modal-heading"><div><span className="eyebrow">STOCK DELIVERY</span><h2 id="receive-title">Receive stock</h2><p className="muted">Delivery from {receiving.name}. Stock is added right away.</p></div><button className="icon-btn quiet" aria-label="Close dialog" onClick={() => setReceiving(null)}><Icon name="close" size={18} /></button></div>
            <form className="form" onSubmit={submitReceive}>
              <label>Product
                <select value={receiveForm.productId} onChange={(event) => setReceiveForm({ ...receiveForm, productId: event.target.value })}>
                  <option value="">Select a product</option>
                  {own.length > 0 && <optgroup label="Supplied by this vendor">{own.map((product) => <option key={product.id} value={product.id}>{label(product)}</option>)}</optgroup>}
                  {others.length > 0 && <optgroup label="Other products">{others.map((product) => <option key={product.id} value={product.id}>{label(product)}</option>)}</optgroup>}
                </select>
              </label>
              <label>Quantity received<input type="number" min="1" step="1" autoFocus value={receiveForm.quantity} onChange={(event) => setReceiveForm({ ...receiveForm, quantity: event.target.value })} placeholder="e.g. 25" /></label>
              {receiveError && <p className="form-error" role="alert">{receiveError}</p>}
              <div className="modal-actions"><button type="button" className="btn btn-ghost" onClick={() => setReceiving(null)}>Cancel</button><button type="submit" className="btn btn-primary"><Icon name="receive" size={17} /> Add to stock</button></div>
            </form>
          </section>
        </div>;
      })()}
      {deleting && <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && setDeleting(null)}>
        <section className="modal confirm-modal" role="dialog" aria-modal="true" aria-labelledby="supplier-delete-title"><span className="confirm-icon confirm-icon-danger"><Icon name="trash" /></span><h2 id="supplier-delete-title">Remove this supplier?</h2><p className="muted"><strong>{deleting.name}</strong> will be removed from your supplier directory.</p>{error && <p className="form-error" role="alert">{error}</p>}<div className="modal-actions"><button className="btn btn-ghost" onClick={() => setDeleting(null)}>Cancel</button><button className="btn btn-danger-solid" onClick={confirmDelete}>Remove supplier</button></div></section>
      </div>}
    </section>
  );
}
