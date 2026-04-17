import React, { useState, useRef, useEffect } from "react";
import "./Layout.css";

const MasterLayout = ({ items = [], children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  // 👇 NEW: profile dropdown state
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const toggleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // 👇 Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="layout">
      {/* ===== SIDEBAR ===== */}
      <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
        {/* Logo + Toggle */}
        <div className="sidebar-header">
          <span
            className="logo"
            style={{ display: "flex", gap: "8px", alignItems: "center" }}
          >
            <img
              src="https://res.cloudinary.com/djw5fw1xp/image/upload/v1776335760/MaidServicesLogo_ntb4vj.png"
              alt="Maid Services"
              width="35px"
            />
            {!collapsed && (
              <div style={{ fontSize: "13px", whiteSpace: "nowrap" }}>
                Maid Services
              </div>
            )}
          </span>

          <button
            className="toggle-btn"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            )}
          </button>
        </div>

        {/* Menu */}
        <ul className="menu">
          {items.map((item, index) => (
            <li key={index}>
              {item.children ? (
                <>
                  <button
                    className="dropdown-btn"
                    onClick={() => toggleDropdown(index)}
                  >
                    {!collapsed && item.label}
                    {!collapsed && (
                      <span>{openIndex === index ? "▲" : "▼"}</span>
                    )}
                  </button>

                  {openIndex === index && !collapsed && (
                    <ul className="submenu">
                      {item.children.map((child, i) => (
                        <li key={i}>{child.content}</li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <div className="menu-item">{item.content}</div>
              )}
            </li>
          ))}
        </ul>
      </aside>

      {/* ===== MAIN ===== */}
      <div className={`main ${collapsed ? "collapsed" : ""}`}>
        {/* ===== HEADER ===== */}
        <header
          className="header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 20px",
          }}
        >
          <div>Dashboard</div>

          {/* 👇 PROFILE DROPDOWN */}
          <div style={{ position: "relative" }} ref={profileRef}>
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              onClick={() => setProfileOpen(!profileOpen)}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                cursor: "pointer",
                border: "2px solid #6366f1",
                objectFit: "cover",
              }}
            />

            {/* Dropdown */}
            {profileOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "50px",
                  right: "0",
                  width: "180px",
                  background: "#fff",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  overflow: "hidden",
                  zIndex: 1000,
                }}
              >
                <div style={itemStyle}>Profile</div>
                <div style={itemStyle}>Settings</div>
                <div style={itemStyle}>Reset Password</div>
                <div style={{ ...itemStyle, color: "red" }}>Logout</div>
              </div>
            )}
          </div>
        </header>

        {/* ===== PAGE CONTENT ===== */}
        <div className="content">{children}</div>
      </div>
    </div>
  );
};

// 👇 dropdown item style
const itemStyle = {
  padding: "10px 15px",
  cursor: "pointer",
  fontSize: "14px",
  borderBottom: "1px solid #eee",
};

export default MasterLayout;
