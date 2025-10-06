import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-50 shadow-sm py-3 fixed top-0 left-0 w-full z-50">
  <div className="container mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <ShoppingCart className="text-green-600 w-6 h-6" />
          <span className="font-bold text-lg">fresh cart</span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-6 font-medium text-sm text-gray-700">
          <li>
            <NavLink to="/" className="hover:text-green-600">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className="hover:text-green-600">
              Cart
            </NavLink>
          </li>
          <li>
            <NavLink to="/wishlist" className="hover:text-green-600">
              Wish List
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" className="hover:text-green-600">
              Products
            </NavLink>
          </li>
          <li>
            <NavLink to="/categories" className="hover:text-green-600">
              Categories
            </NavLink>
          </li>
          <li>
            <NavLink to="/brands" className="hover:text-green-600">
              Brands
            </NavLink>
          </li>
        </ul>

        {/* Cart + Logout */}
        <div className="hidden md:flex items-center gap-4">
          <div className="relative">
            <i class="fa-solid fa-cart-shopping"></i>   
            <ShoppingCart className="text-green-600 w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              
            </span>
          </div>
          <button className="text-sm text-gray-600 hover:text-green-600">
            Log Out
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 border-t border-gray-200 mt-2">
          <ul className="flex flex-col gap-4 p-4 font-medium text-gray-700">
            <li>
              <NavLink to="/" className="hover:text-green-600" onClick={() => setIsOpen(false)}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" className="hover:text-green-600" onClick={() => setIsOpen(false)}>
                Cart
              </NavLink>
            </li>
            <li>
              <NavLink to="/wishlist" className="hover:text-green-600" onClick={() => setIsOpen(false)}>
                Wish List
              </NavLink>
            </li>
            <li>
              <NavLink to="/products" className="hover:text-green-600" onClick={() => setIsOpen(false)}>
                Products
              </NavLink>
            </li>
            <li>
              <NavLink to="/categories" className="hover:text-green-600" onClick={() => setIsOpen(false)}>
                Categories
              </NavLink>
            </li>
            <li>
              <NavLink to="/brands" className="hover:text-green-600" onClick={() => setIsOpen(false)}>
                Brands
              </NavLink>
            </li>
            <li className="flex items-center gap-2">
              <div className="relative">
                <ShoppingCart className="text-green-600 w-6 h-6" />
                <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  
                </span>
              </div>
              <button className="text-sm text-gray-600 hover:text-green-600">
                Log Out
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

