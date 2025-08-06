// src/App.jsx

import { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('React Developer');

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Hello, {name}! 👋</h1>
      <p>This is your first React + Vite app running successfully.</p>
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: '10px',
          fontSize: '16px',
          marginTop: '20px',
          borderRadius: '8px',
          border: '1px solid #ccc',
        }}
      />
    </div>
  );
}

export default App;












// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
