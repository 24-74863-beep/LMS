import { useState, useEffect } from "react";
import FormContainer from "../components/FormContainer";
import HeaderContainer from "../components/HeaderContainer";
import ListContainer from "../components/ListContainer";

const StudentPage = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://127.0.0.1:3000/student");
      if (!response.ok) {
        let errorDetail = `Server returned status ${response.status} (${response.statusText})`;
        try {
          const errorJson = await response.json();
          if (errorJson?.error) {
            errorDetail = errorJson.error;
          }
        } catch (_) {}
        throw new Error(errorDetail);
      }
      const data = await response.json();
      setStudents(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      console.error("Fetch error:", err);
      setError(err.message || "Hindi makakonekta sa backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <>
      <HeaderContainer />
      <FormContainer onStudentAdded={fetchStudents} />
      {loading && <p style={{ textAlign: "center", margin: "20px" }}>Naglo-load ng mga estudyante...</p>}
      {error && <p style={{ textAlign: "center", color: "red", margin: "20px" }}>Error: {error}</p>}
      {!loading && !error && <ListContainer data={students} onStudentDeleted={fetchStudents} />}
    </>
  );
};

export default StudentPage;
