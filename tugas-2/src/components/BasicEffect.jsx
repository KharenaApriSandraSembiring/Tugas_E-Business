import React, { useState, useEffect } from 'react';

function BasicEffect() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // Effect 1: Component mount/unmount
  useEffect(() => {
    console.log('Component mounted');
    
    return () => {
      console.log('Component will unmount');
    };
  }, []);

  // Effect 2: Update document title ketika count berubah
  useEffect(() => {
    console.log(`Count berubah menjadi: ${count}`);
    document.title = `Count: ${count}`;
  }, [count]);

  // Effect 3: Update ketika name berubah
  useEffect(() => {
    if (name) {
      console.log(`Nama diubah menjadi: ${name}`);
    }
  }, [name]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Basic useEffect Example</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <h2>Count: {count}</h2>
        <button 
          onClick={() => setCount(count + 1)}
          style={{ padding: '10px 15px', marginRight: '10px' }}
        >
          Tambah Count
        </button>
        <button 
          onClick={() => setCount(count - 1)}
          style={{ padding: '10px 15px' }}
        >
          Kurang Count
        </button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '10px' }}>Name: </label>
        <input 
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: '8px', width: '200px' }}
          placeholder="Ketik nama Anda"
        />
      </div>

      <div>
        <p>Lihat console browser untuk melihat efek useEffect</p>
      </div>
    </div>
  );
}

export default BasicEffect;