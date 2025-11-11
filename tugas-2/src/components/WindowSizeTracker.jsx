import React, { useState, useEffect } from 'react';

function WindowSizeTracker() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });
  const [clickCount, setClickCount] = useState(0);

  // Effect untuk window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    
    // Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Effect untuk click count (tanpa dependency array)
  useEffect(() => {
    console.log(`Component di-render. Click count: ${clickCount}`);
  });

  const getScreenSize = () => {
    const { width } = windowSize;
    if (width < 768) return 'Mobile';
    if (width < 1024) return 'Tablet';
    return 'Desktop';
  };

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial',
      textAlign: 'center'
    }}>
      <h1>Window Size Tracker</h1>
      
      <div style={{ 
        backgroundColor: '#f0f0f0',
        padding: '20px',
        borderRadius: '10px',
        marginBottom: '20px'
      }}>
        <h2>Window Information</h2>
        <p><strong>Width:</strong> {windowSize.width}px</p>
        <p><strong>Height:</strong> {windowSize.height}px</p>
        <p><strong>Screen Size:</strong> {getScreenSize()}</p>
      </div>

      <div>
        <button 
          onClick={() => setClickCount(clickCount + 1)}
          style={{ 
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Click Me! ({clickCount} clicks)
        </button>
        <p style={{ marginTop: '10px', color: '#666' }}>
          Coba resize browser dan lihat perubahan ukuran window secara real-time
        </p>
      </div>
    </div>
  );
}

export default WindowSizeTracker;