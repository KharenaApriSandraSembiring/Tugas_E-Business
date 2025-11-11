// App.js
import React from 'react';
import UserList from './components/UserList';
import UserListWithHook from './components/UserListWithHook';
import UserListWithCleanup from './components/UserListWithCleanup';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>JSONPlaceholder Users Demo</h1>
      </header>
      
      <main className="App-main">
        <section className="section">
          <h2>Basic User List</h2>
          <UserList />
        </section>

        <section className="section">
          <h2>User List with Custom Hook</h2>
          <UserListWithHook />
        </section>

        <section className="section">
          <h2>User List with Cleanup</h2>
          <UserListWithCleanup />
        </section>
      </main>
    </div>
  );
}

export default App;