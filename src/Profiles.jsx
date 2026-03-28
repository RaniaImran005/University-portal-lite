export default function Profiles({ students }) {
  return (
    <div className="cards">
      {students.map((s) => (
        <div className="card" key={s.id}>
          <h3>{s.name}</h3>
          <p>Roll number: {s.rollno}</p>
        </div>
      ))}
    </div>
  );
}
