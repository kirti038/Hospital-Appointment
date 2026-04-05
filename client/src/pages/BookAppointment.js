import { useEffect, useState } from "react";
import API from "../services/api";

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [data, setData] = useState({
    doctorId: "",
    date: "",
    time: "",
  });

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await API.get("/doctors");
        setDoctors(res.data);
      } catch (error) {
        alert("Error fetching doctors");
      }
    };
    fetchDoctors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.doctorId || !data.date || !data.time) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/appointments", data);
      alert("Appointment Booked");
    } catch (error) {
      alert("Error booking appointment");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.heading}>📅 Book Appointment</h2>
        <select
          style={styles.input}
          value={data.doctorId}
          onChange={(e) =>
            setData({ ...data, doctorId: e.target.value })
          }
        >
          <option value="">Select Doctor</option>
          {doctors.map((doc) => (
            <option key={doc._id} value={doc._id}>
              {doc.name}
            </option>
          ))}
        </select>

        <input
          style={styles.input}
          type="date"
          value={data.date}
          onChange={(e) =>
            setData({ ...data, date: e.target.value })
          }
        />

        <input
          style={styles.input}
          type="time"
          value={data.time}
          onChange={(e) =>
            setData({ ...data, time: e.target.value })
          }
        />

        <button style={styles.button}>Book Appointment</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
   background: "linear-gradient(to right, #4facfe, #00f2fe)",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "320px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  heading: {
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#4facfe",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
}; 

