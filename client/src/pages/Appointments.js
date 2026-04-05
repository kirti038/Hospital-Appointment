import { useEffect, useState } from "react";
import API from "../services/api";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    try {
      const res = await API.get("/appointments");
      setAppointments(res.data);
    } catch (error) {
      alert("Error fetching appointments");
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCancel = async (id) => {
    try {
      await API.delete(`/appointments/${id}`);
      alert("Appointment Cancelled");
      fetchAppointments();
    } catch (error) {
      alert("Error cancelling appointment");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Appointments</h2>

      {appointments.length === 0 ? (
        <p style={styles.noData}>No Appointments Found</p>
      ) : (
        <div style={styles.grid}>
          {appointments.map((a) => (
            <div key={a._id} style={styles.card}>
              <h3 style={styles.title}>
                {a.doctorId?.name || "Doctor"}
              </h3>

              <p><b>Patient:</b> {a.patientId?.name}</p>
              <p><b>Date:</b> {a.date}</p>
              <p><b>Time:</b> {a.time}</p>

              <p>
                <b>Status:</b>{" "}
                <span
                  style={{
                    color:
                      a.status === "cancelled" ? "red" : "green",
                  }}
                >
                  {a.status}
                </span>
              </p>

              {a.status !== "cancelled" && (
                <button
                  style={styles.button}
                  onClick={() => handleCancel(a._id)}
                >
                  Cancel Appointment
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


const styles = {
  container: {
    padding: "30px",
    minHeight: "100vh",
    background: "linear-gradient(to right, #4facfe, #00f2fe)",
    
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color:"#FFF",
  },
  noData: {
    textAlign: "center",
    fontSize: "18px",
    color: "gray",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "10px",
    color: "#4facfe",
  },
  button: {
    marginTop: "10px",
    padding: "8px 12px",
    background: "#ff4d4d",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

