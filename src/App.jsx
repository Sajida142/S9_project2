import Login from "./components/Login";
import Counter from "./components/Counter";
import "./App.css";

function App() {
  return (
    <div className="split-screen">
      <div className="top-half">
        <Login />
      </div>

      <div className="bottom-half">
        <Counter />
      </div>
    </div>
  )
}

export default App