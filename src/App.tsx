/**
 * App.tsx — mounts both converted components so you can see them working.
 */

import Greeting from "./Greeting";
import Counter from "./Counter";

function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>React + TypeScript Checkpoint</h1>

      {/* Code 01 — name is a typed string prop */}
      <Greeting name="Pamela" />

      {/* Code 02 — the class component with typed state */}
      <Counter />
    </div>
  );
}

export default App;
