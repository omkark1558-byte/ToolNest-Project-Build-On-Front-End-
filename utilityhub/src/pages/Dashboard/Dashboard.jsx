import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaCalculator, FaCalendarAlt, FaExchangeAlt, FaQrcode, FaLock, FaCode, FaFileAlt, FaPalette, FaFileWord, FaUsers, FaGlobe, FaPercentage, FaRulerCombined, FaUniversity, FaArrowRight } from "react-icons/fa";
import "./Dashboard.css";

const tools = [
  { name: "GST Calculator", description: "Calculate GST amounts, tax values and totals in seconds.", category: "Finance", path: "/gst-calculator", icon: <FaCalculator /> },
  { name: "Age Calculator", description: "Find your exact age in years, months and days.", category: "Everyday", path: "/age-calculator", icon: <FaCalendarAlt /> },
  { name: "Currency Converter", description: "Convert amounts between commonly used currencies.", category: "Finance", path: "/currency-converter", icon: <FaExchangeAlt /> },
  { name: "EMI Calculator", description: "Estimate monthly loan payments and total interest.", category: "Finance", path: "/emi-calculator", icon: <FaUniversity /> },
  { name: "QR Code Generator", description: "Create and download a QR code from your text or link.", category: "Developer", path: "/qr-generator", icon: <FaQrcode /> },
  { name: "Password Generator", description: "Generate a strong password with your chosen settings.", category: "Developer", path: "/password-generator", icon: <FaLock /> },
  { name: "JSON Formatter", description: "Format, validate and minify JSON data with ease.", category: "Developer", path: "/json-formatter", icon: <FaCode /> },
  { name: "Word Counter", description: "Count words, characters, sentences and reading time.", category: "Writing", path: "/word-counter", icon: <FaFileWord /> },
  { name: "Resume Builder", description: "Create a clean resume and preview it as you edit.", category: "Writing", path: "/resume-builder", icon: <FaFileAlt /> },
  { name: "Color Palette", description: "Generate simple colour palettes and copy colour codes.", category: "Design", path: "/color-palette-generator", icon: <FaPalette /> },
  { name: "Split Bill Calculator", description: "Split a shared bill fairly between people.", category: "Everyday", path: "/split-bill-calculator", icon: <FaUsers /> },
  { name: "Meta Tag Generator", description: "Create basic SEO meta tags for a web page.", category: "Developer", path: "/meta-tag-generator", icon: <FaGlobe /> },
  { name: "Tip Calculator", description: "Calculate a tip and each person's share.", category: "Finance", path: "/tip-calculator", icon: <FaPercentage /> },
  { name: "Unit Converter", description: "Convert common length, weight and other units.", category: "Everyday", path: "/unit-converter", icon: <FaRulerCombined /> },
];
const categories = ["All tools", "Finance", "Developer", "Everyday", "Writing", "Design"];

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All tools");
  const filtered = useMemo(() => tools.filter(tool =>
    (category === "All tools" || tool.category === category) &&
    `${tool.name} ${tool.description} ${tool.category}`.toLowerCase().includes(search.toLowerCase())
  ), [search, category]);

  return <main className="directory-page">
    <section className="directory-hero">
      <div className="directory-brand-mark">&lt; / &gt;</div>
      <p className="eyebrow">A SIMPLE TOOLKIT FOR EVERYDAY WORK</p>
      <h1>Developer Tools Hub</h1>
      <p className="directory-intro">Discover useful calculators and essential tools in one place.<br className="desktop-break" /> Search, choose a tool and get things done.</p>
    </section>

    <section className="directory-stats" aria-label="Tool directory summary">
      <div className="directory-stat"><span className="stat-icon">▦</span><div><strong>{tools.length}</strong><small>Useful tools</small></div></div>
      <div className="directory-stat"><span className="stat-icon">✓</span><div><strong>Free</strong><small>Simple access</small></div></div>
      <div className="directory-stat"><span className="stat-icon">⌘</span><div><strong>6</strong><small>Categories</small></div></div>
    </section>

    <section className="directory-controls" aria-label="Search and filter tools">
      <div className="controls-heading"><div><span className="eyebrow">TOOL DIRECTORY</span><h2>Find the right tool</h2></div><span className="result-count">{filtered.length} of {tools.length} tools</span></div>
      <label className="directory-search"><FaSearch /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by tool name or category..." aria-label="Search tools" />{search && <button type="button" onClick={() => setSearch("")}>Clear</button>}</label>
      <div className="category-filters">{categories.map(item => <button type="button" key={item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
    </section>

    <section className="directory-grid" id="tool-directory" aria-label="Available tools">
      {filtered.map((tool, index) => <Link to={tool.path} className="directory-card" key={tool.path}>
        <div className="directory-card-top"><span className={`directory-icon icon-${index % 6}`}>{tool.icon}</span><span className="directory-category">{tool.category}</span></div>
        <h3>{tool.name}</h3><p>{tool.description}</p>
        <span className="directory-card-link">Open tool <FaArrowRight /></span>
      </Link>)}
      {filtered.length === 0 && <div className="empty-tools"><h3>No tools found</h3><p>Try another search term or choose a different category.</p><button type="button" onClick={() => {setSearch("");setCategory("All tools");}}>Reset filters</button></div>}
    </section>
    <section className="directory-note"><strong>Built to stay simple.</strong><span>Use the tools you need, without creating an account.</span></section>
  </main>;
}
