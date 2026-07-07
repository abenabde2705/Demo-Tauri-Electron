import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import Counter from "./Counter";
import "./App.css";

function App() {
  const [greeting, setGreeting] = useState("");

  async function readGreeting() {
    setGreeting(await invoke("read_greeting"));
  }

  return (
    <>
      <Counter runtime="Tauri" />
      <div className="rust-demo">
        <button onClick={readGreeting}>Lire le fichier via Rust</button>
        {greeting && <p className="rust-demo-result">{greeting}</p>}
      </div>
    </>
  );
}

export default App;
