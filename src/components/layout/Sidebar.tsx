"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaHome, FaUsers, FaMusic, FaCompactDisc, FaInfoCircle, FaTachometerAlt, FaList, FaRecordVinyl } from "react-icons/fa";
import { useAppStore } from "@/lib/store";
import PlaylistDrawer from "@/components/player/PlaylistDrawer";

export default function Sidebar() {
  const [mounted, setMounted] = useState(false);
  const { isPlaylistDrawerOpen, setIsPlaylistDrawerOpen, isSidebarCollapsed } = useAppStore();
  useEffect(() => setMounted(true), []);
  const pathname = usePathname();

  const publicLinks = [
    { href: "/", label: "Home", icon: FaHome },
    { href: "/artists", label: "Artists", icon: FaUsers },
    { href: "/albums", label: "Albums", icon: FaRecordVinyl },
    { href: "/catalog", label: "Catalog", icon: FaMusic },
    { href: "/releases", label: "Releases", icon: FaCompactDisc },
    { href: "/playlist", label: "Playlist", icon: FaList },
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
      className={`h-screen bg-darkBg text-warmGray flex flex-col transition-all duration-300 ${isSidebarCollapsed ? "w-20" : "w-64"}`}
      style={isSidebarCollapsed ? { minWidth: '55px' } : undefined}
    >
      {/* Header */}
      <div className="p-4 border-b border-mutedPurple relative">
        {isSidebarCollapsed ? (
          <div className="w-full flex justify-center">
            <Image src="/icon.png" alt="Echo404 Studios" width={150} height={54} className="object-contain" />
          </div>
        ) : (
          <div className="w-full">
            <Image src="/logo.png" alt="Echo404 Studios" width={220} height={80} className="object-contain" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-6">
        {/* Public Links */}
        <div>
          <span className={`text-xs font-semibold text-mutedPurple uppercase tracking-wider ${isSidebarCollapsed ? "opacity-0 w-0" : "opacity-100 w-auto"}`}>Public</span>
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
                {!isSidebarCollapsed && <span className="font-medium">{label}</span>}
              </Link>
            ))}
          </div>
        </div>

        {/* Studio Links */}
        <div>
          <span className={`text-xs font-semibold text-mutedPurple uppercase tracking-wider ${isSidebarCollapsed ? "opacity-0 w-0" : "opacity-100 w-auto"}`}>Studio</span>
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
                {!isSidebarCollapsed && <span className="font-medium">{label}</span>}
              </Link>
            ))}
          </div>
        </div>
      </nav>
      <PlaylistDrawer isOpen={isPlaylistDrawerOpen} onClose={() => setIsPlaylistDrawerOpen(false)} />
    </aside>
  );
} 