function App() {
  const students = [
    { id: 101, name: "Lavanya" },
    { id: 102, name: "Jagadeesh" },
    { id: 103, name: "Suresh" },
    { id: 104, name: "Ganesh" },
    { id: 105, name: "Rakesh" },
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Student Records</h1>
      {students.map((student) => (
        <div
          key={student.id}
          style={{
            margin: "8px auto",
            padding: "10px",
            width: "250px",
            border: "1px solid #333",
            borderRadius: "6px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <strong>ID:</strong> {student.id} <br />
          <strong>Name:</strong> {student.name}
        </div>
      ))}
    </div>
  );
}

export default App;
