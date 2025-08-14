import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  // Critical Vulnerability: Directly rendering user input (XSS)
  return (
    <div>
      <h1>Vulnerable React App</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type something..."
      />
      <div>
        <strong>Output:</strong>
        <div dangerouslySetInnerHTML={{ __html: input }} />
      </div>
    </div>
  );
}

export default App;
