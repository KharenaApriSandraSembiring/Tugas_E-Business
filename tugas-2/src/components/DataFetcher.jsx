import React, { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(1);

  // Fetch data ketika component mount atau userId berubah
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  const handlePrevious = () => {
    if (userId > 1) {
      setUserId(userId - 1);
    }
  };

  const handleNext = () => {
    if (userId < 10) {
      setUserId(userId + 1);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        padding: '20px', 
        textAlign: 'center',
        fontFamily: 'Arial'
      }}>
        <div className="loading">Loading user {userId} posts...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        padding: '20px', 
        textAlign: 'center',
        fontFamily: 'Arial',
        color: 'red'
      }}>
        <h2>Error: {error}</h2>
        <button 
          onClick={() => setUserId(1)}
          style={{ padding: '10px 15px' }}
        >
          Reset
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Data Fetcher Example</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={handlePrevious}
          disabled={userId === 1}
          style={{ 
            padding: '10px 15px', 
            marginRight: '10px',
            opacity: userId === 1 ? 0.5 : 1
          }}
        >
          Previous User
        </button>
        
        <span style={{ fontSize: '18px', fontWeight: 'bold' }}>
          User ID: {userId}
        </span>
        
        <button 
          onClick={handleNext}
          disabled={userId === 10}
          style={{ 
            padding: '10px 15px', 
            marginLeft: '10px',
            opacity: userId === 10 ? 0.5 : 1
          }}
        >
          Next User
        </button>
      </div>

      <div>
        <h2>Posts by User {userId}:</h2>
        {data.length === 0 ? (
          <p>No posts found for this user.</p>
        ) : (
          <div style={{ display: 'grid', gap: '15px' }}>
            {data.map(post => (
              <div 
                key={post.id}
                style={{ 
                  border: '1px solid #ddd',
                  padding: '15px',
                  borderRadius: '5px',
                  backgroundColor: '#f9f9f9'
                }}
              >
                <h3 style={{ marginTop: 0, color: '#333' }}>
                  {post.title}
                </h3>
                <p style={{ color: '#666' }}>{post.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DataFetcher;