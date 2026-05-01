"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/public/Logo-icon.png";
import { usePathname } from "next/navigation";

type NavLink = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};

const navLinks: NavLink[] = [
  { label: "Accueil", href: "/" },
  {
    label: "Épisodes",
    href: "/pages/Episodes",
    dropdown: [
      { label: "Derniers Épisodes", href: "/pages/Episodes/LatestEpisodes" },
      { label: "Épisodes Favoris", href: "/pages/Episodes/FavoriteEpisode" },
      { label: "Détails des Épisodes", href: "/pages/Episodes/2" },
    ],
  },
  { label: "Blogs", href: "/pages/Blogs" },

  {
    label: "Pages",
    href: "/pages/About",
    dropdown: [
      { label: "À propos", href: "/pages/About" },
      { label: "Profils Animateurs", href: "/pages/HostProfile" },
      { label: "Plans Tarifaires", href: "/pages/Pricing" },
      { label: "FAQs", href: "/pages/Faqs" },
      { label: "Nous Contacter", href: "/pages/Contact" },
      { label: "Page 404", href: "/pages/not-found" },
    ],
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pathname = usePathname();

  const toggleDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  // Fenêtre de connexion et d’inscription
  const [showModal, setShowModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="px-[8%] lg:px-[16%]">
        <div className="flex justify-between items-center h-18">
          {/* ================= LOGO ================= */}
          <Link href="/" className="flex items-center gap-2">
            <Image src={Logo} alt="WaveCast Logo" className="w-8 h-8" />
            <h1 className="MetalMania text-4xl tracking-wider text-white">
              Stream<span className="text-(--prim)">Dco</span>
            </h1>
          </Link>

          {/* ================= DESKTOP NAV ================= */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label} className="relative group">
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 text-lg font-medium transition ${
                      pathname === link.href
                        ? "text-white font-semibold"
                        : "text-white/80 hover:text-(--prim)"
                    }`}
                  >
                    {link.label}
                    <span className="text-xs">▾</span>
                  </Link>

                  {/* Dropdown Desktop */}
                  <div className="absolute left-0 top-full hidden group-hover:block bg-(--gray-color) backdrop-blur-md shadow-xl rounded-xl p-4 min-w-50">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block py-2 text-white/80 hover:text-(--prim) transition"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-lg font-medium transition ${
                    pathname === link.href
                      ? "text-white font-semibold"
                      : "text-white/80 hover:text-(--prim)"
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          {/* ================= RIGHT SECTION ================= */}
          <div className="flex items-center gap-4">
            {/* Buttons Desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                className="btn btn-1 px-5 py-2 rounded-full border border-white/20 text-white hover:bg-white/10 transition"
                onClick={() => {
                  setIsLogin(true);
                  setShowModal(true);
                }}
              >
                Connexion
              </button>
              <button
                className="btn btn-2 px-5 py-2 rounded-full bg-(--prim) text-black font-medium hover:opacity-90 transition"
                onClick={() => {
                  setIsLogin(false);
                  setShowModal(true);
                }}
              >
                S'inscrire
              </button>
            </div>

            {/* Burger Mobile */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden flex flex-col gap-1"
            >
              <span
                className={`w-6 h-0.5 bg-white transition ${
                  open ? "rotate-45 translate-y-1.5" : ""
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-white transition ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-white transition ${
                  open ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`lg:hidden fixed top-18 left-0 w-full transition-all duration-300 ${
          open
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-4"
        }`}
      >
        <div className="mx-[5%] bg-(--body) rounded-2xl shadow-2xl border border-white/10 p-6">
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label}>
                  <button
                    onClick={() => toggleDropdown(link.label)}
                    className="flex justify-between items-center w-full text-white text-lg"
                  >
                    {link.label}
                    <span
                      className={`transition ${
                        openDropdown === link.label
                          ? "rotate-90 text-(--prim)"
                          : ""
                      }`}
                    >
                      ›
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openDropdown === link.label ? "max-h-40 mt-2" : "max-h-0"
                    }`}
                  >
                    <div className="flex flex-col gap-2 pl-4">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="text-white/70 hover:text-(--prim) transition"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-white text-lg hover:text-(--prim) transition"
                >
                  {link.label}
                </Link>
              ),
            )}

            {/* Mobile Buttons */}
            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
              <button
                className="w-full py-2 rounded-full border border-white/20 text-white"
                onClick={() => {
                  setIsLogin(true);
                  setShowModal(true);
                  setOpen(false);
                }}
              >
                Connexion
              </button>
              <button
                className="w-full py-2 rounded-full bg-(--prim) text-black font-medium"
                onClick={() => {
                  setIsLogin(false);
                  setShowModal(true);
                  setOpen(false);
                }}
              >
                S'inscrire
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* connexion && inscription modal */}
      {showModal && (
        <div className="fixed inset-0 w-full flex items-center justify-center z-50a bg-black/80 backdrop-blur-sm">
          <div className="relative bg-[#2D333C] border border-white/10 rounded-3xl p-10 w-112.5 md:w-125 shadow-2xl animate-fadeIn">
            {/* fermeture */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-4xl cursor-pointer text-white hover:text-(--prim) transition-all"
            >
              ✕
            </button>

            {/* titre */}
            <h2 className="text-3xl font-semibold mb-8 text-white">
              {isLogin ? "Connexion à votre compte" : "Créez votre compte"}
            </h2>

            {/* formulaire */}
            <form className="flex flex-col gap-4">
              {!isLogin && (
                <input
                  type="text"
                  placeholder="Nom d'utilisateur"
                  className="w-full bg-gray-800 border-white/10 text-white px-4 py-3 focus:outline-none rounded-xl focus:border-(--prim) transition-all"
                  required
                />
              )}
              <input
                type="email"
                placeholder="Adresse e-mail"
                className="w-full bg-gray-800 border-white/10 text-white px-4 py-3 focus:outline-none rounded-xl focus:border-(--prim) transition-all"
                required
              />
              <input
                type="password"
                placeholder="Mot de passe"
                className="w-full bg-gray-800 border-white/10 text-white px-4 py-3 focus:outline-none rounded-xl focus:border-(--prim) transition-all"
                required
              />

              {/* button de connexion/inscription */}
              <button
                type="submit"
                className="w-full mt-3 py-3 rounded-xl bg-(--prim) text-black font-semibold hover:bg-orange-300 transition-all cursor-pointer"
              >
                {isLogin ? "Se connecter" : "S'inscrire"}
              </button>
            </form>

              {/* bascule entre connexion et inscription */}
              <p className="text-center text-sm mt-4 text-white/70">
                {isLogin
                  ? "Vous n'avez pas de compte ? "
                  : "Vous avez déjà un compte ? "}
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-(--prim) hover:underline cursor-pointer"
                >
                  {isLogin ? "S'inscrire" : "Se connecter"}
                </button>
              </p>

              {/* footer */}
              
              <p className="text-center text-xm pt-4 mt-6 text-white/50 border-t border-white/10">
                En vous inscrivant à <strong>StreamDCO</strong>, vous acceptez nos {''}
                <Link href="/" className="text-(--prim) hover:underline">
                  conditions d'utilisation
                </Link>
                et notre <Link href="/" className="text-(--prim) hover:underline">
                  politique de confidentialité
                </Link>.
              </p>
          </div>
        </div>
      )}
    </header>
  );
}
