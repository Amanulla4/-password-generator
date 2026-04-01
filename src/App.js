import React, { useState } from 'react';
import './App.css';

function App() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let chars = 'abcdefghijklmnopqrstuvwxyz';
    if (includeUppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeNumbers) chars += '0123456789';
    if (includeSymbols) chars += '!@#$%^&*()_+-=[]{}';

    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(result);
    setCopied(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container">
      <h1>🔐 Password Generator</h1>

      <div className="output">
        <span>{password || 'Click Generate!'}</span>
        <button onClick={copyToClipboard} disabled={!password}>
          {copied ? '✅ Copied!' : '📋 Copy'}
        </button>
      </div>

      <div className="controls">
        <label>Length: {length}
          <input type="range" min="6" max="32" value={length}
            onChange={(e) => setLength(e.target.value)} />
        </label>

        <label>
          <input type="checkbox" checked={includeUppercase}
            onChange={(e) => setIncludeUppercase(e.target.checked)} />
          Include Uppercase
        </label>

        <label>
          <input type="checkbox" checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)} />
          Include Numbers
        </label>

        <label>
          <input type="checkbox" checked={includeSymbols}
            onChange={(e) => setIncludeSymbols(e.target.checked)} />
          Include Symbols
        </label>
      </div>

      <button className="generate-btn" onClick={generatePassword}>
        Generate Password
      </button>
    </div>
  );
}

export default App;