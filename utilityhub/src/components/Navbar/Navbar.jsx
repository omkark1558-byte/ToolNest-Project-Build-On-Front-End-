import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
export default function Navbar() {
  const location = useLocation();
  return <header className="site-header"><nav className="site-nav"><Link to="/" className="site-logo"><span className="logo-symbol">{"</>"}</span><span>ToolNest</span></Link><div className="site-nav-links"><Link className={location.pathname === "/" ? "active" : ""} to="/">Home</Link><a href={location.pathname === "/" ? "#tool-directory" : "/#tool-directory"}>Tools</a><a href={location.pathname === "/" ? "#site-footer" : "/#site-footer"}>About</a></div></nav></header>;
}
