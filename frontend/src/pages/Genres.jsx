import { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Modal, Label, TextInput } from 'flowbite-react';

export default function Genres() {
  const [genres, setGenres] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchGenres = async () => {
    try {
      const response = await axios.get('/genres');
      setGenres(response.data);
    } catch (error) {
      console.error('Error fetching genres:', error);
    }
  };

  useEffect(() => {
    fetchGenres();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/genres', { name });
      setOpenModal(false);
      setName('');
      fetchGenres();
    } catch (error) {
      console.error('Error creating genre:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Genres</h2>
          <p className="text-gray-500">Categorize your library for better discovery.</p>
        </div>
        <Button onClick={() => setOpenModal(true)} className="bg-primary-500 hover:bg-primary-600 enabled:hover:bg-primary-600 rounded-xl shadow-lg">
           <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
           Add Category
        </Button>
      </div>

      <div className="admin-table-container">
        <Table hoverable>
          <Table.Head className="bg-gray-50">
            <Table.HeadCell>ID</Table.HeadCell>
            <Table.HeadCell>Genre Name</Table.HeadCell>
            <Table.HeadCell>Total Items</Table.HeadCell>
            <Table.HeadCell>Date Created</Table.HeadCell>
          </Table.Head>
          <Table.Body className="divide-y">
            {genres.map((genre) => (
              <Table.Row key={genre.id} className="bg-white hover:bg-primary-50/20 transition-colors">
                <Table.Cell className="text-gray-400 font-medium">#{genre.id}</Table.Cell>
                <Table.Cell className="whitespace-nowrap font-black text-gray-900">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs mr-2">Category</span>
                  {genre.name}
                </Table.Cell>
                <Table.Cell className="font-bold text-primary-600">-</Table.Cell>
                <Table.Cell className="text-gray-500">{new Date(genre.created_at).toLocaleDateString()}</Table.Cell>
              </Table.Row>
            ))}
            {genres.length === 0 && (
              <Table.Row><Table.Cell colSpan={4} className="text-center py-20 text-gray-400">No genres found.</Table.Cell></Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      <Modal show={openModal} onClose={() => setOpenModal(false)} size="md" className="backdrop-blur-sm">
        <Modal.Header className="border-b-0 pb-0">
          <span className="text-2xl font-black text-gray-900 tracking-tight">New Genre</span>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="name" value="Genre Name" className="font-bold text-xs uppercase text-gray-500 tracking-widest mb-1 block" />
              <TextInput
                id="name"
                placeholder="e.g. Science Fiction"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1"
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button color="gray" onClick={() => setOpenModal(false)} className="rounded-xl border-none">Cancel</Button>
              <Button type="submit" isProcessing={loading} className="bg-primary-500 hover:bg-primary-600 enabled:hover:bg-primary-600 rounded-xl">
                Save Genre
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
