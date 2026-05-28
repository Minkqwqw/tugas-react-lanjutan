import { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Modal, Label, TextInput, Textarea, Select } from 'flowbite-react';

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
    if (window.confirm('Are you sure you want to delete this book?')) {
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
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Inventory</h2>
        <Button onClick={() => { resetForm(); setOpenModal(true); }}>Add New Book</Button>
      </div>

      <div className="overflow-x-auto shadow-md rounded-lg">
        <Table hoverable>
          <Table.Head>
            <Table.HeadCell>Title</Table.HeadCell>
            <Table.HeadCell>Author</Table.HeadCell>
            <Table.HeadCell>Genre</Table.HeadCell>
            <Table.HeadCell>Price</Table.HeadCell>
            <Table.HeadCell>Stock</Table.HeadCell>
            <Table.HeadCell>Actions</Table.HeadCell>
          </Table.Head>
          <Table.Body className="divide-y">
            {books.map((book) => (
              <Table.Row key={book.id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <Table.Cell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                  {book.title}
                </Table.Cell>
                <Table.Cell>{book.author?.name}</Table.Cell>
                <Table.Cell>{book.genre?.name}</Table.Cell>
                <Table.Cell>${book.price}</Table.Cell>
                <Table.Cell>{book.stock}</Table.Cell>
                <Table.Cell className="flex gap-2">
                  <Button size="xs" color="warning" onClick={() => handleEdit(book)}>Edit</Button>
                  <Button size="xs" color="failure" onClick={() => handleDelete(book.id)}>Delete</Button>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </div>

      <Modal show={openModal} onClose={() => setOpenModal(false)} size="lg">
        <Modal.Header>{editingBook ? 'Edit Book Details' : 'Register New Book'}</Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <Label htmlFor="title" value="Book Title" />
              <TextInput id="title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="author" value="Author" />
                <Select id="author" value={formData.author_id} onChange={(e) => setFormData({...formData, author_id: e.target.value})} required>
                  <option value="">Select Author</option>
                  {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </Select>
              </div>
              <div>
                <Label htmlFor="genre" value="Genre" />
                <Select id="genre" value={formData.genre_id} onChange={(e) => setFormData({...formData, genre_id: e.target.value})} required>
                  <option value="">Select Genre</option>
                  {genres.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="price" value="Sale Price" />
                <TextInput id="price" type="number" step="0.01" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
              </div>
              <div>
                <Label htmlFor="stock" value="Initial Stock" />
                <TextInput id="stock" type="number" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} required />
              </div>
            </div>
            <div>
              <Label htmlFor="description" value="Synopsis / Description" />
              <Textarea id="description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows={4} />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button color="gray" onClick={() => setOpenModal(false)}>Cancel</Button>
              <Button type="submit" isProcessing={loading}>Confirm Save</Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
