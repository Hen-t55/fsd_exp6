import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [contacts, setContacts] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [editId, setEditId] = useState(null); // Tracks if we are editing an existing contact

  // Fetch contacts from MongoDB on load
  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await axios.get('http://localhost:3000/contacts');
      setContacts(res.data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  // Handle Form Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit Handler (Handles both Add and Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        // Update existing contact
        await axios.put(`http://localhost:3000/contacts/${editId}`, formData);
        setEditId(null);
      } else {
        // Add new contact
        await axios.post('http://localhost:3000/contacts', formData);
      }
      setFormData({ name: '', email: '', phone: '' }); // Clear form
      fetchContacts(); // Refresh list
    } catch (error) {
      console.error("Error saving contact:", error);
    }
  };

  // Populate form with contact details for editing
  const handleEdit = (contact) => {
    setFormData({ name: contact.name, email: contact.email, phone: contact.phone });
    setEditId(contact._id);
  };

  // Delete contact
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/contacts/${id}`);
      fetchContacts(); // Refresh list
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2>📖 Contact Book (MongoDB Integrated)</h2>
      
      {/* Contact Form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
        <input 
          type="text" name="name" placeholder="Name" 
          value={formData.name} onChange={handleChange} required 
          style={{ padding: '8px' }}
        />
        <input 
          type="email" name="email" placeholder="Email" 
          value={formData.email} onChange={handleChange} required 
          style={{ padding: '8px' }}
        />
        <input 
          type="number" name="phone" placeholder="Phone Number" 
          value={formData.phone} onChange={handleChange} required 
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ padding: '10px', background: editId ? '#ffa500' : '#28a745', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
          {editId ? 'Update Contact' : 'Add Contact'}
        </button>
      </form>

      {/* Contacts List */}
      <h3>Saved Contacts</h3>
      {contacts.length === 0 ? <p>No contacts saved yet.</p> : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {contacts.map((contact) => (
            <li key={contact._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #ddd' }}>
              <div>
                <strong>{contact.name}</strong><br/>
                <span style={{ fontSize: '0.9em', color: '#555' }}>📧 {contact.email} | 📞 {contact.phone}</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button onClick={() => handleEdit(contact)} style={{ background: '#007bff', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}>Edit</button>
                <button onClick={() => handleDelete(contact._id)} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;