import bookmarkImg from "../images/bookmark.jpeg";
import { useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const [email, setEmail] = useState("");
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup for:", email);
    setEmail("");
    alert("Thanks for signing up for our newsletter!");
  };

  return (
    <footer className="bg-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <img
                src={bookmarkImg}
                alt="Bookmark Logo"
                className="h-10"
              />
              <span className="text-dewey-green font-serif font-medium text-2xl ml-2">
                bookmark
              </span>
            </div>
            <p className="text-gray-600 mb-6">
              Uncover your next unforgettable read with our personalized recommendations
              and vibrant reading community.
            </p>
            
          </div>
          
          <div>
            <h3 className="font-serif text-xl mb-4">Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-600 hover:text-dewey-green transition-colors">
                  Your Shelf
                </Link>
              </li>
              <li>
                <Link to="/feed" className="text-gray-600 hover:text-dewey-green transition-colors">
                  Feed
                </Link>
              </li>
              <li>
                <Link to="/" className="text-gray-600 hover:text-dewey-green transition-colors">
                  Profile
                </Link>
              </li>
              <li>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-serif text-xl mb-4">Newsletter</h3>
            <p className="text-gray-600 mb-4">
              Stay updated with bookmark's latest book recommendations and features.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-dewey-green focus:border-dewey-green"
                />
                <button type="submit" className="btn-primary whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
        
        
      </div>
    </footer>
  );
};

export default Footer;
