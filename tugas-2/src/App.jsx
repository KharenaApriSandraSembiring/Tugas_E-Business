import React, { useState } from 'react';
import BasicEffect from './components/BasicEffect';
import DataFetcher from './components/DataFetcher';
import Timer from './components/Timer';
import WindowSizeTracker from './components/WindowSizeTracker';
import './App.css';

function App() {
  const [currentExample, setCurrentExample] = useState('basic');

  const renderExample = () => {
    switch (currentExample) {
      case 'basic':
        return <BasicEffect />;
      case 'data':
        return <DataFetcher />;
      case 'timer':
        return <Timer />;
      case 'window':
        return <WindowSizeTracker />;
      default:
        return <BasicEffect />;
    }
  };

  return (
    <div className="App">
      <nav style={{ 
        backgroundColor: '#333',
        padding: '10px',
        marginBottom: '20px'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center',
          gap: '10px'
        }}>
          <button 
            onClick={() => setCurrentExample('basic')}
            style={{ 
              padding: '10px 15px',
              backgroundColor: currentExample === 'basic' ? '#007bff' : '#555',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Basic Effect
          </button>
          <button 
            onClick={() => setCurrentExample('data')}
            style={{ 
              padding: '10px 15px',
              backgroundColor: currentExample === 'data' ? '#007bff' : '#555',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Data Fetcher
          </button>
          <button 
            onClick={() => setCurrentExample('timer')}
            style={{ 
              padding: '10px 15px',
              backgroundColor: currentExample === 'timer' ? '#007bff' : '#555',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Timer
          </button>
          <button 
            onClick={() => setCurrentExample('window')}
            style={{ 
              padding: '10px 15px',
              backgroundColor: currentExample === 'window' ? '#007bff' : '#555',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Window Size
          </button>
        </div>
      </nav>

      <main>
        {renderExample()}
      </main>
    </div>
  );
}

export default App;