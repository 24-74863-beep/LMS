const ListComponent = ({ data, onStudentDeleted }) => {
  const handleDelete = async (id) => {
    if (!window.confirm("Sigurado ka bang nais mong tanggalin ang estudyanteng ito?")) {
      return;
    }
    try {
      const response = await fetch(`http://127.0.0.1:3000/student/${id}`, {
        method: "DELETE",
      });
      if (response.ok && onStudentDeleted) {
        onStudentDeleted();
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <>
      <section id="listContainer">
        {data && data.length > 0 ? (
          data.map((student) => (
            <article key={student.id} className="list-item">
              <h2>{student.name}</h2>
              <p>{student.program}</p>
              <small>{student.srCode || student.srcode || student.sr_code}</small>
              <button type="button" onClick={() => handleDelete(student.id)}>
                Delete
              </button>
            </article>
          ))
        ) : (
          <p style={{ gridColumn: "span 12", textAlign: "center", padding: "20px" }}>
            Walang estudyante na nahanap sa database.
          </p>
        )}
      </section>
    </>
  );
};

export default ListComponent;
