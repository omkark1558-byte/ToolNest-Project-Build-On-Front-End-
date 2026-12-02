import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Footer.css";
export default function Footer() {
  return <footer className="site-footer" id="site-footer"><div><LinkText /><p>Simple, practical tools for everyday tasks.</p></div><div className="footer-social"><a href="https://github.com/omkark1558-byte" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a><a href="https://www.linkedin.com/in/omkarkale2004/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a></div><small>© {new Date().getFullYear()} ToolNest. Built with care.</small></footer>;
}
function LinkText(){ return <strong className="footer-brand">ToolNest</strong>; }
