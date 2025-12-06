"use client"
import { useState } from "react";
import {
  Menu,
  X,
  Search,
  Phone,
  Heart,
  User,
  ShoppingCart,
  ChevronDown,
} from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white shadow-lg">
        <div className="max-w-[90rem] mx-auto px-2">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Left: Hamburger + Logo */}
            <div className="flex items-center gap-2">
              {/* Hamburger Button */}
              <button
                onClick={() => setIsOpen(true)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <Menu className="w-7 h-7 text-blue-700" />
              </button>

              {/* Logo */}
              <a href="/" className="flex items-center">
                <img
                  src="https://res.cloudinary.com/duncu6k7b/image/upload/v1759318099/nj7xpcor7944mvchpqwk.png"
                  alt="BAOFENG Logo"
                  className="h-10 md:h-5 w-auto"
                />
              </a>
            </div>

            {/* Desktop Search */}
            <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search Products..."
                  className="w-full px-5 py-3 pl-12 rounded-full border border-gray-300 focus:outline-none focus:border-blue-600 shadow-sm"
                />
                <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-1">
              {/* Phone - Hidden on small screens */}
              <a
                href="tel:+919084074524"
                className="hidden md:flex items-center gap-2 text-gray-700 hover:text-blue-600"
              >
                <Phone className="w-5 h-5" />
                <span className="font-medium">+91-9084074524</span>
              </a>

              <button className="relative p-2 hover:bg-gray-100 rounded-full">
                <Heart className="w-6 h-6" />
              </button>
              <button className="relative p-2 hover:bg-gray-100 rounded-full">
                <User className="w-6 h-6" />
              </button>
              <button className="relative p-2 hover:bg-gray-100 rounded-full">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="lg:hidden pb-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search Products..."
                className="w-full px-4 py-3 pl-12 rounded-full border border-gray-300 focus:outline-none focus:border-blue-600"
              />
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Menu - Opens from Left */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0  bg-opacity-60"
            onClick={() => setIsOpen(false)}
          />

          {/* Sidebar */}
          <div className="relative w-80 bg-white shadow-2xl flex flex-col">
            {/* Header */}
            <div
              className=" text-white p-5 flex items-center justify-between "
              style={{ backgroundColor: "#0066b3" }}
            >
              <h2 className="text-xl font-bold">Shop by Category</h2>
              <button onClick={() => setIsOpen(false)}>
                <X className="w-8 h-8" />
              </button>
            </div>

            {/* Scrollable Menu */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-3"
              style={{ backgroundColor: "#0066b3" }}
            >
              {/* Walkie Talkie */}
              <Collapsible title="Walkie Talkie">
                <MenuItem title="License Free" href="/category/license-free" />
                <MenuItem title="UV Series" href="/category/uv-series" />
                <SubCollapsible title="GT Series">
                  <SubMenuItem
                    title="Cables"
                    href="/product/category/9/cable"
                  />
                  <SubMenuItem title="Antennas" href="/category/antennas" />
                  <SubMenuItem title="Earphones" href="/category/earphones" />
                </SubCollapsible>
                <MenuItem
                  title="Licence Radios"
                  href="/category/licensed-radios"
                />
              </Collapsible>

              {/* Accessories */}
              <Collapsible title="Accessories">
                <MenuItem title="Microphones" href="/accessories/microphones" />
                <MenuItem title="Battery" href="/accessories/battery" />
                <MenuItem title="Charger" href="/accessories/charger" />
              </Collapsible>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Reusable Components
function Collapsible({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-5 py-4 flex items-center justify-between transition text-white border-1"  style={{ backgroundColor: "#0066b3" }}
      >
        <span className="font-bold text-lg flex items-center gap-3">
          <span role="img" aria-label="radio">
            Radio
          </span>{" "}
          {title}
        </span>
        <ChevronDown
          className={`w-5 h-5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <div className="border-t border-gray-200">{children}</div>}
    </div>
  );
}

function MenuItem({ title, href }) {
  return (
    <a
      href={href}
      className="block px-8 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition flex items-center gap-3 border-b border-gray-100 last:border-0"
    >
      <span>→</span> {title}
    </a>
  );
}

function SubCollapsible({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-8 py-3 text-gray-700 hover:bg-blue-50 transition flex items-center justify-between border-b border-gray-100"
      >
        <span className="flex items-center gap-3">
          <span>→</span> {title}
        </span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <div className="bg-gray-100">{children}</div>}
    </div>
  );
}

function SubMenuItem({ title, href }) {
  return (
    <a
      href={href}
      className="block px-12 py-2.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition text-sm pl-14"
    >
      ↳ {title}
    </a>
  );
}
