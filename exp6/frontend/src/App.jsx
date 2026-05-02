import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; 

function App() {
  const [registrations, setRegistrations] = useState([]);
  
  // Form States
  const [personForm, setPersonForm] = useState({ name: '', email: '' });
  const [regForm, setRegForm] = useState({ email: '', eventName: 'CRCE Hackathon 2026' });
  const [message, setMessage] = useState('');

  // Fetch registrations on load
  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const res = await axios.get('http://localhost:3000/registrations');
      setRegistrations(res.data);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  // Handler for adding a person
  const handleAddPerson = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/persons', personForm);
      setMessage(`✅ ${res.data.message}`);
      setPersonForm({ name: '', email: '' });
    } catch (error) {
      setMessage(`❌ ${error.response?.data?.error || "Error adding person"}`);
    }
  };

  // Handler for event registration
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/registrations', regForm);
      setMessage(`✅ ${res.data.message}`);
      setRegForm({ ...regForm, email: '' }); // Clear email, keep event selected
      fetchRegistrations(); // Refresh list
    } catch (error) {
      setMessage(`❌ ${error.response?.data?.error || "Error registering"}`);
    }
  };

  // Handler for deleting registration
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/registrations/${id}`);
      fetchRegistrations(); // Refresh list
    } catch (error) {
      console.error("Error deleting", error);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>🎟️ Event Registration System</h1>
      
      {message && <div style={{ padding: '10px', background: '#eee', marginBottom: '20px' }}>{message}</div>}

      <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
        
        {/* FORM 1: Add Person to Database */}
        <div style={{ flex: 1, padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>1. Add Person to Database</h3>
          <form onSubmit={handleAddPerson}>
            <input 
              type="text" 
              placeholder="Full Name" 
              value={personForm.name}
              onChange={(e) => setPersonForm({...personForm, name: e.target.value})}
              required 
              style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
            />
            <input 
              type="email" 
              placeholder="Email Address" 
              value={personForm.email}
              onChange={(e) => setPersonForm({...personForm, email: e.target.value})}
              required 
              style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
            />
            <button type="submit" style={{ width: '100%', padding: '10px', cursor: 'pointer' }}>Add User</button>
          </form>
        </div>

        {/* FORM 2: Register for Event */}
        <div style={{ flex: 1, padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>2. Register for Event</h3>
          <form onSubmit={handleRegister}>
            <input 
              type="email" 
              placeholder="Verify Email Address" 
              value={regForm.email}
              onChange={(e) => setRegForm({...regForm, email: e.target.value})}
              required 
              style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
            />
            <select 
              value={regForm.eventName} 
              onChange={(e) => setRegForm({...regForm, eventName: e.target.value})}
              style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
            >
              <option value="CRCE Hackathon 2026">CRCE Hackathon 2026</option>
              <option value="Quantum Computing Seminar">Quantum Computing Seminar</option>
              <option value="Aston Martin F1 Watch Party">Aston Martin F1 Watch Party</option>
              <option value="MERN Stack Workshop">MERN Stack Workshop</option>
            </select>
            <button type="submit" style={{ width: '100%', padding: '10px', cursor: 'pointer' }}>Register</button>
          </form>
        </div>
      </div>

      {/* Display Registrations */}
      <h2>📋 Active Registrations</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Name</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Email</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Event</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {registrations.map(reg => (
            <tr key={reg._id}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{reg.name}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{reg.email}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{reg.eventName}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                <button onClick={() => handleDelete(reg._id)} style={{ color: 'red', cursor: 'pointer' }}>Cancel</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;