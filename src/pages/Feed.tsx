
import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeedPost from "@/components/FeedPost";
import { useGlobalContext } from "@/context";
import { useShelfContext } from "@/components/contexts/ShelfContext";
import { useFeedContext } from "@/components/contexts/FeedContext";

const Feed = () => {

  const [activeTab, setActiveTab] = useState("forYou");

  const { feedPosts } = useFeedContext();
  
  
  
  const trendingBooks = [
    {
      cover: "https://images4.penguinrandomhouse.com/cover/9780593446119?w=400&auto=format&fit=crop",
      title: "Tell Me Everything: Oprah's Book Club",
      author: "Elizabeth Strout",
      rating: 5,
    },
    {
      cover: "https://images1.penguinrandomhouse.com/cover/9780593804148?w=400&auto=format&fit=crop",
      title: "One Day, Everyone Will Have Always Been Against This",
      author: "Omar El Akkad",
      rating: 5,
    },
    {
      cover: "https://images2.penguinrandomhouse.com/cover/9780593183359?w=400&auto=format&fit=crop",
      title: "The View From Lake Como",
      author: "Adriana Trigiani",
      rating: 4,
    },
  ];

  // Reading progress state
  const [goalBooks, setGoalBooks] = useState<number>(52);
  const [booksRead, setBooksRead] = useState<number>(18);
  const [showProgressModal, setShowProgressModal] = useState<boolean>(false);
  const [tmpGoal, setTmpGoal] = useState<number>(goalBooks);
  const [tmpRead, setTmpRead] = useState<number>(booksRead);

  const percentage = goalBooks > 0 ? Math.round((booksRead / goalBooks) * 100) : 0;
  const barWidth = `${Math.min(Math.max(percentage, 0), 100)}%`;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6">

            {/* Main Feed Column */}
            <div className="w-full">
              {/* Feed Tabs */}
              <div className="flex border-b mb-6">
                <button
                  onClick={() => setActiveTab("forYou")}
                  className={`px-4 py-2 font-medium ${
                    activeTab === "forYou"
                      ? "text-dewey-green border-b-2 border-dewey-green"
                      : "text-gray-600 hover:text-dewey-green"
                  }`}
                >
                  For You
                </button>

              </div>
              
              {/* Feed Posts */}
              <div className="flex">
                <div className="w-2/3 space-y-6">
                  {(!feedPosts || feedPosts.length === 0) ? (
                    <div className="p-8 text-center text-black bg-white rounded-lg shadow-sm">
                      <h3 className="text-xl font-medium mb-2">No current posts!</h3>
                      <p className="text-sm">Leave a review on some of your fav books!</p>
                    </div>
                  ) : (
                    feedPosts.map((post, index) => (
                      <FeedPost key={index} {...post} />
                    ))
                  )}
                </div>
                <div className="w-1/3 pl-6">
                  {/* Trending Books */}
                  <div className="card mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-serif text-xl font-medium">Trending This Month</h3>
                      <Link to="/searchpage?tab=trending" className="text-sm text-dewey-green hover:text-dewey-light-green">
                        See All
                      </Link>
                    </div>
                    <div className="space-y-4">
                      {trendingBooks.map((book, index) => (
                        <div key={index} className="flex items-center">
                          <img
                            src={book.cover}
                            alt={book.title}
                            className="w-16 h-20 object-cover rounded-md shadow-sm"
                          />
                          <div className="ml-3">
                            <h4 className="font-medium line-clamp-1">{book.title}</h4>
                            <p className="text-sm text-gray-600 mb-1">{book.author}</p>
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <span
                                  key={star}
                                  className={`text-xs ${
                                    star <= book.rating ? "text-dewey-green" : "text-gray-300"
                                  }`}
                                >
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Reading Challenges */}
                  <div className="card mb-6">
                    <h3 className="font-serif text-xl font-medium mb-4">Reading Challenge</h3>
                    <div className="bg-dewey-tan/30 rounded-lg p-4 mb-4">
                      <p className="font-medium mb-2">Goal number of books: {goalBooks}</p>
                      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                        <div
                          className="bg-dewey-green h-2.5 rounded-full"
                          style={{ width: barWidth }}
                        ></div>
                      </div>
                      <p className="text-sm text-gray-600">Total books read: {booksRead} ({percentage}%)</p>
                    </div>
                    <button
                      onClick={() => {
                        setTmpGoal(goalBooks);
                        setTmpRead(booksRead);
                        setShowProgressModal(true);
                      }}
                      className="text-dewey-green hover:text-dewey-light-green text-sm font-medium"
                    >
                      Update Progress
                    </button>
                  </div>
                  {/* Reading Lists */}
                  
                </div>
              </div>
            
          </div>
        </div>
      </main>
      {showProgressModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium mb-4">Update Reading Progress</h3>
            <div className="mb-4">
              <label className="block text-sm text-gray-700 mb-1">Goal number of books</label>
              <div className="flex items-center space-x-2">
                <button
                  className="px-3 py-1 border rounded"
                  onClick={() => setTmpGoal((g) => Math.max(1, g - 1))}
                >
                  -
                </button>
                <input
                  type="number"
                  value={tmpGoal}
                  onChange={(e) => setTmpGoal(Math.max(1, Number(e.target.value || 0)))}
                  className="w-24 px-2 py-1 border rounded text-center"
                />
                <button
                  className="px-3 py-1 border rounded"
                  onClick={() => setTmpGoal((g) => g + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm text-gray-700 mb-1">Total books read</label>
              <div className="flex items-center space-x-2">
                <button
                  className="px-3 py-1 border rounded"
                  onClick={() => setTmpRead((r) => Math.max(0, r - 1))}
                >
                  -
                </button>
                <input
                  type="number"
                  value={tmpRead}
                  onChange={(e) => setTmpRead(Math.max(0, Number(e.target.value || 0)))}
                  className="w-24 px-2 py-1 border rounded text-center"
                />
                <button
                  className="px-3 py-1 border rounded"
                  onClick={() => setTmpRead((r) => r + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <button
                className="px-4 py-2 bg-gray-200 rounded"
                onClick={() => setShowProgressModal(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-dewey-green text-white rounded"
                onClick={() => {
                  setGoalBooks(tmpGoal);
                  setBooksRead(tmpRead);
                  setShowProgressModal(false);
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
      
      <Footer />
    </div>
  );
};

export default Feed;
