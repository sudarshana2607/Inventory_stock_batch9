import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";

export default function Categories({ categories, products, onAdd, onRename, onDelete, notify }) {
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(null);

  const startAdd = () => { setEditing("new"); setName(""); setError(""); };
  const startEdit = (category) => { setEditing(category); setName(category); setError(""); };
  const closeForm = () => setEditing(null);
  const save = (event) => {
    event.preventDefault();
    const value = name.trim();
    if (!value) return setError("Enter a category name.");
    if (categories.some((category) => category.toLowerCase() === value.toLowerCase() && category !== editing))
      return setError("A category with this name already exists.");
    if (editing === "new") onAdd(value);
    else if (value !== editing) onRename(editing, value);
    else notify("No changes to save.", "error");
    closeForm();
  };
  const confirmDelete = () => {
    if (products.some((product) => product.category === deleting)) {
      notify("Move the products in this category before deleting it.", "error");
      setDeleting(null);
      return;
    }
    onDelete(deleting);
    setDeleting(null);
  };

  return (
    <section>
      <div className="page-head"><div><span className="eyebrow">CATALOG ORGANIZATION</span><h1>Categories</h1><p className="muted">Group products into clear, easy-to-manage collections.</p></div><button className="btn btn-primary" onClick={startAdd}><Icon name="plus" size={18} /> Add category</button></div>
      <div className="category-overview">
        <div><span className="overview-icon"><Icon name="layers" /></span><span><strong>{categories.length}</strong><small>Product categories</small></span></div>
        <div><span className="overview-icon overview-icon-green"><Icon name="box" /></span><span><strong>{products.length}</strong><small>Catalog products</small></span></div>
        <p>Categories help keep your inventory organized and make product filtering faster.</p>
      </div>
      {categories.length === 0 ? <div className="panel empty-state"><span className="empty-icon"><Icon name="layers" size={25} /></span><h3>No categories yet</h3><p className="muted">Create a category to organize your products.</p><button className="btn btn-primary" onClick={startAdd}>Add category</button></div> : (
        <div className="category-grid">
          {categories.map((category, index) => {
            const count = products.filter((product) => product.category === category).length;
            const stock = products.filter((product) => product.category === category).reduce((sum, product) => sum + product.quantity, 0);
            return <article className="panel category-card" key={category}>
              <div className={`category-card-icon category-color-${index % 5}`}><Icon name="layers" size={21} /></div>
              <div className="category-card-actions">
                <button className="icon-btn quiet" aria-label={`Edit ${category}`} onClick={() => startEdit(category)}><Icon name="edit" size={17} /></button>
                <button className="icon-btn quiet action-delete" aria-label={`Delete ${category}`} disabled={count > 0} title={count ? "Move or delete its products first" : "Delete category"} onClick={() => setDeleting(category)}><Icon name="trash" size={17} /></button>
              </div>
              <h2>{category}</h2><p className="muted">{count} {count === 1 ? "product" : "products"} in this category</p>
              <div className="category-card-footer"><span>{stock.toLocaleString("en-IN")} units in stock</span><Link to={`/products?category=${encodeURIComponent(category)}`} aria-label={`View ${category} products`}><Icon name="chevron" size={18} /></Link></div>
            </article>;
          })}
        </div>
      )}
      {editing && <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && closeForm()}>
        <section className="modal small-modal" role="dialog" aria-modal="true" aria-labelledby="category-title">
          <div className="modal-heading"><div><span className="eyebrow">PRODUCT ORGANIZATION</span><h2 id="category-title">{editing === "new" ? "Add category" : "Edit category"}</h2></div><button className="icon-btn quiet" aria-label="Close dialog" onClick={closeForm}><Icon name="close" size={18} /></button></div>
          <form className="form" onSubmit={save}><label>Category name<input autoFocus value={name} onChange={(event) => { setName(event.target.value); setError(""); }} placeholder="e.g. Packaging" /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="modal-actions"><button type="button" className="btn btn-ghost" onClick={closeForm}>Cancel</button><button type="submit" className="btn btn-primary">{editing === "new" ? "Create category" : "Save changes"}</button></div>
          </form>
        </section>
      </div>}
      {deleting && <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && setDeleting(null)}>
        <section className="modal confirm-modal" role="dialog" aria-modal="true" aria-labelledby="category-delete-title"><span className="confirm-icon confirm-icon-danger"><Icon name="trash" /></span><h2 id="category-delete-title">Delete {deleting}?</h2><p className="muted">This category will be removed from your inventory.</p><div className="modal-actions"><button className="btn btn-ghost" onClick={() => setDeleting(null)}>Cancel</button><button className="btn btn-danger-solid" onClick={confirmDelete}>Delete category</button></div></section>
      </div>}
    </section>
  );
}
