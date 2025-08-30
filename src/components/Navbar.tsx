
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import bookmarkImg from "../images/bookmark.jpeg";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        "bg-white py-2"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img src={bookmarkImg} alt="Dewey Logo" className="h-10" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/searchpage"
              className="text-dewey-green px-3 py-2 transition-all duration-500 ease-out hover:bg-dewey-green hover:text-white hover:rounded-full"
            >
              Search
            </Link>
            <Link
              to="/feed"
              className="text-dewey-green px-3 py-2 transition-all duration-500 ease-out hover:bg-dewey-green hover:text-white hover:rounded-full"
            >
              Feed
            </Link>
            <Link
              to="/"
              className="text-dewey-green px-3 py-2 transition-all duration-500 ease-out hover:bg-dewey-green hover:text-white hover:rounded-full"
            >
              Profile
            </Link>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dewey-green p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-white absolute top-16 left-0 right-0 p-4 shadow-lg animate-fade-in">
            <div className="flex flex-col space-y-3">
              <Link
                to="/feed"
                className="text-dewey-green px-4 py-2 transition-all duration-500 ease-out hover:bg-dewey-green hover:text-white hover:rounded-full"
                onClick={() => setIsOpen(false)}
              >
                Feed
              </Link>
              <Link
                to="/"
                className="text-dewey-green px-4 py-2 transition-all duration-500 ease-out hover:bg-dewey-green hover:text-white hover:rounded-full"
                onClick={() => setIsOpen(false)}
              >
                Profile
              </Link>
              <Link
                to="/about"
                className="text-gray-600 px-4 py-2 transition-all duration-500 ease-out hover:text-dewey-green hover:rounded-full"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
