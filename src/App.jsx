import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// CONFIGURATION & DATA
// ============================================================
const CONFIG = {
  company: "SmartSite Labs",
  tagline: "Modern AI-Powered Websites for Growing Businesses",
  email: "hello@smartsitelabs.com",
  whatsapp: "+91 98765 43210",
  location: "Chennai, Tamil Nadu, India",
  adminEmail: "admin@smartsitelabs.com",
  adminPassword: "admin123",
};

const SERVICES = [
  { icon: "🌐", title: "Business Websites", desc: "Professional, high-converting websites that establish your brand authority and drive real business results.", color: "#6366f1" },
  { icon: "🛒", title: "Ecommerce Websites", desc: "Powerful online stores with seamless checkout, inventory management, and conversion-optimized design.", color: "#8b5cf6" },
  { icon: "📅", title: "Booking Systems", desc: "Smart appointment booking platforms with automated reminders, calendars, and client management.", color: "#06b6d4" },
  { icon: "🎨", title: "Portfolio Websites", desc: "Stunning portfolios that showcase your work beautifully and leave lasting impressions on clients.", color: "#10b981" },
  { icon: "📊", title: "Admin Dashboards", desc: "Intuitive control panels with real-time analytics, data visualization, and business insights.", color: "#f59e0b" },
  { icon: "🔄", title: "Website Redesign", desc: "Transform outdated websites into modern, high-performance digital experiences that convert.", color: "#ef4444" },
  { icon: "🛡️", title: "Website Maintenance", desc: "Ongoing support, security updates, performance optimization, and peace of mind for your business.", color: "#ec4899" },
  { icon: "🔍", title: "SEO Optimization", desc: "Data-driven SEO strategies that boost rankings, drive organic traffic, and grow your revenue.", color: "#14b8a6" },
];

const WHY_US = [
  { icon: "⚡", title: "Fast Delivery", desc: "Projects delivered on time, every time. We respect your deadlines and business goals." },
  { icon: "🤖", title: "AI-Powered Dev", desc: "Leveraging cutting-edge AI tools to build smarter, faster, and more efficient solutions." },
  { icon: "📱", title: "Mobile Responsive", desc: "Pixel-perfect on every device — phones, tablets, and desktops, guaranteed." },
  { icon: "💰", title: "Affordable Pricing", desc: "Premium quality at competitive rates. Maximum ROI for your investment." },
  { icon: "🔍", title: "SEO Friendly", desc: "Every website built with SEO best practices baked in from day one." },
  { icon: "🤝", title: "Ongoing Support", desc: "We're with you long after launch — your success is our mission." },
  { icon: "✨", title: "Modern UI/UX", desc: "Designs that delight users and convert visitors into loyal customers." },
  { icon: "🔒", title: "Secure Websites", desc: "SSL, HTTPS, secure code practices — your data and your users are always protected." },
];

const PROCESS = [
  { num: "01", title: "Requirement Discussion", desc: "We deep-dive into your business goals, target audience, and vision to build the perfect brief." },
  { num: "02", title: "Planning & Design", desc: "Wireframes, mockups, and design systems crafted to reflect your brand identity." },
  { num: "03", title: "Development", desc: "Clean, scalable code built with modern frameworks and best practices." },
  { num: "04", title: "Review & Revisions", desc: "Collaborative feedback rounds to ensure every detail meets your expectations." },
  { num: "05", title: "Launch & Deployment", desc: "Smooth, zero-downtime deployment with performance and security checks." },
  { num: "06", title: "Maintenance & Support", desc: "Continuous monitoring, updates, and support to keep your site at peak performance." },
];

const PRICING = [
  {
    name: "Starter Website",
    price: "₹15,000",
    period: "one-time",
    desc: "Perfect for small businesses and personal brands",
    features: ["5-Page Website", "Mobile Responsive", "Basic SEO", "Contact Form", "1 Month Support", "SSL Certificate", "Domain Setup"],
    cta: "Get Started",
    highlight: false,
    color: "#6366f1",
  },
  {
    name: "Business Pro",
    price: "₹35,000",
    period: "one-time",
    desc: "For growing businesses that need more power",
    features: ["15-Page Website", "Advanced SEO", "Blog/CMS", "Admin Dashboard", "3 Months Support", "Performance Optimized", "Google Analytics", "WhatsApp Integration"],
    cta: "Most Popular",
    highlight: true,
    color: "#8b5cf6",
  },
  {
    name: "Ecommerce Premium",
    price: "₹65,000",
    period: "one-time",
    desc: "Full-featured store for serious online sellers",
    features: ["Unlimited Products", "Payment Gateway", "Inventory Mgmt", "Order Management", "6 Months Support", "Multi-Currency", "Email Marketing", "Analytics Dashboard"],
    cta: "Launch Store",
    highlight: false,
    color: "#06b6d4",
  },
];

const TESTIMONIALS = [
  { name: "Rajesh Kumar", role: "Founder, TechBridge Solutions", text: "SmartSite Labs completely transformed our online presence. The website they built exceeded all expectations — modern, fast, and our leads increased by 300% in 2 months.", avatar: "RK", rating: 5 },
  { name: "Priya Sharma", role: "CEO, FreshBite Eats", text: "Our ecommerce store is absolutely stunning. The team understood our vision perfectly and delivered a world-class platform. Best investment we've ever made.", avatar: "PS", rating: 5 },
  { name: "Mohammed Ali", role: "Director, GreenScape Interiors", text: "Professional, responsive, and incredibly talented. They built our booking system in 3 weeks and it's been running flawlessly. Highly recommended!", avatar: "MA", rating: 5 },
  { name: "Sneha Patel", role: "Owner, Wellness Studio", text: "I was amazed at how quickly they understood our brand. The website is exactly what I dreamed of — elegant, modern, and converts visitors like crazy.", avatar: "SP", rating: 5 },
];

const FAQS = [
  { q: "How long does website development take?", a: "Most websites are completed within 2–4 weeks depending on complexity. Ecommerce and custom platforms may take 4–8 weeks. We provide a clear timeline upfront after requirement discussion." },
  { q: "Do you provide hosting?", a: "Yes, we assist with hosting setup on platforms like Vercel, Netlify, or any VPS. We recommend and configure the best hosting solution based on your needs and budget." },
  { q: "Do you redesign existing websites?", a: "Absolutely! Website redesign is one of our specialties. We analyze your current site, identify improvement areas, and rebuild it with modern design and better performance." },
  { q: "Can you create ecommerce stores?", a: "Yes, we build fully functional ecommerce stores with payment gateways, inventory management, order tracking, and everything needed to run a successful online store." },
  { q: "Do you provide maintenance after launch?", a: "All our plans include a support period after launch. We also offer monthly maintenance packages for ongoing updates, security monitoring, and performance optimization." },
  { q: "Are websites mobile responsive?", a: "100% — every website we build is fully responsive and tested across all devices and screen sizes. Mobile-first design is our standard practice." },
];

const CATEGORIES = ["All", "Ecommerce", "Business", "Dashboard", "Portfolio", "Booking"];

const INITIAL_PROJECTS = [
  {
    id: 1, title: "LuxeCart Ecommerce Platform", category: "Ecommerce", client: "Fashion Retail Brand",
    tech: ["React", "Node.js", "Stripe", "MongoDB"], desc: "A luxury fashion ecommerce platform with AI-powered recommendations, virtual try-on features, and seamless checkout experience.",
    featured: true, date: "2024-11", live: "https://example.com", github: "", color: "#6366f1",
    emoji: "🛍️",
  },
  {
    id: 2, title: "MediBook Appointment System", category: "Booking", client: "Healthcare Clinic",
    tech: ["Next.js", "Supabase", "Tailwind", "Twilio"], desc: "Smart medical appointment booking system with automated SMS reminders, doctor availability management, and patient portal.",
    featured: true, date: "2024-10", live: "https://example.com", github: "", color: "#10b981",
    emoji: "🏥",
  },
  {
    id: 3, title: "AnalyticsPro Dashboard", category: "Dashboard", client: "SaaS Startup",
    tech: ["React", "D3.js", "FastAPI", "PostgreSQL"], desc: "Real-time business analytics dashboard with interactive charts, KPI tracking, and automated report generation.",
    featured: false, date: "2024-09", live: "https://example.com", github: "", color: "#f59e0b",
    emoji: "📊",
  },
  {
    id: 4, title: "Artisan Portfolio Website", category: "Portfolio", client: "Creative Studio",
    tech: ["React", "GSAP", "Three.js", "Netlify"], desc: "Award-worthy portfolio website with 3D animations, parallax effects, and immersive project showcases.",
    featured: false, date: "2024-08", live: "https://example.com", github: "", color: "#ec4899",
    emoji: "🎨",
  },
  {
    id: 5, title: "GreenScape Business Website", category: "Business", client: "Interior Design Firm",
    tech: ["React", "Tailwind", "Framer Motion", "Vercel"], desc: "Premium corporate website for an award-winning interior design firm with project galleries and lead capture.",
    featured: true, date: "2024-07", live: "https://example.com", github: "", color: "#06b6d4",
    emoji: "🌿",
  },
  {
    id: 6, title: "FoodieExpress Delivery App", category: "Ecommerce", client: "Restaurant Chain",
    tech: ["React Native", "Node.js", "Redis", "Stripe"], desc: "Multi-restaurant food delivery platform with real-time order tracking, loyalty rewards, and restaurant management portal.",
    featured: false, date: "2024-06", live: "https://example.com", github: "", color: "#8b5cf6",
    emoji: "🍜",
  },
];

// ============================================================
// UTILITY HOOKS
// ============================================================
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useCounter(target, inView, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

// ============================================================
// ADMIN PANEL
// ============================================================
function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (email === CONFIG.adminEmail && pass === CONFIG.adminPassword) {
        onLogin();
      } else {
        setErr("Invalid credentials. Try admin@smartsitelabs.com / admin123");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#030712", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap');`}</style>
      <div style={{ width: "100%", maxWidth: 420, padding: "2rem" }}>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "2.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔐</div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.8rem", fontWeight: 800, color: "#fff", margin: 0 }}>Admin Login</h1>
            <p style={{ color: "#6b7280", marginTop: 8, fontSize: "0.9rem" }}>SmartSite Labs Control Panel</p>
          </div>
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ color: "#9ca3af", fontSize: "0.85rem", display: "block", marginBottom: 8 }}>Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="admin@smartsitelabs.com"
                style={{ width: "100%", padding: "12px 16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", fontSize: "0.95rem", outline: "none", boxSizing: "border-box" }} />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ color: "#9ca3af", fontSize: "0.85rem", display: "block", marginBottom: 8 }}>Password</label>
              <input value={pass} onChange={e => setPass(e.target.value)} type="password" placeholder="••••••••"
                style={{ width: "100%", padding: "12px 16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", fontSize: "0.95rem", outline: "none", boxSizing: "border-box" }} />
            </div>
            {err && <p style={{ color: "#f87171", fontSize: "0.85rem", marginBottom: 16, padding: "10px 14px", background: "rgba(239,68,68,0.1)", borderRadius: 8, border: "1px solid rgba(239,68,68,0.2)" }}>{err}</p>}
            <button type="submit" disabled={loading}
              style={{ width: "100%", padding: "13px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", border: "none", borderRadius: 10, color: "#fff", fontSize: "1rem", fontWeight: 600, cursor: "pointer", transition: "opacity 0.2s", opacity: loading ? 0.7 : 1 }}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
          <p style={{ textAlign: "center", marginTop: 16, color: "#4b5563", fontSize: "0.8rem" }}>Demo: admin@smartsitelabs.com / admin123</p>
        </div>
      </div>
    </div>
  );
}

function AdminDashboard({ projects, onSave, onDelete, onLogout }) {
  const [view, setView] = useState("list");
  const [editing, setEditing] = useState(null);
  const emptyForm = { title: "", category: "Business", client: "", tech: "", desc: "", live: "", github: "", featured: false, date: new Date().toISOString().slice(0, 7), emoji: "🌐", color: "#6366f1" };
  const [form, setForm] = useState(emptyForm);

  const startEdit = (p) => { setEditing(p.id); setForm({ ...p, tech: Array.isArray(p.tech) ? p.tech.join(", ") : p.tech }); setView("form"); };
  const startNew = () => { setEditing(null); setForm(emptyForm); setView("form"); };
  const handleSubmit = (e) => {
    e.preventDefault();
    const proj = { ...form, tech: form.tech.split(",").map(t => t.trim()).filter(Boolean), id: editing || Date.now() };
    onSave(proj, editing);
    setView("list");
  };

  const inp = (field, type = "text", placeholder = "") => (
    <input type={type} value={form[field]} placeholder={placeholder}
      onChange={e => setForm(f => ({ ...f, [field]: e.target.type === "checkbox" ? e.target.checked : e.target.value }))}
      checked={type === "checkbox" ? form[field] : undefined}
      style={{ width: "100%", padding: type === "checkbox" ? undefined : "10px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff", fontSize: "0.9rem", outline: "none", boxSizing: "border-box", accentColor: "#6366f1" }} />
  );

  return (
    <div style={{ minHeight: "100vh", background: "#030712", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap');`}</style>
      <header style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 24 }}>⚡</span>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.2rem" }}>SmartSite Labs — Admin</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => setView("list")} style={{ padding: "8px 16px", background: view === "list" ? "rgba(99,102,241,0.2)" : "transparent", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 8, color: "#fff", cursor: "pointer", fontSize: "0.85rem" }}>Projects</button>
          <button onClick={startNew} style={{ padding: "8px 16px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 8, color: "#fff", cursor: "pointer", fontSize: "0.85rem", fontWeight: 600 }}>+ Add Project</button>
          <button onClick={onLogout} style={{ padding: "8px 16px", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, color: "#f87171", cursor: "pointer", fontSize: "0.85rem" }}>Logout</button>
        </div>
      </header>
      <main style={{ padding: "2rem", maxWidth: 1100, margin: "0 auto" }}>
        {view === "list" ? (
          <>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.5rem", marginBottom: "1.5rem" }}>Portfolio Projects ({projects.length})</h2>
            <div style={{ display: "grid", gap: 16 }}>
              {projects.map(p => (
                <div key={p.id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "1.25rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ fontSize: 32 }}>{p.emoji}</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "1rem" }}>{p.title} {p.featured && <span style={{ marginLeft: 8, fontSize: "0.7rem", padding: "2px 8px", background: "rgba(99,102,241,0.2)", border: "1px solid rgba(99,102,241,0.4)", borderRadius: 20, color: "#818cf8" }}>Featured</span>}</div>
                      <div style={{ color: "#6b7280", fontSize: "0.85rem", marginTop: 2 }}>{p.category} · {p.client}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => startEdit(p)} style={{ padding: "7px 16px", background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 8, color: "#818cf8", cursor: "pointer", fontSize: "0.85rem" }}>Edit</button>
                    <button onClick={() => onDelete(p.id)} style={{ padding: "7px 16px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 8, color: "#f87171", cursor: "pointer", fontSize: "0.85rem" }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div style={{ maxWidth: 700, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.5rem", marginBottom: "1.5rem" }}>{editing ? "Edit Project" : "New Project"}</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[["title","Project Title"],["client","Client / Business Type"],["live","Live URL"],["github","GitHub URL"],["emoji","Emoji Icon"],["date","Date (YYYY-MM)","month"]].map(([f,l,t]) => (
                  <div key={f} style={{ gridColumn: f === "title" || f === "live" ? "1/-1" : "auto" }}>
                    <label style={{ color: "#9ca3af", fontSize: "0.8rem", display: "block", marginBottom: 6 }}>{l}</label>
                    {inp(f, t || "text", l)}
                  </div>
                ))}
                <div>
                  <label style={{ color: "#9ca3af", fontSize: "0.8rem", display: "block", marginBottom: 6 }}>Category</label>
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                    style={{ width: "100%", padding: "10px 14px", background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff", fontSize: "0.9rem", outline: "none" }}>
                    {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ color: "#9ca3af", fontSize: "0.8rem", display: "block", marginBottom: 6 }}>Accent Color</label>
                  {inp("color", "color")}
                </div>
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={{ color: "#9ca3af", fontSize: "0.8rem", display: "block", marginBottom: 6 }}>Technologies (comma separated)</label>
                  {inp("tech", "text", "React, Node.js, Tailwind...")}
                </div>
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={{ color: "#9ca3af", fontSize: "0.8rem", display: "block", marginBottom: 6 }}>Description</label>
                  <textarea value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))} rows={3}
                    style={{ width: "100%", padding: "10px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff", fontSize: "0.9rem", outline: "none", resize: "vertical", boxSizing: "border-box" }} />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {inp("featured", "checkbox")}
                  <label style={{ color: "#9ca3af", fontSize: "0.85rem" }}>Mark as Featured</label>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                <button type="submit" style={{ padding: "12px 28px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 10, color: "#fff", fontWeight: 600, cursor: "pointer", fontSize: "0.95rem" }}>
                  {editing ? "Save Changes" : "Add Project"}
                </button>
                <button type="button" onClick={() => setView("list")} style={{ padding: "12px 20px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#9ca3af", cursor: "pointer" }}>Cancel</button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

// ============================================================
// MAIN WEBSITE COMPONENTS
// ============================================================

function Navbar({ onAdmin }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links = ["Services", "Portfolio", "About", "Process", "Pricing", "Contact"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => { document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(3,7,18,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.3s ease", padding: "0 2rem",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", height: 70 }}>
          <div onClick={() => scrollTo("hero")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚡</div>
            <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.2rem", color: "#fff" }}>{CONFIG.company}</span>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }} className="desktop-nav">
            {links.map(l => (
              <button key={l} onClick={() => scrollTo(l)} style={{ background: "none", border: "none", color: "#9ca3af", fontSize: "0.9rem", cursor: "pointer", padding: "8px 14px", borderRadius: 8, transition: "color 0.2s", fontFamily: "'DM Sans',sans-serif" }}
                onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = "#9ca3af"}>
                {l}
              </button>
            ))}
            <button onClick={onAdmin} style={{ padding: "8px 18px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 8, color: "#fff", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>Admin</button>
          </div>
          <button onClick={() => setOpen(!open)} className="mobile-menu-btn" style={{ display: "none", background: "none", border: "none", color: "#fff", fontSize: 24, cursor: "pointer" }}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>
      {open && (
        <div style={{ position: "fixed", top: 70, left: 0, right: 0, zIndex: 999, background: "rgba(3,7,18,0.98)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "1rem 2rem 1.5rem" }}>
          {links.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", color: "#d1d5db", fontSize: "1rem", cursor: "pointer", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.04)", fontFamily: "'DM Sans',sans-serif" }}>{l}</button>
          ))}
          <button onClick={() => { onAdmin(); setOpen(false); }} style={{ marginTop: 16, width: "100%", padding: "12px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 10, color: "#fff", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>Admin Panel</button>
        </div>
      )}
      <style>{`
        @media (max-width: 768px) { .desktop-nav { display: none !important; } .mobile-menu-btn { display: block !important; } }
      `}</style>
    </>
  );
}

function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const h = (e) => setMousePos({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "120px 2rem 80px" }}>
      {/* Animated background */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.15) 0%, transparent 60%)" }} />
      <div style={{ position: "absolute", top: "20%", left: "10%", width: 400, height: 400, background: "rgba(99,102,241,0.07)", borderRadius: "50%", filter: "blur(80px)", transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 20}px)`, transition: "transform 0.5s ease" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "10%", width: 300, height: 300, background: "rgba(139,92,246,0.07)", borderRadius: "50%", filter: "blur(80px)", transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -15}px)`, transition: "transform 0.5s ease" }} />
      {/* Grid overlay */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)", backgroundSize: "60px 60px", maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)" }} />
      <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 900 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 18px", background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 100, marginBottom: 28, animation: "fadeDown 0.6s ease" }}>
          <span style={{ width: 8, height: 8, background: "#10b981", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 8px #10b981" }} />
          <span style={{ color: "#a5b4fc", fontSize: "0.85rem", fontWeight: 500 }}>AI-Powered Web Development Agency</span>
        </div>
        <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(2.5rem, 7vw, 5.5rem)", fontWeight: 800, lineHeight: 1.1, color: "#fff", margin: "0 0 1.5rem", animation: "fadeUp 0.7s ease 0.1s both" }}>
          Modern Websites That<br />
          <span style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Drive Real Growth</span>
        </h1>
        <p style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)", color: "#9ca3af", maxWidth: 620, margin: "0 auto 2.5rem", lineHeight: 1.7, animation: "fadeUp 0.7s ease 0.2s both" }}>
          We build premium, AI-powered websites and digital experiences that help businesses attract clients, generate leads, and scale confidently.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", animation: "fadeUp 0.7s ease 0.3s both" }}>
          <button onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
            style={{ padding: "15px 32px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 12, color: "#fff", fontSize: "1rem", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", boxShadow: "0 8px 32px rgba(99,102,241,0.35)", transition: "transform 0.2s, box-shadow 0.2s" }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 12px 40px rgba(99,102,241,0.45)"; }}
            onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 8px 32px rgba(99,102,241,0.35)"; }}>
            View Portfolio →
          </button>
          <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{ padding: "15px 32px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, color: "#fff", fontSize: "1rem", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", transition: "background 0.2s" }}
            onMouseEnter={e => e.target.style.background = "rgba(255,255,255,0.1)"}
            onMouseLeave={e => e.target.style.background = "rgba(255,255,255,0.05)"}>
            Contact Us
          </button>
        </div>
        <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 56, flexWrap: "wrap", animation: "fadeUp 0.7s ease 0.4s both" }}>
          {[["50+", "Projects Delivered"], ["100%", "Client Satisfaction"], ["3x", "Average ROI"], ["24h", "Response Time"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "2rem", fontWeight: 800, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{n}</div>
              <div style={{ color: "#6b7280", fontSize: "0.8rem", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes fadeDown { from { opacity:0; transform:translateY(-20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
      `}</style>
    </section>
  );
}

function Services() {
  const [ref, inView] = useInView();
  return (
    <section id="services" ref={ref} style={{ padding: "100px 2rem", background: "rgba(255,255,255,0.01)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionHeader badge="What We Build" title="Services Designed to Scale" sub="From elegant landing pages to complex web applications — we craft digital experiences that convert visitors into clients." inView={inView} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20, marginTop: 60 }}>
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} s={s} delay={i * 60} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, delay, inView }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? `rgba(${hexToRgb(s.color)},0.08)` : "rgba(255,255,255,0.025)",
        border: `1px solid ${hov ? s.color + "40" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 18, padding: "1.75rem", transition: "all 0.3s ease", cursor: "pointer",
        transform: inView ? "translateY(0)" : "translateY(30px)", opacity: inView ? 1 : 0,
        transitionDelay: `${delay}ms`, transitionProperty: "all",
      }}>
      <div style={{ fontSize: 36, marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "center", width: 64, height: 64, background: `rgba(${hexToRgb(s.color)},0.12)`, borderRadius: 16 }}>{s.icon}</div>
      <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "#fff", marginBottom: 10 }}>{s.title}</h3>
      <p style={{ color: "#6b7280", fontSize: "0.9rem", lineHeight: 1.65, margin: 0 }}>{s.desc}</p>
      {hov && <div style={{ marginTop: 16, color: s.color, fontSize: "0.85rem", fontWeight: 600 }}>Learn More →</div>}
    </div>
  );
}

function Portfolio({ projects }) {
  const [ref, inView] = useInView();
  const [cat, setCat] = useState("All");
  const [sel, setSel] = useState(null);
  const filtered = cat === "All" ? projects : projects.filter(p => p.category === cat);

  return (
    <section id="portfolio" ref={ref} style={{ padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionHeader badge="Our Work" title="Portfolio Showcase" sub="Real projects, real results. Each project built with precision, creativity, and business impact in mind." inView={inView} />
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 40, marginBottom: 50 }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCat(c)}
              style={{ padding: "8px 20px", borderRadius: 100, border: cat === c ? "1px solid rgba(99,102,241,0.5)" : "1px solid rgba(255,255,255,0.1)", background: cat === c ? "rgba(99,102,241,0.2)" : "transparent", color: cat === c ? "#a5b4fc" : "#6b7280", fontSize: "0.85rem", cursor: "pointer", fontWeight: cat === c ? 600 : 400, transition: "all 0.2s", fontFamily: "'DM Sans',sans-serif" }}>
              {c}
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 24 }}>
          {filtered.map((p, i) => <ProjectCard key={p.id} p={p} delay={i * 80} inView={inView} onClick={() => setSel(p)} />)}
        </div>
      </div>
      {sel && <ProjectModal p={sel} onClose={() => setSel(null)} />}
    </section>
  );
}

function ProjectCard({ p, delay, inView, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onClick={onClick}
      style={{
        background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, overflow: "hidden", cursor: "pointer",
        transform: `translateY(${inView ? 0 : 30}px) scale(${hov ? 1.02 : 1})`, opacity: inView ? 1 : 0,
        transition: "all 0.35s ease", transitionDelay: `${delay}ms`,
        boxShadow: hov ? `0 20px 60px rgba(${hexToRgb(p.color)},0.15)` : "none",
      }}>
      <div style={{ height: 200, background: `linear-gradient(135deg, ${p.color}20, ${p.color}08)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, position: "relative" }}>
        {p.emoji}
        {p.featured && (
          <div style={{ position: "absolute", top: 14, right: 14, padding: "4px 12px", background: "rgba(99,102,241,0.25)", border: "1px solid rgba(99,102,241,0.4)", borderRadius: 100, fontSize: "0.7rem", color: "#a5b4fc", fontWeight: 600 }}>⭐ Featured</div>
        )}
        <div style={{ position: "absolute", top: 14, left: 14, padding: "4px 12px", background: `rgba(${hexToRgb(p.color)},0.2)`, border: `1px solid rgba(${hexToRgb(p.color)},0.3)`, borderRadius: 100, fontSize: "0.7rem", color: p.color, fontWeight: 600 }}>{p.category}</div>
      </div>
      <div style={{ padding: "1.5rem" }}>
        <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.05rem", fontWeight: 700, color: "#fff", marginBottom: 6 }}>{p.title}</h3>
        <p style={{ color: "#6b7280", fontSize: "0.82rem", marginBottom: 14 }}>{p.client}</p>
        <p style={{ color: "#9ca3af", fontSize: "0.88rem", lineHeight: 1.6, marginBottom: 16 }}>{p.desc?.slice(0, 110)}...</p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
          {(Array.isArray(p.tech) ? p.tech : []).slice(0, 4).map(t => (
            <span key={t} style={{ padding: "3px 10px", background: `rgba(${hexToRgb(p.color)},0.1)`, border: `1px solid rgba(${hexToRgb(p.color)},0.2)`, borderRadius: 100, fontSize: "0.72rem", color: p.color }}>{t}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={(e) => { e.stopPropagation(); window.open(p.live, "_blank"); }}
            style={{ flex: 1, padding: "9px", background: `rgba(${hexToRgb(p.color)},0.15)`, border: `1px solid rgba(${hexToRgb(p.color)},0.3)`, borderRadius: 10, color: p.color, fontSize: "0.82rem", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
            Live Demo ↗
          </button>
          <button onClick={onClick} style={{ padding: "9px 16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#9ca3af", fontSize: "0.82rem", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>Details</button>
        </div>
      </div>
    </div>
  );
}

function ProjectModal({ p, onClose }) {
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 2000, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", backdropFilter: "blur(8px)" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: "2.5rem", maxWidth: 620, width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div style={{ fontSize: 64 }}>{p.emoji}</div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, width: 36, height: 36, color: "#9ca3af", cursor: "pointer", fontSize: 18 }}>✕</button>
        </div>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "#fff", marginBottom: 8 }}>{p.title}</h2>
        <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
          <span style={{ padding: "4px 12px", background: `rgba(${hexToRgb(p.color)},0.15)`, borderRadius: 100, fontSize: "0.8rem", color: p.color }}>{p.category}</span>
          <span style={{ padding: "4px 12px", background: "rgba(255,255,255,0.06)", borderRadius: 100, fontSize: "0.8rem", color: "#9ca3af" }}>{p.client}</span>
          {p.featured && <span style={{ padding: "4px 12px", background: "rgba(99,102,241,0.15)", borderRadius: 100, fontSize: "0.8rem", color: "#a5b4fc" }}>⭐ Featured</span>}
        </div>
        <p style={{ color: "#9ca3af", lineHeight: 1.7, marginBottom: 20, fontSize: "0.95rem" }}>{p.desc}</p>
        <div style={{ marginBottom: 20 }}>
          <p style={{ color: "#6b7280", fontSize: "0.8rem", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Technologies</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {(Array.isArray(p.tech) ? p.tech : []).map(t => (
              <span key={t} style={{ padding: "5px 14px", background: `rgba(${hexToRgb(p.color)},0.12)`, border: `1px solid rgba(${hexToRgb(p.color)},0.25)`, borderRadius: 100, fontSize: "0.82rem", color: p.color }}>{t}</span>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <a href={p.live} target="_blank" rel="noreferrer" style={{ flex: 1, padding: "12px", background: `linear-gradient(135deg, ${p.color}, ${p.color}cc)`, border: "none", borderRadius: 12, color: "#fff", fontWeight: 600, fontSize: "0.95rem", cursor: "pointer", textAlign: "center", textDecoration: "none", display: "block" }}>Live Demo ↗</a>
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" style={{ padding: "12px 20px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, color: "#9ca3af", textDecoration: "none" }}>GitHub</a>}
        </div>
      </div>
    </div>
  );
}

function About() {
  const [ref, inView] = useInView();
  return (
    <section id="about" ref={ref} style={{ padding: "100px 2rem", background: "rgba(99,102,241,0.03)", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="about-grid">
        <div style={{ transform: `translateX(${inView ? 0 : -40}px)`, opacity: inView ? 1 : 0, transition: "all 0.7s ease" }}>
          <span style={{ display: "inline-block", padding: "6px 16px", background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 100, color: "#a5b4fc", fontSize: "0.8rem", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 20 }}>About Us</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", lineHeight: 1.15, marginBottom: 20 }}>We Build Websites That Work As Hard As You Do</h2>
          <p style={{ color: "#9ca3af", lineHeight: 1.75, marginBottom: 16, fontSize: "0.98rem" }}>
            SmartSite Labs is a modern web development agency specializing in AI-powered digital experiences. We combine cutting-edge technology with exceptional design to create websites that don't just look good — they drive real business results.
          </p>
          <p style={{ color: "#9ca3af", lineHeight: 1.75, marginBottom: 28, fontSize: "0.98rem" }}>
            Our mission is simple: every business deserves a world-class website. We bring startup-level quality to businesses of all sizes, delivering premium solutions without premium price tags.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {[["🎯", "Mission-Driven", "Every project starts with understanding your business goals."], ["🚀", "Innovation First", "We leverage the latest AI tools and frameworks for superior results."]].map(([icon, t, d]) => (
              <div key={t} style={{ padding: "1.25rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14 }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
                <div style={{ fontWeight: 600, color: "#fff", marginBottom: 6, fontSize: "0.95rem" }}>{t}</div>
                <div style={{ color: "#6b7280", fontSize: "0.82rem", lineHeight: 1.5 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ transform: `translateX(${inView ? 0 : 40}px)`, opacity: inView ? 1 : 0, transition: "all 0.7s ease 0.15s" }}>
          <div style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 28, padding: "3rem", textAlign: "center", position: "relative" }}>
            <div style={{ fontSize: 80, marginBottom: 20 }}>⚡</div>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.8rem", fontWeight: 800, color: "#fff", marginBottom: 12 }}>SmartSite Labs</h3>
            <p style={{ color: "#9ca3af", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: 24 }}>Chennai-based digital agency crafting world-class web experiences since 2022.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[["50+", "Projects"], ["98%", "Satisfaction"], ["3yrs", "Experience"], ["24/7", "Support"]].map(([n, l]) => (
                <div key={l} style={{ padding: "16px", background: "rgba(255,255,255,0.04)", borderRadius: 14, border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.6rem", fontWeight: 800, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{n}</div>
                  <div style={{ color: "#6b7280", fontSize: "0.75rem", marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
    </section>
  );
}

function WhyUs() {
  const [ref, inView] = useInView();
  return (
    <section id="whyus" ref={ref} style={{ padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionHeader badge="Why SmartSite Labs" title="Everything You Need to Succeed Online" sub="We don't just build websites — we build digital growth engines backed by strategy, design, and technology." inView={inView} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 18, marginTop: 60 }}>
          {WHY_US.map((w, i) => {
            const colors = ["#6366f1","#8b5cf6","#06b6d4","#10b981","#f59e0b","#ef4444","#ec4899","#14b8a6"];
            return (
              <div key={w.title} style={{ padding: "1.5rem", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, transform: `translateY(${inView ? 0 : 25}px)`, opacity: inView ? 1 : 0, transition: `all 0.5s ease ${i * 50}ms` }}>
                <div style={{ fontSize: 32, marginBottom: 14, width: 54, height: 54, background: `rgba(${hexToRgb(colors[i])},0.12)`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>{w.icon}</div>
                <h4 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, color: "#fff", marginBottom: 8, fontSize: "1rem" }}>{w.title}</h4>
                <p style={{ color: "#6b7280", fontSize: "0.86rem", lineHeight: 1.6, margin: 0 }}>{w.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const [ref, inView] = useInView();
  return (
    <section id="process" ref={ref} style={{ padding: "100px 2rem", background: "rgba(99,102,241,0.02)", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <SectionHeader badge="How We Work" title="Our Proven Process" sub="A streamlined, transparent process that delivers exceptional results on time, every time." inView={inView} />
        <div style={{ marginTop: 60, position: "relative" }}>
          <div style={{ position: "absolute", left: 28, top: 0, bottom: 0, width: 2, background: "linear-gradient(to bottom, #6366f1, #8b5cf6, transparent)", opacity: 0.3 }} />
          {PROCESS.map((p, i) => (
            <div key={p.num} style={{ display: "flex", gap: 28, marginBottom: 40, transform: `translateX(${inView ? 0 : -30}px)`, opacity: inView ? 1 : 0, transition: `all 0.5s ease ${i * 100}ms`, alignItems: "flex-start" }}>
              <div style={{ width: 56, height: 56, flexShrink: 0, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "0.9rem", color: "#fff", boxShadow: "0 0 0 4px rgba(99,102,241,0.15)" }}>{p.num}</div>
              <div style={{ paddingTop: 8 }}>
                <h4 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, color: "#fff", fontSize: "1.1rem", marginBottom: 8 }}>{p.title}</h4>
                <p style={{ color: "#6b7280", fontSize: "0.9rem", lineHeight: 1.65, margin: 0 }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [ref, inView] = useInView();
  return (
    <section id="pricing" ref={ref} style={{ padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeader badge="Transparent Pricing" title="Simple, Honest Pricing" sub="No hidden fees, no surprises. Choose the plan that fits your business and budget." inView={inView} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, marginTop: 60 }}>
          {PRICING.map((p, i) => (
            <div key={p.name} style={{
              background: p.highlight ? `linear-gradient(145deg, rgba(99,102,241,0.12), rgba(139,92,246,0.08))` : "rgba(255,255,255,0.025)",
              border: p.highlight ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(255,255,255,0.07)",
              borderRadius: 22, padding: "2.25rem", position: "relative", transform: `translateY(${inView ? (p.highlight ? -8 : 0) : 30}px)`, opacity: inView ? 1 : 0,
              transition: `all 0.6s ease ${i * 100}ms`, boxShadow: p.highlight ? "0 20px 60px rgba(99,102,241,0.15)" : "none",
            }}>
              {p.highlight && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", padding: "5px 20px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 100, fontSize: "0.75rem", color: "#fff", fontWeight: 700, whiteSpace: "nowrap" }}>⭐ Most Popular</div>}
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.2rem", fontWeight: 800, color: "#fff", marginBottom: 8 }}>{p.name}</h3>
              <p style={{ color: "#6b7280", fontSize: "0.85rem", marginBottom: 20 }}>{p.desc}</p>
              <div style={{ marginBottom: 24 }}>
                <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "2.8rem", fontWeight: 800, color: "#fff" }}>{p.price}</span>
                <span style={{ color: "#6b7280", fontSize: "0.85rem", marginLeft: 6 }}>{p.period}</span>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px", display: "flex", flexDirection: "column", gap: 12 }}>
                {p.features.map(f => (
                  <li key={f} style={{ display: "flex", alignItems: "center", gap: 10, color: "#d1d5db", fontSize: "0.9rem" }}>
                    <span style={{ color: "#10b981", flexShrink: 0 }}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                style={{ width: "100%", padding: "13px", background: p.highlight ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : "rgba(255,255,255,0.07)", border: p.highlight ? "none" : "1px solid rgba(255,255,255,0.12)", borderRadius: 12, color: "#fff", fontWeight: 600, cursor: "pointer", fontSize: "0.95rem", fontFamily: "'DM Sans',sans-serif" }}>
                {p.cta === "Most Popular" ? "Get Started →" : p.cta + " →"}
              </button>
            </div>
          ))}
        </div>
        <p style={{ textAlign: "center", color: "#4b5563", marginTop: 32, fontSize: "0.85rem" }}>All prices are estimates. Custom quotes available for complex projects. Contact us for a free consultation.</p>
      </div>
    </section>
  );
}

function Testimonials() {
  const [ref, inView] = useInView();
  const [idx, setIdx] = useState(0);
  useEffect(() => { const t = setInterval(() => setIdx(i => (i + 1) % TESTIMONIALS.length), 4000); return () => clearInterval(t); }, []);

  return (
    <section ref={ref} style={{ padding: "100px 2rem", background: "rgba(99,102,241,0.02)", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <SectionHeader badge="Client Love" title="What Our Clients Say" sub="Don't take our word for it — hear from the businesses we've helped grow online." inView={inView} />
        <div style={{ marginTop: 60, textAlign: "center", transform: `translateY(${inView ? 0 : 30}px)`, opacity: inView ? 1 : 0, transition: "all 0.7s ease 0.2s" }}>
          <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: "3rem 2.5rem", position: "relative", overflow: "hidden" }}>
            <div style={{ fontSize: 48, color: "#6366f1", opacity: 0.3, fontFamily: "serif", position: "absolute", top: 20, left: 28, lineHeight: 1 }}>"</div>
            <div style={{ display: "flex", gap: 4, justifyContent: "center", marginBottom: 20 }}>
              {Array(5).fill(0).map((_, i) => <span key={i} style={{ color: "#f59e0b", fontSize: 18 }}>★</span>)}
            </div>
            <p style={{ color: "#d1d5db", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: 28, fontStyle: "italic" }}>"{TESTIMONIALS[idx].text}"</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
              <div style={{ width: 46, height: 46, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontWeight: 800, color: "#fff", fontSize: "0.85rem" }}>{TESTIMONIALS[idx].avatar}</div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontWeight: 600, color: "#fff", fontSize: "0.95rem" }}>{TESTIMONIALS[idx].name}</div>
                <div style={{ color: "#6b7280", fontSize: "0.8rem" }}>{TESTIMONIALS[idx].role}</div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 24 }}>
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)} style={{ width: i === idx ? 28 : 10, height: 10, borderRadius: 100, background: i === idx ? "#6366f1" : "rgba(255,255,255,0.15)", border: "none", cursor: "pointer", transition: "all 0.3s ease" }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [ref, inView] = useInView();
  const [open, setOpen] = useState(null);
  return (
    <section ref={ref} style={{ padding: "100px 2rem" }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        <SectionHeader badge="FAQs" title="Frequently Asked Questions" sub="Everything you need to know before getting started." inView={inView} />
        <div style={{ marginTop: 60, display: "flex", flexDirection: "column", gap: 12 }}>
          {FAQS.map((f, i) => (
            <div key={i} onClick={() => setOpen(open === i ? null : i)}
              style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${open === i ? "rgba(99,102,241,0.35)" : "rgba(255,255,255,0.06)"}`, borderRadius: 14, overflow: "hidden", cursor: "pointer", transform: `translateY(${inView ? 0 : 20}px)`, opacity: inView ? 1 : 0, transition: `all 0.4s ease ${i * 60}ms` }}>
              <div style={{ padding: "1.2rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 600, color: "#fff", fontSize: "0.95rem", flex: 1, paddingRight: 16 }}>{f.q}</span>
                <span style={{ color: "#6366f1", fontSize: "1.2rem", flexShrink: 0, transform: `rotate(${open === i ? 45 : 0}deg)`, transition: "transform 0.3s ease" }}>+</span>
              </div>
              {open === i && <div style={{ padding: "0 1.5rem 1.25rem", color: "#9ca3af", fontSize: "0.9rem", lineHeight: 1.7, borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: "1.25rem" }}>{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handle = (e) => {
    e.preventDefault(); setSending(true);
    setTimeout(() => { setSent(true); setSending(false); }, 1200);
  };

  return (
    <section id="contact" ref={ref} style={{ padding: "100px 2rem", background: "rgba(99,102,241,0.02)", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeader badge="Get In Touch" title="Let's Build Something Amazing" sub="Ready to take your business online? Let's talk about your project." inView={inView} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 60, marginTop: 60, alignItems: "start" }} className="contact-grid">
          <div style={{ transform: `translateX(${inView ? 0 : -30}px)`, opacity: inView ? 1 : 0, transition: "all 0.7s ease" }}>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "#fff", marginBottom: 24 }}>Contact Information</h3>
            {[["📧", "Email", CONFIG.email, `mailto:${CONFIG.email}`], ["📱", "WhatsApp", CONFIG.whatsapp, `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}`], ["📍", "Location", CONFIG.location, null]].map(([icon, label, val, href]) => (
              <div key={label} style={{ display: "flex", gap: 16, marginBottom: 24, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{icon}</div>
                <div>
                  <div style={{ color: "#6b7280", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{label}</div>
                  {href ? <a href={href} style={{ color: "#d1d5db", fontSize: "0.95rem", textDecoration: "none" }}>{val}</a> : <span style={{ color: "#d1d5db", fontSize: "0.95rem" }}>{val}</span>}
                </div>
              </div>
            ))}
            <a href={`https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 24px", background: "linear-gradient(135deg, #25d366, #128c7e)", borderRadius: 14, color: "#fff", fontWeight: 600, fontSize: "1rem", textDecoration: "none", marginTop: 8 }}>
              <span style={{ fontSize: 22 }}>💬</span> Chat on WhatsApp
            </a>
          </div>
          <div style={{ transform: `translateX(${inView ? 0 : 30}px)`, opacity: inView ? 1 : 0, transition: "all 0.7s ease 0.15s" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "4rem 2rem", background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.25)", borderRadius: 20 }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontFamily: "'Syne',sans-serif", color: "#fff", fontSize: "1.4rem", marginBottom: 12 }}>Message Sent!</h3>
                <p style={{ color: "#9ca3af" }}>We'll get back to you within 24 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", service: "", msg: "" }); }} style={{ marginTop: 20, padding: "10px 24px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, color: "#fff", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handle} style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "2.5rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  {[["name", "Your Name"], ["email", "Email Address"], ["phone", "Phone Number"]].map(([f, l]) => (
                    <div key={f} style={{ gridColumn: f === "phone" ? "1/-1" : "auto" }}>
                      <label style={{ color: "#6b7280", fontSize: "0.8rem", display: "block", marginBottom: 8 }}>{l}</label>
                      <input required={f !== "phone"} type={f === "email" ? "email" : "text"} value={form[f]} onChange={e => setForm(v => ({ ...v, [f]: e.target.value }))}
                        style={{ width: "100%", padding: "11px 14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", fontSize: "0.9rem", outline: "none", boxSizing: "border-box" }} />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ color: "#6b7280", fontSize: "0.8rem", display: "block", marginBottom: 8 }}>Service Needed</label>
                  <select value={form.service} onChange={e => setForm(v => ({ ...v, service: e.target.value }))}
                    style={{ width: "100%", padding: "11px 14px", background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: form.service ? "#fff" : "#6b7280", fontSize: "0.9rem", outline: "none" }}>
                    <option value="">Select a service</option>
                    {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ color: "#6b7280", fontSize: "0.8rem", display: "block", marginBottom: 8 }}>Project Details</label>
                  <textarea required rows={4} value={form.msg} onChange={e => setForm(v => ({ ...v, msg: e.target.value }))} placeholder="Tell us about your project..."
                    style={{ width: "100%", padding: "11px 14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", fontSize: "0.9rem", outline: "none", resize: "vertical", boxSizing: "border-box", fontFamily: "'DM Sans',sans-serif" }} />
                </div>
                <button type="submit" disabled={sending}
                  style={{ width: "100%", padding: "14px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, fontSize: "1rem", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", boxShadow: "0 8px 24px rgba(99,102,241,0.3)", opacity: sending ? 0.7 : 1 }}>
                  {sending ? "Sending..." : "Send Message →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
    </section>
  );
}

function Footer() {
  const links = { Services: ["Business Websites", "Ecommerce", "Booking Systems", "SEO Optimization"], Company: ["About Us", "Portfolio", "Process", "Pricing"], Contact: [CONFIG.email, CONFIG.whatsapp, CONFIG.location] };
  return (
    <footer style={{ background: "#030712", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "60px 2rem 30px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 50 }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚡</div>
              <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.2rem", color: "#fff" }}>{CONFIG.company}</span>
            </div>
            <p style={{ color: "#4b5563", fontSize: "0.88rem", lineHeight: 1.7, maxWidth: 280, marginBottom: 20 }}>AI-powered web development agency building premium digital experiences for growing businesses worldwide.</p>
            <div style={{ display: "flex", gap: 12 }}>
              {["🐦", "💼", "📸", "▶️"].map((icon, i) => (
                <a key={i} href="#" style={{ width: 36, height: 36, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, textDecoration: "none" }}>{icon}</a>
              ))}
            </div>
          </div>
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, color: "#fff", marginBottom: 16, fontSize: "0.9rem" }}>{title}</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {items.map(item => (
                  <li key={item}><a href="#" style={{ color: "#4b5563", fontSize: "0.85rem", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "#9ca3af"} onMouseLeave={e => e.target.style.color = "#4b5563"}>{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ color: "#374151", fontSize: "0.82rem", margin: 0 }}>© 2025 SmartSite Labs. All rights reserved. Built with ❤️ in Chennai, India.</p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(l => (
              <a key={l} href="#" style={{ color: "#374151", fontSize: "0.78rem", textDecoration: "none" }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.footer-grid{grid-template-columns:1fr 1fr!important;gap:28px!important}}`}</style>
    </footer>
  );
}

// ============================================================
// SHARED COMPONENTS
// ============================================================
function SectionHeader({ badge, title, sub, inView }) {
  return (
    <div style={{ textAlign: "center", transform: `translateY(${inView ? 0 : 25}px)`, opacity: inView ? 1 : 0, transition: "all 0.6s ease" }}>
      <span style={{ display: "inline-block", padding: "6px 16px", background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 100, color: "#a5b4fc", fontSize: "0.78rem", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 18 }}>{badge}</span>
      <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 16 }}>{title}</h2>
      <p style={{ color: "#6b7280", fontSize: "1rem", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>{sub}</p>
    </div>
  );
}

function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => { const h = () => setShowTop(window.scrollY > 400); window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h); }, []);
  return (
    <div style={{ position: "fixed", bottom: 28, right: 24, zIndex: 900, display: "flex", flexDirection: "column", gap: 12 }}>
      <a href={`https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"
        style={{ width: 52, height: 52, background: "linear-gradient(135deg,#25d366,#128c7e)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, boxShadow: "0 4px 20px rgba(37,211,102,0.4)", textDecoration: "none", transition: "transform 0.2s" }}
        onMouseEnter={e => e.target.style.transform = "scale(1.1)"} onMouseLeave={e => e.target.style.transform = "scale(1)"}>💬</a>
      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ width: 52, height: 52, background: "rgba(99,102,241,0.9)", border: "none", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: "#fff", cursor: "pointer", boxShadow: "0 4px 20px rgba(99,102,241,0.35)", transition: "transform 0.2s" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.1)"} onMouseLeave={e => e.target.style.transform = "scale(1)"}>↑</button>
      )}
    </div>
  );
}

function LoadingScreen({ done }) {
  if (done) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "#030712", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 56, height: 56, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 20, animation: "pulse 1s ease infinite" }}>⚡</div>
      <div style={{ fontFamily: "'Syne',sans-serif", color: "#fff", fontWeight: 800, fontSize: "1.3rem", marginBottom: 8 }}>SmartSite Labs</div>
      <div style={{ width: 200, height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 100, overflow: "hidden", marginTop: 16 }}>
        <div style={{ height: "100%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 100, animation: "load 1.2s ease forwards" }} />
      </div>
      <style>{`
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.08)} }
        @keyframes load { from{width:0%} to{width:100%} }
      `}</style>
    </div>
  );
}

// ============================================================
// HELPERS
// ============================================================
function hexToRgb(hex) {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}` : "99,102,241";
}

// ============================================================
// APP ROOT
// ============================================================
export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [adminMode, setAdminMode] = useState(false);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);

  useEffect(() => { const t = setTimeout(() => setLoaded(true), 1400); return () => clearTimeout(t); }, []);

  const saveProject = (proj, editing) => {
    if (editing) setProjects(ps => ps.map(p => p.id === editing ? proj : p));
    else setProjects(ps => [...ps, proj]);
  };
  const deleteProject = (id) => setProjects(ps => ps.filter(p => p.id !== id));

  if (adminMode) {
    if (!adminLoggedIn) return <AdminLogin onLogin={() => setAdminLoggedIn(true)} />;
    return <AdminDashboard projects={projects} onSave={saveProject} onDelete={deleteProject} onLogout={() => { setAdminLoggedIn(false); setAdminMode(false); }} />;
  }

  return (
    <div style={{ background: "#030712", minHeight: "100vh", fontFamily: "'DM Sans', sans-serif", color: "#fff", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #030712; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #030712; }
        ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.4); border-radius: 3px; }
        html { scroll-behavior: smooth; }
      `}</style>
      <LoadingScreen done={loaded} />
      <Navbar onAdmin={() => setAdminMode(true)} />
      <main>
        <Hero />
        <Services />
        <Portfolio projects={projects} />
        <About />
        <WhyUs />
        <Process />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
