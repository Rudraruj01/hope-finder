"use client";

import JHADU from "@/app/login/page";
import { useState } from "react";

const educationLinks = [
  { name: "Courses", href: "/courses" },
  { name: "Resources", href: "/resources" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com", icon: "🔗" },
  { name: "Twitter", href: "https://twitter.com", icon: "🐦" },
  { name: "Discord", href: "https://discord.com", icon: "💬" },
  { name: "GitHub", href: "https://github.com", icon: "🐙" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav
      style={{
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        padding: "0.5rem 2rem",
        background: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "1.3rem" }}>HopeFinder</div>
      <div
        className="nav-links"
        style={{
          display: open ? "block" : "flex",
          gap: "1.5rem",
        }}
      >
        {educationLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            style={{
              textDecoration: "none",
              color: "#222",
              fontWeight: "500",
              transition: "transform 0.2s",
              padding: "0.3rem 0.7rem",
              borderRadius: "6px",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.08)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {link.name}
          </a>
        ))}
      </div>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: "none",
          background: "none",
          border: "none",
          fontSize: "1.5rem",
          cursor: "pointer",
        }}
        className="nav-toggle"
      >
        ☰
      </button>
      <style jsx>{`
        @media (max-width: 700px) {
          .nav-links {
            display: ${open ? "block" : "none"};
            position: absolute;
            top: 60px;
            left: 0;
            background: #fff;
            width: 100%;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
            padding: 1rem 2rem;
          }
          .nav-toggle {
            display: block;
          }
        }
      `}</style>
    </nav>
  );
}

function SideNavbar() {
  return (
    <aside
      style={{
        position: "fixed",
        left: 0,
        top: "70px",
        height: "60vh",
        width: "60px",
        background: "#f7f7fa",
        boxShadow: "2px 0 8px rgba(0,0,0,0.07)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "start",
        gap: "1.5rem",
        paddingTop: "1.5rem",
        zIndex: 9,
      }}
    >
      {socialLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          title={link.name}
          style={{
            fontSize: "1.5rem",
            transition: "transform 0.2s, box-shadow 0.2s",
            borderRadius: "50%",
            padding: "0.5rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.2)";
            e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.07)";
          }}
        >
          {link.icon}
        </a>
      ))}
    </aside>
  );
}

function Footer() {
  return (
    <footer
      style={{
        marginTop: "2rem",
        padding: "1rem 0",
        background: "#f7f7fa",
        textAlign: "center",
        boxShadow: "0 -2px 8px rgba(0,0,0,0.07)",
      }}
    >
      <div style={{ fontSize: "1rem", color: "#444" }}>
        © {new Date().getFullYear()} HopeFinder. All rights reserved.
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <SideNavbar />
      <main
        style={{ marginLeft: "70px", minHeight: "70vh", padding: "2rem 1rem" }}
      >
        <JHADU />
        <h1
          style={{
            marginTop: "2rem",
            fontSize: "2rem",
            fontWeight: "bold",
            textShadow: "0 2px 8px rgba(0,0,0,0.07)",
          }}
        >
          This is home page
        </h1>
        {/* ...existing code... */}
      </main>
      <Footer />
    </>
  );
}
