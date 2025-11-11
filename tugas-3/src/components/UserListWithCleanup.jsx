// components/UserListWithCleanup.js
import React, { useState, useEffect } from 'react';

const UserListWithCleanup = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Simulate slower loading untuk demo cleanup
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (isMounted) {
          setUsers(data);
          setLoading(false);
        }
      } catch (error) {
        if (isMounted && error.name !== 'AbortError') {
          setError(error.message);
          setLoading(false);
        }
      }
    };

    fetchUsers();

    // Cleanup function
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  if (loading) {
    return <div className="loading">Loading users with cleanup protection...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>City</th>
            <th>Company</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>
                <strong>{user.name}</strong>
                <br />
                <small>@{user.username}</small>
              </td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.address.city}</td>
              <td>{user.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ marginTop: '10px', color: '#666', fontSize: '0.9rem' }}>
        🔒 Protected with cleanup and abort controller
      </p>
    </div>
  );
};

export default UserListWithCleanup;