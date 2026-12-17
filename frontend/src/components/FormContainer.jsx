import { useState } from "react";

const FormComponent = ({ onStudentAdded }) => {
  const [name, setName] = useState("");
  const [srCode, setSrCode] = useState("");
  const [program, setProgram] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !srCode || !program) {
      alert("Pakiusap, punan ang lahat ng fields (Name, SR Code, Program).");
      return;
    }

    try {
      setSubmitting(true);
      const response = await fetch("http://127.0.0.1:3000/student", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, srCode, program }),
      });

      if (!response.ok) {
        throw new Error("Hindi naidagdag ang estudyante.");
      }

      setName("");
      setSrCode("");
      setProgram("");
      if (onStudentAdded) {
        onStudentAdded();
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("Error sa pagdagdag ng estudyante: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section id="formContainer">
        <form id="studentForm" onSubmit={handleSubmit}>
          <div className="input-field">
            <label htmlFor="name">Student Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="input-field">
            <label htmlFor="srCode">SR Code</label>
            <input
              type="text"
              name="srCode"
              id="srCode"
              value={srCode}
              onChange={(e) => setSrCode(e.target.value)}
              required
            />
          </div>
          <div className="input-field">
            <label htmlFor="program">Student Program</label>
            <input
              type="text"
              name="program"
              id="program"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              required
            />
          </div>
          <div>
            <button type="submit" disabled={submitting}>
              {submitting ? "Adding..." : "Add Student"}
            </button>
          </div>
        </form>
      </section>
    </>
  );
};

export default FormComponent;
