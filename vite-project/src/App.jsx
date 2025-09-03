import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ClientDetail from "./components/ClientDetail";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<ClientDetail />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
