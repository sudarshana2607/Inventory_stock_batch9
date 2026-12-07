import { useState } from "react";
import Icon from "../components/Icon.jsx";

const formatDate = (date) => new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
}).format(new Date(date));
const initials = (name) => name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

export default function Contact({ messages, onSend, onDelete, onClear }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const handleChange = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const handleSubmit = (event) => {
    event.preventDefault();
    onSend({ name: form.name.trim(), email: form.email.trim(), message: form.message.trim() });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section>
      <div className="page-head"><div><span className="eyebrow">WE’RE HERE TO HELP</span><h1>Let’s talk.</h1><p className="muted">Send a note and see every message in your inbox right on this page.</p></div></div>
      <div className="contact-layout">
        <form className="panel contact-form form" onSubmit={handleSubmit}>
          <div className="panel-heading"><div><h2>Send us a message</h2><p className="muted">It will appear in the inbox below.</p></div></div>
          <div className="form-grid contact-form-grid">
            <label>Your name<input name="name" value={form.name} onChange={handleChange} placeholder="Full name" required /></label>
            <label>Email address<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.com" required /></label>
            <label className="span-two">How can we help?<textarea name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Tell us a little about what you need..." required /></label>
          </div>
          <div className="modal-actions"><span className="muted form-note">Messages are kept for this browser session.</span><button type="submit" className="btn btn-primary"><Icon name="send" size={17} /> Send message</button></div>
        </form>
        <aside className="panel contact-aside">
          <span className="contact-aside-icon"><Icon name="mail" size={22} /></span><span className="eyebrow">CONTACT DETAILS</span><h2>Real people, ready to help.</h2><p className="muted">Reach out to our support team for help with products, suppliers or stock workflows.</p>
          <div className="contact-detail"><span>Email</span><a href="mailto:support@stockroom.example">support@stockroom.example</a></div>
          <div className="contact-detail"><span>Phone</span><a href="tel:+919876543210">+91 98765 43210</a></div>
          <div className="contact-hours"><Icon name="clock" size={16} /><span>Mon–Sat, 9am–6pm IST</span></div>
        </aside>
      </div>

      <section className="panel inbox-panel" aria-labelledby="inbox-title">
        <div className="panel-heading">
          <div><h2 id="inbox-title">Message inbox <span className="count-pill">{messages.length}</span></h2><p className="muted">Newest messages first.</p></div>
          {messages.length > 0 && <button className="btn btn-ghost" onClick={onClear}><Icon name="trash" size={16} /> Clear all</button>}
        </div>
        {messages.length === 0 ? (
          <div className="empty-state"><span className="empty-icon"><Icon name="inbox" size={25} /></span><h3>No messages yet</h3><p className="muted">Messages you send from the form above will show up here.</p></div>
        ) : (
          <ul className="message-list">
            {messages.map((item) => (
              <li className="message-item" key={item.id}>
                <span className="message-avatar">{initials(item.name)}</span>
                <div className="message-main">
                  <div className="message-head"><strong>{item.name}</strong><a href={`mailto:${item.email}`}>{item.email}</a><time>{formatDate(item.date)}</time></div>
                  <p>{item.message}</p>
                </div>
                <button className="icon-btn quiet action-delete" aria-label={`Delete message from ${item.name}`} onClick={() => onDelete(item.id)}><Icon name="trash" size={17} /></button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}
