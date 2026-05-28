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
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Authors</h2>
        <Button onClick={() => setOpenModal(true)}>Add Author</Button>
      </div>

      <div className="overflow-x-auto shadow-md rounded-lg">
        <Table hoverable>
          <Table.Head>
            <Table.HeadCell>ID</Table.HeadCell>
            <Table.HeadCell>Name</Table.HeadCell>
            <Table.HeadCell>Created At</Table.HeadCell>
          </Table.Head>
          <Table.Body className="divide-y">
            {authors.map((author) => (
              <Table.Row key={author.id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <Table.Cell className="font-bold">#{author.id}</Table.Cell>
                <Table.Cell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                  {author.name}
                </Table.Cell>
                <Table.Cell>{new Date(author.created_at).toLocaleDateString()}</Table.Cell>
              </Table.Row>
            ))}
            {authors.length === 0 && (
              <Table.Row><Table.Cell colSpan={3} className="text-center py-4">No authors found.</Table.Cell></Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <Modal.Header>Add New Author</Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className="mb-2 block">
                <Label htmlFor="name" value="Author Name" />
              </div>
              <TextInput
                id="name"
                placeholder="e.g. J.K. Rowling"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button color="gray" onClick={() => setOpenModal(false)}>Cancel</Button>
              <Button type="submit" isProcessing={loading}>Save Author</Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
