import { useState } from "react";
import { NavLink } from "react-router-dom";
import Icon from "./Icon.jsx";
import { ADMIN } from "../data/initialProducts.js";

const initials = (name) => name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

const links = [
  { to: "/", label: "Dashboard", icon: "grid" },
  { to: "/products", label: "Products", icon: "box" },
  { to: "/categories", label: "Categories", icon: "layers" },
  { to: "/movements", label: "Stock movements", icon: "arrows" },
  { to: "/suppliers", label: "Suppliers", icon: "truck" },
];
const supportLinks = [
  { to: "/about", label: "About", icon: "info" },
  { to: "/contact", label: "Contact", icon: "mail" },
];

export default function Navbar({ collapsed, onToggle, productCount, messageCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const renderLinks = (items) => items.map((link) => (
    <NavLink
      key={link.to}
      to={link.to}
      end={link.to === "/"}
      onClick={() => setMobileOpen(false)}
      title={collapsed ? link.label : undefined}
      className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
    >
      <Icon name={link.icon} />
      <span>{link.label}</span>
      {link.to === "/products" && <span className="nav-count">{String(productCount).padStart(2, "0")}</span>}
      {link.to === "/contact" && messageCount > 0 && <span className="nav-count">{String(messageCount).padStart(2, "0")}</span>}
    </NavLink>
  ));

  return (
    <>
      <button className="mobile-menu" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Icon name="menu" /></button>
      <aside className={`sidebar${collapsed ? " sidebar-slim" : ""}${mobileOpen ? " sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <NavLink to="/" className="brand-link" aria-label="StockRoom dashboard">
            <span className="brand-mark"><Icon name="package" size={22} /></span>
            <span className="brand-name">stockroom<span>.</span></span>
          </NavLink>
          <button className="collapse-toggle" onClick={onToggle} aria-label="Collapse sidebar"><Icon name="chevron" size={17} /></button>
        </div>
        <div className="workspace-card">
          <span className="workspace-avatar">{ADMIN.workspace[0]}</span>
          <span className="workspace-copy"><strong>{ADMIN.workspace}</strong><small>Workspace</small></span>
          <span className="workspace-dot" />
        </div>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="sidebar-nav" aria-label="Main navigation">{renderLinks(links)}</nav>
        <p className="nav-caption nav-caption-bottom">SUPPORT</p>
        <nav className="sidebar-nav" aria-label="Support navigation">{renderLinks(supportLinks)}</nav>
        <div className="sidebar-bottom">
          <NavLink to="/about" className="user-avatar" aria-label="View admin profile" onClick={() => setMobileOpen(false)}>{initials(ADMIN.name)}</NavLink>
          <div className="user-copy"><strong>{ADMIN.name}</strong><small>{ADMIN.role}</small></div>
          <button className="user-menu" aria-label="Account options">···</button>
        </div>
      </aside>
      <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />
    </>
  );
}
