import { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Modal, Label, TextInput } from 'flowbite-react';

export default function Authors() {
  const [authors, setAuthors] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchAuthors = async () => {
    try {
      const response = await axios.get('/authors');
      setAuthors(response.data);
    } catch (error) {
      console.error('Error fetching authors:', error);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/authors', { name });
      setOpenModal(false);
      setName('');
      fetchAuthors();
    } catch (error) {
      console.error('Error creating author:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Authors</h2>
          <p className="text-gray-500">Manage the list of writers and creators.</p>
        </div>
        <Button onClick={() => setOpenModal(true)} className="bg-primary-500 hover:bg-primary-600 enabled:hover:bg-primary-600 rounded-xl shadow-lg">
           <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
           Register Author
        </Button>
      </div>

      <div className="admin-table-container">
        <Table hoverable>
          <Table.Head className="bg-gray-50">
            <Table.HeadCell>ID</Table.HeadCell>
            <Table.HeadCell>Author Name</Table.HeadCell>
            <Table.HeadCell>Date Added</Table.HeadCell>
          </Table.Head>
          <Table.Body className="divide-y">
            {authors.map((author) => (
              <Table.Row key={author.id} className="bg-white hover:bg-primary-50/20">
                <Table.Cell className="text-gray-400 font-medium">#{author.id}</Table.Cell>
                <Table.Cell className="whitespace-nowrap font-black text-gray-900">
                  {author.name}
                </Table.Cell>
                <Table.Cell className="text-gray-500">{new Date(author.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</Table.Cell>
              </Table.Row>
            ))}
            {authors.length === 0 && (
              <Table.Row><Table.Cell colSpan={3} className="text-center py-20 text-gray-400">No authors registered in the database.</Table.Cell></Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      <Modal show={openModal} onClose={() => setOpenModal(false)} size="md" className="backdrop-blur-sm">
        <Modal.Header className="border-b-0 pb-0">
          <span className="text-2xl font-black text-gray-900 tracking-tight">New Author</span>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="name" value="Author's Full Name" className="font-bold text-xs uppercase text-gray-500 tracking-widest mb-1 block" />
              <TextInput
                id="name"
                placeholder="e.g. Stephen King"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1"
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button color="gray" onClick={() => setOpenModal(false)} className="rounded-xl border-none">Cancel</Button>
              <Button type="submit" isProcessing={loading} className="bg-primary-500 hover:bg-primary-600 enabled:hover:bg-primary-600 rounded-xl">
                Add to Database
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
