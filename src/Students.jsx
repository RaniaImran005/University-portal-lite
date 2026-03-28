export default function Students({ students }) {
  return (
    <div className="container">
      <h2>Students</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Roll Number</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.rollno}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
