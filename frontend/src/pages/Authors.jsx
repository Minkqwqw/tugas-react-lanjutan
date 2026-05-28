import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Button, Modal, Label, TextInput } from 'flowbite-react';

export default function Authors() {
  const [authors, setAuthors] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState('');
  const [editingAuthor, setEditingAuthor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const fetchAuthors = async () => {
    setIsFetching(true);
    try {
      const response = await api.get('/authors');
      if (Array.isArray(response.data)) {
        setAuthors(response.data);
      }
    } catch (error) {
      console.error('Error fetching authors:', error);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingAuthor) {
        await api.put(`/authors/${editingAuthor.id}`, { name });
      } else {
        await api.post('/authors', { name });
      }
      setOpenModal(false);
      resetForm();
      fetchAuthors();
    } catch (error) {
      console.error('Error saving author:', error);
      alert('Failed to save author');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (author) => {
    setEditingAuthor(author);
    setName(author.name);
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this author?')) {
      try {
        await api.delete(`/authors/${id}`);
        fetchAuthors();
      } catch (error) {
        console.error('Error deleting author:', error);
        alert('Failed to delete author. It might be referenced by some books.');
      }
    }
  };

  const resetForm = () => {
    setEditingAuthor(null);
    setName('');
  };

  if (isFetching) return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-[#007979]"></div>
    </div>
  );

  return (
    <div className="space-y-6 px-4 py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Authors</h2>
          <p className="text-gray-500 font-medium">{authors.length} writers registered.</p>
        </div>
        <Button onClick={() => { resetForm(); setOpenModal(true); }} className="bg-[#007979] hover:bg-[#006060] text-white px-4 rounded-xl shadow-lg border-none">
           Register Author
        </Button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-400 text-[11px] uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Author Name</th>
                <th className="px-6 py-4">Date Added</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {authors.length > 0 ? authors.map((author) => (
                <tr key={`author-row-${author.id}`} className="bg-white hover:bg-[#007979]/5 transition-colors">
                  <td className="px-6 py-4 text-gray-400 font-medium text-sm">#{author.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap font-black text-gray-900">
                    {author.name}
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">{new Date(author.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(author)} className="p-1.5 text-[#007979] hover:bg-[#007979]/10 rounded-lg transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button>
                      <button onClick={() => handleDelete(author.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={4} className="text-center py-20 text-gray-400">No authors found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal show={openModal} onClose={() => setOpenModal(false)} size="md" className="backdrop-blur-sm">
        <Modal.Header className="border-b-0 pb-0">
          <span className="text-2xl font-black text-gray-900 tracking-tight">{editingAuthor ? 'Edit Author' : 'New Author'}</span>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="name" value="Author's Full Name" className="font-bold text-xs uppercase text-gray-400 tracking-widest mb-1 block" />
              <TextInput id="name" placeholder="e.g. Stephen King" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button color="gray" onClick={() => setOpenModal(false)} className="rounded-xl border-none">Cancel</Button>
              <Button type="submit" isProcessing={loading} className="bg-[#007979] hover:bg-[#006060] enabled:hover:bg-[#006060] rounded-xl font-bold">
                {editingAuthor ? 'Update Author' : 'Save to Database'}
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
