import { useState, useEffect } from "react";
import api from "../utils/api";
import { Card, Button, Badge } from "flowbite-react";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await api.get("/books");
        setBooks(response.data);
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
        <p className="text-primary-500 font-medium animate-pulse">
          Fetching latest books...
        </p>
      </div>
    );

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-primary-900 text-white py-16 px-8 md:px-12 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-900 opacity-90"></div>
        <div className="relative z-10 max-w-2xl">
          <Badge
            color="info"
            className="mb-4 inline-block px-3 py-1 bg-primary-400 text-white border-none rounded-full"
          >
            New Season Arrival
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tight">
            Read Your Way To <span className="text-primary-200">The Top</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-50 mb-10 leading-relaxed">
            Discover a curated collection of thousands of books from
            world-renowned authors and independent publishers.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn-secondary px-8 py-3 rounded-full text-lg font-bold">
              Shop Now
            </button>
            <button className="bg-transparent border-2 border-white/30 hover:bg-white/10 px-8 py-3 rounded-full text-lg font-bold transition-all">
              Learn More
            </button>
          </div>
        </div>
        <div className="hidden lg:block absolute right-0 bottom-0 top-0 w-1/3 bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale contrast-125 opacity-20"></div>
      </section>

      {/* Book Grid */}
      <div>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              Discover Books
            </h2>
            <p className="text-gray-500 mt-1">
              Handpicked books for your curious mind.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {books.map((book) => (
            <div
              key={book.id}
              className="group flex flex-col h-full bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={
                    book.image ||
                    "https://images.unsplash.com/photo-1543005187-9f4c4b7aebd7?auto=format&fit=crop&q=80&w=400&h=600"
                  }
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="p-3 bg-white rounded-full shadow-lg hover:scale-110 transition-transform">
                    <svg
                      className="w-5 h-5 text-primary-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c3.478 0 6.955 1.705 9.542 5l-1.373 1.832M12 19c-3.478 0-6.955-1.705-9.542-5"
                      />
                    </svg>
                  </button>
                  <button className="p-3 bg-primary-500 rounded-full shadow-lg hover:scale-110 transition-transform">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  </button>
                </div>
                <Badge className="absolute top-3 left-3 bg-primary-500/90 text-white border-none shadow-sm">
                  {book.genre?.name}
                </Badge>
              </div>

              <div className="p-5 flex-grow flex flex-col">
                <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-1">
                  {book.author?.name}
                </p>
                <h3 className="text-lg font-black text-gray-900 line-clamp-1 mb-2 group-hover:text-primary-600 transition-colors">
                  {book.title}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">
                  {book.description ||
                    "Discover this amazing literary piece part of our exclusive collection."}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                  <span className="text-2xl font-black text-primary-500 tracking-tighter">
                    Rp {(parseFloat(book.price) * 1000).toLocaleString("id-ID")}
                  </span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">
                    Stock: {book.stock}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {books.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <svg
              className="w-16 h-16 text-gray-300 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            <p className="text-xl font-medium text-gray-500">
              No books found in our library yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
