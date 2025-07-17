"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaUsers, FaMusic, FaCompactDisc, FaInfoCircle, FaChevronLeft, FaChevronRight, FaTachometerAlt } from "react-icons/fa";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const pathname = usePathname();

  const publicLinks = [
    { href: "/", label: "Home", icon: FaHome },
    { href: "/artists", label: "Artists", icon: FaUsers },
    { href: "/catalog", label: "Catalog", icon: FaMusic },
    { href: "/releases", label: "Releases", icon: FaCompactDisc },
    { href: "/about", label: "About", icon: FaInfoCircle },
  ];

  // Remove duplicates: Only keep unique links in studioLinks
  // For example, do not repeat 'Artists' or 'Releases' if already in publicLinks
  const studioLinks = [
    { href: "/studio", label: "Studio Home", icon: FaTachometerAlt },
  ];

  if (!mounted) return null;

  return (
    <aside 
      className={`h-screen bg-darkBg text-warmGray flex flex-col transition-all duration-300 border-r border-mutedPurple ${collapsed ? "w-20" : "w-64"}`}
    >
      {/* Header */}
      <div className="p-4 border-b border-mutedPurple">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <h1 className="text-xl font-header font-bold text-electricCyan">
              Music Studio
            </h1>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-full hover:bg-surface transition-colors"
          >
            {collapsed ? <FaChevronRight size={20} /> : <FaChevronLeft size={20} />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-6">
        {/* Public Links */}
        <div>
          <span className={`text-xs font-semibold text-mutedPurple uppercase tracking-wider ${collapsed ? "opacity-0 w-0" : "opacity-100 w-auto"}`}>Public</span>
          <div className="mt-2 space-y-1">
            {publicLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  pathname === href
                    ? "bg-electricCyan text-darkBg"
                    : "hover:bg-surface"
                }`}
              >
                <Icon size={20} />
                {!collapsed && <span className="font-medium">{label}</span>}
              </Link>
            ))}
          </div>
        </div>

        {/* Studio Links */}
        <div>
          <span className={`text-xs font-semibold text-mutedPurple uppercase tracking-wider ${collapsed ? "opacity-0 w-0" : "opacity-100 w-auto"}`}>Studio</span>
          <div className="mt-2 space-y-1">
            {studioLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  pathname === href
                    ? "bg-electricCyan text-darkBg"
                    : "hover:bg-surface"
                }`}
              >
                <Icon size={20} />
                {!collapsed && <span className="font-medium">{label}</span>}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </aside>
  );
} 