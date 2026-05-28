import { useState, useEffect } from "react";
import api from "../../utils/api";
import {
  Button,
  Modal,
  Label,
  TextInput,
  Textarea,
  Select,
} from "flowbite-react";

export default function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [genres, setGenres] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const [formData, setFormData] = useState({
    title: "",
    author_id: "",
    genre_id: "",
    description: "",
    price: "",
    stock: "",
    image: "",
  });

  const fetchData = async () => {
    setIsFetching(true);
    try {
      const [b, a, g] = await Promise.all([
        api.get("/books"),
        api.get("/authors"),
        api.get("/genres"),
      ]);
      setBooks(b.data || []);
      setAuthors(a.data || []);
      setGenres(g.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingBook) await api.put(`/books/${editingBook.id}`, formData);
      else await api.post("/books", formData);
      setOpenModal(false);
      resetForm();
      fetchData();
    } catch (e) {
      alert("Error saving book");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title || "",
      author_id: book.author_id || "",
      genre_id: book.genre_id || "",
      description: book.description || "",
      price: book.price || "",
      stock: book.stock || "",
      image: book.image || "",
    });
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Delete?")) {
      try {
        await api.delete(`/books/${id}`);
        fetchData();
      } catch (e) {}
    }
  };

  const resetForm = () => {
    setEditingBook(null);
    setFormData({
      title: "",
      author_id: "",
      genre_id: "",
      description: "",
      price: "",
      stock: "",
      image: "",
    });
  };

  if (isFetching)
    return (
      <div className="p-10 text-center text-[#007979] font-bold">
        Loading Data...
      </div>
    );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-black text-gray-900">Inventory</h1>
        <button
          onClick={() => {
            resetForm();
            setOpenModal(true);
          }}
          className="bg-[#007979] hover:bg-[#006060] text-white px-6 py-2.5 rounded-xl font-bold shadow-lg transition-all"
        >
          Add Book
        </button>
      </div>

      {/* Standard HTML Table for Stability */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-400 text-[11px] uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Book Details</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Harga</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {books.map((book) => (
                <tr
                  key={book.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          book.image || "https://via.placeholder.com/100x150"
                        }
                        className="w-10 h-14 object-cover rounded-lg shadow-sm border border-gray-100"
                      />
                      <div>
                        <p className="font-bold text-gray-900 leading-tight">
                          {book.title}
                        </p>
                        <p className="text-xs text-[#007979] font-bold mt-1 uppercase">
                          {book.author?.name || "No Author"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-bold uppercase">
                      {book.genre?.name || "None"}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">
                    Rp {(Number(book.price) * 1000).toLocaleString("id-ID")}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-xs font-bold ${book.stock < 10 ? "text-orange-500" : "text-gray-400"}`}
                    >
                      {book.stock} units
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(book)}
                        className="p-2 text-[#007979] hover:bg-[#007979]/10 rounded-lg transition-colors"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(book.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {books.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-20 text-center text-gray-400 font-medium"
                  >
                    No books found in the library.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal show={openModal} onClose={() => setOpenModal(false)} size="xl">
        <Modal.Header>
          {editingBook ? "Edit Book" : "Add New Book"}
        </Modal.Header>
        <Modal.Body className="p-8">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="space-y-4">
              <div>
                <Label value="Title" />
                <TextInput
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label value="Author" />
                  <Select
                    value={formData.author_id}
                    onChange={(e) =>
                      setFormData({ ...formData, author_id: e.target.value })
                    }
                    required
                  >
                    <option value="">Select</option>
                    {authors.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </Select>
                </div>
                <div>
                  <Label value="Genre" />
                  <Select
                    value={formData.genre_id}
                    onChange={(e) =>
                      setFormData({ ...formData, genre_id: e.target.value })
                    }
                    required
                  >
                    <option value="">Select</option>
                    {genres.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.name}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label value="Harga (Rp)" />
                  <TextInput
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label value="Stock" />
                  <TextInput
                    type="number"
                    value={formData.stock}
                    onChange={(e) =>
                      setFormData({ ...formData, stock: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label value="Image URL" />
                <TextInput
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                />
              </div>
              <div>
                <Label value="Description" />
                <Textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={5}
                />
              </div>
            </div>
            <div className="col-span-full flex justify-end gap-2 pt-4 border-t">
              <Button color="gray" onClick={() => setOpenModal(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                isProcessing={loading}
                className="bg-[#007979] enabled:hover:bg-[#006060]"
              >
                Save Book
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
