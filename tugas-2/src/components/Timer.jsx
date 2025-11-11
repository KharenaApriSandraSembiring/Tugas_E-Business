import React, { useState, useEffect } from 'react';

function Timer() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  // Effect untuk timer
  useEffect(() => {
    let intervalId;

    if (isRunning) {
      intervalId = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    }

    // Cleanup function
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isRunning]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setTime(0);
    setIsRunning(false);
    setLaps([]);
  };

  const handleLap = () => {
    if (isRunning) {
      setLaps(prevLaps => [...prevLaps, time]);
    }
  };

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial',
      maxWidth: '400px',
      margin: '0 auto',
      textAlign: 'center'
    }}>
      <h1>Stopwatch Timer</h1>
      
      <div style={{ 
        fontSize: '48px', 
        fontWeight: 'bold',
        margin: '20px 0',
        color: '#333'
      }}>
        {formatTime(time)}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={handleStartStop}
          style={{ 
            padding: '10px 20px',
            margin: '0 5px',
            backgroundColor: isRunning ? '#ff4444' : '#44ff44',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          {isRunning ? 'Stop' : 'Start'}
        </button>
        
        <button 
          onClick={handleLap}
          disabled={!isRunning}
          style={{ 
            padding: '10px 20px',
            margin: '0 5px',
            backgroundColor: '#4488ff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: isRunning ? 'pointer' : 'not-allowed',
            opacity: isRunning ? 1 : 0.5
          }}
        >
          Lap
        </button>
        
        <button 
          onClick={handleReset}
          style={{ 
            padding: '10px 20px',
            margin: '0 5px',
            backgroundColor: '#ff8844',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
      </div>

      {laps.length > 0 && (
        <div style={{ textAlign: 'left' }}>
          <h3>Lap Times:</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {laps.map((lap, index) => (
              <li 
                key={index}
                style={{ 
                  padding: '8px',
                  borderBottom: '1px solid #eee',
                  display: 'flex',
                  justifyContent: 'space-between'
                }}
              >
                <span>Lap {index + 1}:</span>
                <span>{formatTime(lap)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Timer;