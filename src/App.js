import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UsersList from "./UsersList";
import UserDetails from "./UserDetails"; // <- new page
import AddUser from "./AddUser";
import Navbar from "./Navbar";

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<UsersList />} />
          <Route path="/user/:id" element={<UserDetails />} />
          <Route path="/add" element={<AddUser />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
