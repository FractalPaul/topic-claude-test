// =========================
// FRONTEND: React
// =========================

// File: frontend/src/App.js

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:3001';

function App() {
  const [topics, setTopics] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const token = localStorage.getItem('token');

  const fetchTopics = async () => {
    const res = await axios.get(`${API}/topics`, {
      headers: { Authorization: token }
    });
    setTopics(res.data);
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  const createTopic = async () => {
    await axios.post(`${API}/topics`, { title, description }, {
      headers: { Authorization: token }
    });
    fetchTopics();
  };

  const deleteTopic = async (id) => {
    await axios.delete(`${API}/topics/${id}`, {
      headers: { Authorization: token }
    });
    fetchTopics();
  };

  return (
    <div>
      <h1>Topics</h1>

      <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
      <input placeholder="Description" onChange={e => setDescription(e.target.value)} />
      <button onClick={createTopic}>Create</button>

      <ul>
        {topics.map(t => (
          <li key={t._id}>
            {t.title} - {t.description}
            <button onClick={() => deleteTopic(t._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}