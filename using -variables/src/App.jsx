import React from 'react';

function App() {
  
  const name = 'Jeslina';
  const age = 25;
  const isLoggedIn = true;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Hello, {name}!</h1>
      <p>You are {age} years old.</p>
      {isLoggedIn ? (
        <p>Welcome back! You are logged in.</p>
      ) : (
        <p>Please log in to continue.</p>
      )}
    </div>
  );
}

export default App;
