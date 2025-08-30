import { useShelfContext } from "@/components/contexts/ShelfContext";
import { useState } from "react";
import { Book, Bookmark, Heart, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookCard from "@/components/BookCard";
import pfp from "../images/pfp.png";
import { useRatingContext } from "@/components/contexts/RatingContext";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("shelves");
  const {recentlyRead, isOnShelf, addToShelf, removeFromShelf} = useShelfContext();
  const {ratings, pendingInsert} = useRatingContext();
  const [showAllTopBooks, setShowAllTopBooks] = useState(false);


  const topBooks = [];
  ["love", "like", "hate"].forEach((category) => {
    const sorted = Object.values(ratings)
      .filter((r) => r.category === category)
      .sort((a, b) => a.position - b.position);

    topBooks.push(...sorted);
  });

  const displayedBooks = showAllTopBooks ? topBooks : topBooks.slice(0, 5);

  const ViewAllSorted = () => {
    return(
    <div>
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {displayedBooks.map((rating, index) => (
          <div key={rating.book.id} className="relative">
            <span className="absolute -top-2 -left-2 bg-dewey-green text-white text-xs px-2 py-1 rounded-full z-10">
              #{index + 1}
            </span>
            <BookCard
              id={rating.book.id}
              cover={rating.book.cover}
              title={rating.book.title}
              author={rating.book.author}
              rating={rating.position}
              liked={false}
              isOnShelf={isOnShelf(rating.book.title)}
              onToggleShelf={() =>
                isOnShelf(rating.book.title)
                  ? removeFromShelf(rating.book.title)
                  : addToShelf(rating.book)
              }
            />
          </div>
        ))}
        </div>
    </div>
    )
  };

  const dnfBooks = Object.values(ratings)
    .filter(r => r.category === "dnf")
    .map(r => r.book);

  const userData = {
    username: "spark_is_cool",
    name: "Shrishti Roy",
    bio: "I like to read I guess. I'm not a suck up but Spark is so fun and cool 🔥🔥",
    image: pfp,
    booksRead: displayedBooks.length + dnfBooks.length,
    booksRated: displayedBooks.length,
    favoriteGenres: ["Thriller", "Mystery", "Sci-Fi", "Horror"],
  };
  

  

  const [nextReadShelf, setNextRead] = useState([recentlyRead]);
  const handleAddToShelf = (book) => {
    setNextRead((prev) => [{ ...book, rating: 0, liked: false }, ...prev]);
  };
  const [popupVisible, setPopupVisible] = useState({});
  const [bookLists, setBookLists] = useState<any[]>([
    {
      name: "Didn't Finish",
      count: dnfBooks.length,
      books: dnfBooks,
    },
  ]);

  const [showCreateListModal, setShowCreateListModal] = useState(false);
  const [newListTitle, setNewListTitle] = useState("");
  const [modalSearchQuery, setModalSearchQuery] = useState("");
  const [modalSearchResults, setModalSearchResults] = useState<any[]>([]);
  const [selectedBooks, setSelectedBooks] = useState<any[]>([]);

  const searchModalBooks = async (q: string) => {
    if (!q || q.trim().length === 0) {
      setModalSearchResults([]);
      return;
    }

    try {
      const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=12`);
      const data = await res.json();
      const items = (data.docs || []).map((doc: any) => ({
        id: doc.key ? String(doc.key).replace("/works/", "") : doc.cover_edition_key || doc.key,
        cover: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : "/images/cover_not_found.jpg",
        title: doc.title,
        author: doc.author_name ? doc.author_name.join(", ") : "Unknown",
      }));
      setModalSearchResults(items);
    } catch (e) {
      setModalSearchResults([]);
    }
  };

  const toggleSelectBook = (book: any) => {
    setSelectedBooks((prev) => {
      const exists = prev.find((b) => b.id === book.id);
      if (exists) return prev.filter((b) => b.id !== book.id);
      return [book, ...prev];
    });
  };

  const createNewList = () => {
    if (!newListTitle.trim()) return;
    const newList = {
      name: newListTitle.trim(),
      count: selectedBooks.length,
      books: selectedBooks,
    };
    setBookLists((prev) => [newList, ...prev]);
    setNewListTitle("");
    setModalSearchQuery("");
    setModalSearchResults([]);
    setSelectedBooks([]);
    setShowCreateListModal(false);
  };

  

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          {/* Profile Header */}
          <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
            <div className="flex flex-col md:flex-row items-start">
              {/* Profile Picture */}
              <div className="relative mb-6 md:mb-0 mr-0 md:mr-8">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-dewey-green">
                  <img
                    src={userData.image}
                    alt={userData.username}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Profile Info */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                  <div>
                    <h1 className="font-serif text-2xl md:text-3xl font-bold">{userData.name}</h1>
                    <p className="text-gray-600">@{userData.username}</p>
                  </div>
                  
                
                </div>
                
                <p className="text-gray-700 mb-4">{userData.bio}</p>
                
                {/* Stats */}
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center">
                    <Book className="text-dewey-green mr-2" size={18} />
                    <span className="text-gray-700">
                      <span className="font-medium">{userData.booksRead}</span> Books Read
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Star className="text-dewey-green mr-2" size={18} />
                    <span className="text-gray-700">
                      <span className="font-medium">{userData.booksRated}</span> Rated
                    </span>
                  </div>
                  
                </div>
              </div>
            </div>
            
            {/* Favorite Genres */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-medium mb-3">Favorite Genres</h3>
              <div className="flex flex-wrap gap-2">
                {userData.favoriteGenres.map((genre) => (
                  <span
                    key={genre}
                    className="bg-dewey-tan px-3 py-1 rounded-full text-dewey-green text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          
          {/* Profile Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <div className="flex flex-wrap -mb-px">
              <button
                onClick={() => setActiveTab("shelves")}
                className={`inline-block px-4 py-2 border-b-2 font-medium ${
                  activeTab === "shelves"
                    ? "border-dewey-green text-dewey-green"
                    : "border-transparent text-gray-500 hover:text-dewey-green"
                }`}
              >
                Bookshelves
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`inline-block px-4 py-2 border-b-2 font-medium ${
                  activeTab === "reviews"
                    ? "border-dewey-green text-dewey-green"
                    : "border-transparent text-gray-500 hover:text-dewey-green"
                }`}
              >
                Reviews
              </button>
              
            </div>
          </div>
          
          {/* Tab Content */}
          <div>
            {activeTab === "shelves" && (
              <div>
              <div className="mb-10">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-serif text-2xl font-bold">Your Top Books</h2>
                  <button
                    className="text-dewey-green hover:text-dewey-light-green text-sm font-medium"
                    onClick={() => setShowAllTopBooks((prev) => (!prev))}
                  >
                    {showAllTopBooks ? "Show Only Top 5" : "View All"}
                  </button>
                </div>
                <ViewAllSorted />
              
                  
              </div>



                {/* Your Next Read */}
                <div className="mb-10">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="font-serif text-2xl font-bold">Your Next Read</h2>
                    <button className="text-dewey-green hover:text-dewey-light-green text-sm font-medium">
                      View All
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {recentlyRead.map((book, index) => (
                      <BookCard
                        key={index}
                        id = {book.id}
                        cover={book.cover}
                        title={book.title}
                        author={book.author}
                        rating={book.rating}
                        liked={book.liked}
                        isOnShelf={isOnShelf(book.title)}
                        onToggleShelf={() =>
                          isOnShelf(book.title)
                            ? removeFromShelf(book.title)
                            : addToShelf(book)
                        }
                      />
                    ))}
                  </div>
                </div>
                
                
                {/* Book Lists */}
                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4">My Lists</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {bookLists.map((list, index) => (
                      <div key={index} className="card">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="font-serif text-xl font-medium">{list.name}</h3>
                          <span className="text-gray-500 text-sm">{list.count} books</span>
                        </div>
                        <div className="flex mb-4">
                          {list.books.slice(0, 5).map((book, i) => (
                            <img
                              key={i}
                              src={book.cover}
                              alt={book.title}
                              className="w-20 h-28 object-cover rounded-md shadow-md mr-3 last:mr-0"
                            />
                          ))}
                        <button
                          className="text-sm font-medium text-dewey-green hover:text-dewey-light-green transition-colors"
                          onClick={() => {
                            setPopupVisible((prev) => ({
                              ...prev,
                              [index]: !prev[index],
                            }));
                          }}
                        >
                          View List
                        </button>
                        {popupVisible[index] && (
                          <div
                            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
                          >
                            <div className="bg-white rounded-lg shadow-lg p-6 w-11/12 max-w-md">
                              <h3 className="font-serif text-xl font-medium mb-4">{list.name}</h3>
                              <div className="grid grid-cols-1 gap-4">
                                {list.books.map((book, i) => (
                                  <div key={i} className="flex items-center">
                                    <img
                                      src={book.cover}
                                      alt={book.title}
                                      className="w-12 h-16 object-cover rounded-md shadow-md mr-3"
                                    />
                                    <div>
                                      <h4 className="font-medium">{book.title}</h4>
                                      <p className="text-sm text-gray-600">{book.author}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                              <button
                                className="mt-4 btn-secondary w-full"
                                onClick={() => {
                                  setPopupVisible((prev) => ({
                                    ...prev,
                                    [index]: false,
                                  }));
                                }}
                              >
                                Close
                              </button>
                            </div>
                          </div>
                        )}
                        </div>
                      </div>
                    ))}
                    <div className="card flex flex-col items-center justify-center text-center h-48">
                      <div className="bg-dewey-tan/50 rounded-full p-3 mb-3">
                        <Bookmark className="text-dewey-green" />
                      </div>
                      <h3 className="font-serif text-xl font-medium mb-2">Create a New List</h3>
                      <p className="text-gray-600 mb-4">
                        Organize your books into custom lists
                      </p>
                      <button className="btn-secondary" onClick={() => setShowCreateListModal(true)}>Create List</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === "reviews" && (
              <div className="">
                <h2 className="font-serif text-2xl font-bold mb-4">Your Reviews</h2>
                <div className="grid grid-cols-1 gap-4">
                  {Object.values(ratings).filter(r => r.category !== 'dnf').length === 0 ? (
                    <div className="text-center py-12">
                      <div className="mb-6">
                        <Star className="w-16 h-16 mx-auto text-dewey-green" />
                      </div>
                      <h2 className="font-serif text-2xl font-bold mb-2">No Reviews Yet</h2>
                      <p className="text-gray-600 mb-6 max-w-md mx-auto">
                        Share your thoughts on the books you've read to help others discover great reads!
                      </p>
                      <button className="btn-primary">Write a Review</button>
                    </div>
                  ) : (
                    Object.values(ratings).filter(r => r.category !== 'dnf').map((r) => (
                      <div key={r.book.id} className="card p-4">
                        <div className="flex items-start">
                          <img src={r.book.cover} alt={r.book.title} className="w-16 h-20 object-cover rounded-md mr-4" />
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-medium">{r.book.title}</h3>
                                <p className="text-sm text-gray-600">{r.book.author}</p>
                              </div>
                              <div className="text-sm text-gray-500">{r.stars ? `${r.stars}/5` : ''}</div>
                            </div>
                            <p className="mt-2 text-gray-700">{r.review || <span className="italic text-gray-400">No review text provided.</span>}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
            
            {activeTab === "activity" && (
              <div className="text-center py-12">
                <div className="mb-6">
                  <Heart className="w-16 h-16 mx-auto text-dewey-green" />
                </div>
                <h2 className="font-serif text-2xl font-bold mb-2">Activity Feed Coming Soon</h2>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  We're working on making it easier to see what your friends are reading and reviewing!
                </p>
                <button className="btn-primary">Find Friends</button>
              </div>
            )}
          </div>
        </div>
      </main>
      
      {showCreateListModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-3xl">
            <h3 className="text-xl font-medium mb-4">Create New List</h3>
            <div className="mb-3">
              <label className="block text-sm text-gray-700 mb-1">List Title</label>
              <input
                value={newListTitle}
                onChange={(e) => setNewListTitle(e.target.value)}
                className="w-full border px-3 py-2 rounded"
                placeholder="e.g. Book Club"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm text-gray-700 mb-1">Search books to add</label>
              <div className="flex gap-2">
                <input
                  value={modalSearchQuery}
                  onChange={(e) => { setModalSearchQuery(e.target.value); searchModalBooks(e.target.value); }}
                  className="flex-1 border px-3 py-2 rounded"
                  placeholder="Search Open Library"
                />
                <button
                  className="px-4 py-2 bg-dewey-green text-white rounded"
                  onClick={() => searchModalBooks(modalSearchQuery)}
                >
                  Search
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-3 max-h-48 overflow-auto">
                {modalSearchResults.map((b) => (
                  <div key={b.id} className={`p-2 border rounded cursor-pointer ${selectedBooks.find(s => s.id === b.id) ? 'bg-dewey-lightest-green' : ''}`} onClick={() => toggleSelectBook(b)}>
                    <img src={b.cover} alt={b.title} className="w-full h-28 object-cover mb-2 rounded" />
                    <div className="text-xs font-medium line-clamp-2">{b.title}</div>
                    <div className="text-xs text-gray-500">{b.author}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button className="px-4 py-2 border rounded" onClick={() => setShowCreateListModal(false)}>Cancel</button>
              <button className="px-4 py-2 bg-dewey-green text-white rounded" onClick={createNewList}>Save List</button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default Profile;
