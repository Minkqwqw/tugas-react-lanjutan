import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Genres from './pages/Genres';
import Authors from './pages/Authors';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white border-b border-gray-200 px-4 py-2.5 dark:bg-gray-800 dark:border-gray-700">
          <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
            <Link to="/" className="flex items-center">
              <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">Admin Dashboard</span>
            </Link>
            <div className="flex items-center lg:order-2">
              <Link to="/genres" className="text-gray-800 dark:text-white hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 py-2 lg:px-5 lg:py-2.5 mr-2 dark:hover:bg-gray-700 focus:outline-none dark:focus:ring-gray-800">Genres</Link>
              <Link to="/authors" className="text-gray-800 dark:text-white hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 py-2 lg:px-5 lg:py-2.5 mr-2 dark:hover:bg-gray-700 focus:outline-none dark:focus:ring-gray-800">Authors</Link>
            </div>
          </div>
        </nav>
        <main className="max-w-screen-xl mx-auto p-4">
          <Routes>
            <Route path="/" element={<div className="text-center mt-10"><h1 className="text-3xl font-bold">Welcome to Admin Dashboard</h1><p className="mt-4 text-gray-600">Select Genres or Authors from the menu.</p></div>} />
            <Route path="/genres" element={<Genres />} />
            <Route path="/authors" element={<Authors />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
