"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/public/Logo-icon.png";
import menuDot from "@/public/Menu-dot.svg";
import { usePathname } from "next/navigation";

type NavLink = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Episodes",
    href: "/pages/Episodes",
    dropdown: [
      { label: "Latest Episodes", href: "/pages/Episodes/LatestEpisodes" },
      { label: "Favorite Episodes", href: "/pages/Episodes/FavoriteEpisode" },
      { label: "Episodes Details", href: "/pages/Episodes/2" },
    ]
  },
  { label: "Blogs", href: "/pages/Blogs"},

  {label: "Pages",
    href: "/pages/About",
    dropdown: [
      { label: "About", href: "/pages/About" },
      { label: "Host Profiles", href: "/pages/HostProfile" },
      { label: "Pricing", href: "/pages/Pricing" },
      { label: "Faq's", href: "/pages/Faqs" },
      { label: "Contact Us", href: "/pages/Contact" },
      { label: "Page404", href: "/pages/not-found" },
    ]
  },
  
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();

  const togggleDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  return (
    <>
      {/* Navbar */}
      <div
        className={`px-[8%] lg:px-[16%] fixed top-0 left-0 w-full z-50 navbar transition-all duration-300 ${scrolled ? "bg-black/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}
      >
        <div className="flex justify-between items-center gap-5 py-3">
          <div className="flex items-center gap-8">
            <Link href="/">
              <div className="flex items-center gap-2 overflow-hidden">
                <Image src={Logo} alt="Logo" className="object-cover w-8 h-8" />
                <h1 className="MetalMania text-4xl tracking-wider">
                  Wave<span className="text-(--prim)">Cast</span>
                </h1>
              </div>
            </Link>
          </div>
          <div className="hidden lg:flex items-center gap-3">
            <nav className="hidden lg:flex space-x-6 menu-link relative z-40">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.label} className="relative group">
                    <Link
                      href={link.href}
                      className={`flex Circular-front text-lg font-medium
                        ${
                          pathname === link.href
                            ? "text-white underline font-semibold"
                            : "text-white"
                        }items-center gap-1 hover:text-(--prim)`}
                    >
                      {link.label}{" "}
                      <Image
                        src={menuDot}
                        alt="MenuDot"
                        className="invert brightness-100 grayscale"
                      />
                    </Link>

                    <div className="absolute left-0 top-full hidden group-hover:block bg-(--gray-color) shadow-xl p-2 rounded-lg min-w-50">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className={`block px-4 py-1 rounded-md font-medium 
                          text-lg ${pathname === item.href ? "text-white underline font-semibold" : "text-white"} hover:text-(--prim) hover:translate-x-1 transition-all duration-200`}
                        >
                          <Image
                            src={menuDot}
                            alt="MenuDot"
                            className="invert brightness-0"
                          />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`flex gap-2 text-lg font-medium
                        ${
                          pathname === link.href
                            ? "text-white font-semibold"
                            : "text-white"
                        } hover:text-(--prim)`}
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>
          </div>
          <div></div>
        </div>
      </div>
    </>
  );
}
