import { useState } from "react";

export default function AddStudent({ setStudents }) {
  const [name, setName] = useState("");
  const [rollno, setRollno] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setStudents((prev) => [
      ...prev,
      { id: prev.length + 1, name, rollno },
    ]);

    setName("");
    setRollno("");
  };

  return (
    <div className="container">
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Roll number"
          value={rollno}
          onChange={(e) => setRollno(e.target.value)}
        />

        <button>Add</button>
      </form>
    </div>
  );
}
