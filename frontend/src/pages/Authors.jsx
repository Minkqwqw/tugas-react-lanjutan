import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Button, Modal, Label, TextInput } from 'flowbite-react';

export default function Authors() {
  const [authors, setAuthors] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const fetchAuthors = async () => {
    setIsFetching(true);
    try {
      const response = await api.get('/authors');
      setAuthors(Array.isArray(response.data) ? response.data : []);
    } catch (e) { console.error(e); } 
    finally { setIsFetching(false); }
  };

  useEffect(() => { fetchAuthors(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/authors', { name });
      setOpenModal(false);
      setName('');
      fetchAuthors();
    } catch (e) { alert('Error saving author'); } 
    finally { setLoading(false); }
  };

  if (isFetching) return <div className="p-10 text-center text-[#007979] font-bold">Loading...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-black text-gray-900">Authors</h1>
        <button onClick={() => setOpenModal(true)} className="bg-[#007979] text-white px-6 py-2.5 rounded-xl font-bold">Add Author</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-400 text-[11px] uppercase tracking-widest font-bold">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4 text-right">Added On</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {authors.map((author) => (
              <tr key={author.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 text-gray-400 font-medium">#{author.id}</td>
                <td className="px-6 py-4 font-bold text-gray-900">{author.name}</td>
                <td className="px-6 py-4 text-right text-gray-500 text-sm">{new Date(author.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <Modal.Header>New Author</Modal.Header>
        <Modal.Body className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label value="Author Name" /><TextInput value={name} onChange={(e) => setName(e.target.value)} required /></div>
            <div className="flex justify-end gap-2">
              <Button color="gray" onClick={() => setOpenModal(false)}>Cancel</Button>
              <Button type="submit" isProcessing={loading} className="bg-[#007979]">Save</Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
