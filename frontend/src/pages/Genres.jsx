import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Button, Modal, Label, TextInput } from 'flowbite-react';

export default function Genres() {
  const [genres, setGenres] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const fetchGenres = async () => {
    setIsFetching(true);
    try {
      const response = await api.get('/genres');
      setGenres(Array.isArray(response.data) ? response.data : []);
    } catch (e) { console.error(e); } 
    finally { setIsFetching(false); }
  };

  useEffect(() => { fetchGenres(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/genres', { name });
      setOpenModal(false);
      setName('');
      fetchGenres();
    } catch (e) { alert('Error saving genre'); } 
    finally { setLoading(false); }
  };

  if (isFetching) return <div className="p-10 text-center text-[#007979] font-bold">Loading...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-black text-gray-900">Genres</h1>
        <button onClick={() => setOpenModal(true)} className="bg-[#007979] text-white px-6 py-2.5 rounded-xl font-bold">Add Genre</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-400 text-[11px] uppercase tracking-widest font-bold">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Genre Name</th>
              <th className="px-6 py-4 text-right">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {genres.map((genre) => (
              <tr key={genre.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 text-gray-400 font-medium">#{genre.id}</td>
                <td className="px-6 py-4 font-bold text-gray-900">{genre.name}</td>
                <td className="px-6 py-4 text-right text-gray-500 text-sm">{new Date(genre.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <Modal.Header>New Genre</Modal.Header>
        <Modal.Body className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label value="Genre Name" /><TextInput value={name} onChange={(e) => setName(e.target.value)} required /></div>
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
