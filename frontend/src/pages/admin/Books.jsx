import { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Modal, Label, TextInput, Textarea, Select, Badge } from 'flowbite-react';

export default function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [genres, setGenres] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    author_id: '',
    genre_id: '',
    description: '',
    price: '',
    stock: '',
    image: ''
  });

  const fetchData = async () => {
    try {
      const [booksRes, authorsRes, genresRes] = await Promise.all([
        axios.get('/books'),
        axios.get('/authors'),
        axios.get('/genres')
      ]);
      setBooks(booksRes.data);
      setAuthors(authorsRes.data);
      setGenres(genresRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingBook) {
        await axios.put(`/books/${editingBook.id}`, formData);
      } else {
        await axios.post('/books', formData);
      }
      setOpenModal(false);
      resetForm();
      fetchData();
    } catch (error) {
      console.error('Error saving book:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author_id: book.author_id,
      genre_id: book.genre_id,
      description: book.description || '',
      price: book.price,
      stock: book.stock,
      image: book.image || ''
    });
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book? This action cannot be undone.')) {
      try {
        await axios.delete(`/books/${id}`);
        fetchData();
      } catch (error) {
        console.error('Error deleting book:', error);
      }
    }
  };

  const resetForm = () => {
    setEditingBook(null);
    setFormData({
      title: '',
      author_id: '',
      genre_id: '',
      description: '',
      price: '',
      stock: '',
      image: ''
    });
  };

  return (
    <div className="space-y-10 px-2 sm:px-4 py-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Inventory Manager</h2>
          <p className="text-gray-500">Manage your book catalog, stock, and pricing.</p>
        </div>
        <Button onClick={() => { resetForm(); setOpenModal(true); }} className="bg-primary-500 hover:bg-primary-600 enabled:hover:bg-primary-600 rounded-xl shadow-lg shadow-primary-200 w-full md:w-auto">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Add New Product
        </Button>
      </div>

      <div className="admin-table-container">
        <Table hoverable className="min-w-full">
          <Table.Head className="bg-gray-50 border-b border-gray-100">
            <Table.HeadCell className="py-4">Book Details</Table.HeadCell>
            <Table.HeadCell>Category</Table.HeadCell>
            <Table.HeadCell>Price</Table.HeadCell>
            <Table.HeadCell>Inventory</Table.HeadCell>
            <Table.HeadCell><span className="sr-only">Actions</span></Table.HeadCell>
          </Table.Head>
          <Table.Body className="divide-y divide-gray-50">
            {books.map((book) => (
              <Table.Row key={book.id} className="bg-white hover:bg-primary-50/30 transition-colors">
                <Table.Cell className="py-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src={book.image || 'https://images.unsplash.com/photo-1543005187-9f4c4b7aebd7?auto=format&fit=crop&q=80&w=100&h=150'} 
                      className="w-12 h-16 object-cover rounded-lg shadow-sm border border-gray-100" 
                    />
                    <div>
                      <p className="font-black text-gray-900 leading-none mb-1">{book.title}</p>
                      <p className="text-xs font-bold text-primary-600 uppercase tracking-tighter">{book.author?.name}</p>
                    </div>
                  </div>
                </Table.Cell>
                <Table.Cell>
                  <Badge color="gray" className="rounded-full px-3">{book.genre?.name}</Badge>
                </Table.Cell>
                <Table.Cell className="font-black text-gray-900">${parseFloat(book.price).toFixed(2)}</Table.Cell>
                <Table.Cell>
                  <div className="flex flex-col gap-1">
                    <span className={`text-sm font-bold ${book.stock < 10 ? 'text-orange-500' : 'text-gray-600'}`}>{book.stock} units</span>
                    <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${book.stock < 10 ? 'bg-orange-400' : 'bg-primary-400'}`} style={{ width: `${Math.min(book.stock, 100)}%` }}></div>
                    </div>
                  </div>
                </Table.Cell>
                <Table.Cell>
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleEdit(book)} className="p-2 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors" title="Edit"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button>
                    <button onClick={() => handleDelete(book.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                  </div>
                </Table.Cell>
              </Table.Row>
            ))}
            {books.length === 0 && (
              <Table.Row><Table.Cell colSpan={5} className="text-center py-20 text-gray-400 font-medium">Your inventory is empty. Start by adding a book!</Table.Cell></Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      <Modal show={openModal} onClose={() => setOpenModal(false)} size="xl" className="backdrop-blur-sm">
        <Modal.Header className="border-b-0 pb-0">
          <span className="text-2xl font-black text-gray-900 tracking-tight">{editingBook ? 'Refine Book Details' : 'Register New Product'}</span>
        </Modal.Header>
        <Modal.Body className="px-6 pb-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-5">
                <div>
                  <Label htmlFor="title" value="Book Title" className="font-bold text-xs uppercase text-gray-400 tracking-widest mb-1 block" />
                  <TextInput id="title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required placeholder="Enter book title" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="author" value="Author" className="font-bold text-xs uppercase text-gray-400 tracking-widest mb-1 block" />
                    <Select id="author" value={formData.author_id} onChange={(e) => setFormData({...formData, author_id: e.target.value})} required>
                      <option value="">Select</option>
                      {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="genre" value="Genre" className="font-bold text-xs uppercase text-gray-400 tracking-widest mb-1 block" />
                    <Select id="genre" value={formData.genre_id} onChange={(e) => setFormData({...formData, genre_id: e.target.value})} required>
                      <option value="">Select</option>
                      {genres.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price" value="Sale Price" className="font-bold text-xs uppercase text-gray-400 tracking-widest mb-1 block" />
                    <TextInput id="price" type="number" step="0.01" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required placeholder="0.00" />
                  </div>
                  <div>
                    <Label htmlFor="stock" value="Stock" className="font-bold text-xs uppercase text-gray-400 tracking-widest mb-1 block" />
                    <TextInput id="stock" type="number" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} required placeholder="0" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-5">
                <div>
                  <Label htmlFor="image" value="Cover Image URL" className="font-bold text-xs uppercase text-gray-400 tracking-widest mb-1 block" />
                  <TextInput id="image" placeholder="https://example.com/cover.jpg" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} />
                </div>
                <div>
                  <Label htmlFor="description" value="Book Description" className="font-bold text-xs uppercase text-gray-400 tracking-widest mb-1 block" />
                  <Textarea id="description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows={5} placeholder="Write a brief synopsis..." />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
              <Button color="gray" onClick={() => setOpenModal(false)} className="rounded-xl border-none font-bold">Discard</Button>
              <Button type="submit" isProcessing={loading} className="bg-primary-500 hover:bg-primary-600 enabled:hover:bg-primary-600 rounded-xl px-6 font-bold shadow-lg shadow-primary-100">
                {editingBook ? 'Update Product' : 'Register Product'}
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
