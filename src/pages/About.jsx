import Icon from "../components/Icon.jsx";
import { ADMIN } from "../data/initialProducts.js";

const principles = [
  { icon: "box", title: "One clear catalog", text: "Keep product details, quantities and categories organized in a single place." },
  { icon: "activity", title: "Stock with context", text: "Every stock adjustment is recorded with its type, date and reason." },
  { icon: "layers", title: "Stay ahead", text: "Spot low inventory early and see where your available stock is held." },
];

export default function About({ products, suppliers, movements }) {
  const initials = ADMIN.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return (
    <section>
      <div className="page-head"><div><span className="eyebrow">ABOUT STOCKROOM</span><h1>Better visibility.<br />Smoother operations.</h1><p className="muted">A thoughtful inventory workspace for teams that keep business moving.</p></div></div>
      <section className="about-hero panel">
        <div className="about-hero-copy"><span className="eyebrow">INVENTORY, MADE PRACTICAL</span><h2>Clarity for every item on your shelves.</h2><p>StockRoom brings your products, suppliers and stock activity into one calm, dependable workspace. Spend less time searching for answers and more time keeping your operation in good shape.</p></div>
        <div className="about-hero-mark"><span className="about-mark-grid"><Icon name="package" size={48} /></span><span className="about-mark-caption">YOUR INVENTORY<br />AT A GLANCE</span></div>
      </section>
      <section className="panel admin-card" aria-labelledby="admin-title">
        <div className="admin-avatar">{initials}</div>
        <div className="admin-info">
          <span className="eyebrow">ADMIN PROFILE</span>
          <h2 id="admin-title">{ADMIN.name}</h2>
          <p className="muted">{ADMIN.role} · {ADMIN.workspace} · Admin since {ADMIN.since}</p>
          <div className="admin-contact">
            <a href={`mailto:${ADMIN.email}`}><Icon name="mail" size={15} /> {ADMIN.email}</a>
            <a href={`tel:${ADMIN.phone.replace(/\s/g, "")}`}><Icon name="phone" size={15} /> {ADMIN.phone}</a>
          </div>
          <div className="admin-chips">{ADMIN.duties.map((duty) => <span key={duty}><Icon name="shield" size={13} /> {duty}</span>)}</div>
        </div>
        <div className="admin-stats">
          <div><strong>{products.length}</strong><small>Products</small></div>
          <div><strong>{suppliers.length}</strong><small>Suppliers</small></div>
          <div><strong>{movements.length}</strong><small>Movements</small></div>
        </div>
      </section>
      <div className="about-principles">{principles.map((item) => <article className="panel principle-card" key={item.title}><span className="principle-icon"><Icon name={item.icon} size={21} /></span><h2>{item.title}</h2><p className="muted">{item.text}</p></article>)}</div>
      <section className="panel about-tech"><div><span className="eyebrow">LIGHTWEIGHT BY DESIGN</span><h2>Simple tools. A focused workflow.</h2></div><p className="muted">Built with React, React Router and Vite. Inventory updates are held in application state for this browser session.</p></section>
    </section>
  );
}
