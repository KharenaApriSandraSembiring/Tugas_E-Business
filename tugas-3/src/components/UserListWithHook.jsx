// components/UserListWithHook.js
import React, {useState, useEffect} from 'react';

// Custom hook untuk fetch data users
const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error(`Failed to fetch users: ${response.status}`);
        }
        
        const data = await response.json();
        setUsers(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return { users, loading, error };
};

// Component yang menggunakan custom hook
const UserListWithHook = () => {
  const { users, loading, error } = useUsers();

  if (loading) {
    return <div className="loading">Loading users with custom hook...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div>
      <div className="user-grid">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p>👤 Username: {user.username}</p>
            <p>📧 {user.email}</p>
            <p>📱 {user.phone}</p>
            <p>🏢 {user.company.name}</p>
            <p>💼 {user.company.catchPhrase}</p>
            <p>🌐 {user.website}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserListWithHook;