import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Home from "./Home";
import Students from "./Students";
import AddStudent from "./AddStudent";
import Profiles from "./Profiles";

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rania Imran", rollno: "CT-23005" },
    { id: 2, name: "Sarah Imran", rollno: "CT-23006" },
  ]);

  return (
    <BrowserRouter>
      <nav className="nav">
        <Link to="/">Home &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</Link>
        <Link to="/students">Students&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</Link>
        <Link to="/add">Add Student &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</Link>
        <Link to="/profiles">Profiles</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students students={students} />} />
        <Route path="/add" element={<AddStudent setStudents={setStudents} />} />
        <Route path="/profiles" element={<Profiles students={students} />} />
      </Routes>
    </BrowserRouter>
  );
}
