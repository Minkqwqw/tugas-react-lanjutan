import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, Button, Badge } from 'flowbite-react';

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios.get('/books');
        setBooks(response.data);
      } catch (error) {
        console.error('Error fetching books:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  if (loading) return <div className="text-center mt-20 font-medium">Loading collection...</div>;

  return (
    <div>
      <section className="bg-white dark:bg-gray-900 mb-8 rounded-lg overflow-hidden shadow-sm">
        <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
            Find Your Next Favorite Book
          </h1>
          <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 lg:px-48 dark:text-gray-400">
            Explore our collection of the best books across all genres and authors.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book) => (
          <Card
            key={book.id}
            className="max-w-sm"
            imgAlt={book.title}
            imgSrc={book.image || 'https://images.unsplash.com/photo-1543005187-9f4c4b7aebd7?auto=format&fit=crop&q=80&w=400&h=600'}
          >
            <div className="flex justify-between items-start">
              <Badge color="info">{book.genre?.name}</Badge>
              <span className="text-sm text-gray-500">Stock: {book.stock}</span>
            </div>
            <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              {book.title}
            </h5>
            <p className="font-normal text-gray-700 dark:text-gray-400 line-clamp-2">
              {book.description || 'No description available for this book.'}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              By: <span className="font-medium text-gray-900 dark:text-white">{book.author?.name}</span>
            </p>
            <div className="flex items-center justify-between mt-4">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                ${parseFloat(book.price).toLocaleString()}
              </span>
              <Button size="sm">Add to cart</Button>
            </div>
          </Card>
        ))}
        {books.length === 0 && (
          <div className="col-span-full text-center py-10 text-gray-500">
            No books found. Check back later!
          </div>
        )}
      </div>
    </div>
  );
}
