import { Link } from "react-router-dom";

export default function Dashboard() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🏥 Hospital Dashboard</h1>
      <p style={styles.subText}>Manage your appointments easily</p>

      <div style={styles.grid}>
        
        <Link to="/book" style={styles.link}>
          <div style={styles.card}>
            <h3>📅 Book Appointment</h3>
            <p>Schedule a new appointment with doctor</p>
          </div>
        </Link>

        <Link to="/appointments" style={styles.link}>
          <div style={styles.card}>
            <h3>📋 View Appointments</h3>
            <p>Check your booked appointments</p>
          </div>
        </Link>

        <div style={styles.card} onClick={handleLogout}>
          <h3>🚪 Logout</h3>
          <p>Securely logout from system</p>
        </div>

      </div>
    </div>
  );
}



const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px",
    background: "linear-gradient(to right, #4facfe, #00f2fe)",
    textAlign: "center",
  },
  heading: {
    color: "#fff",
    marginBottom: "10px",
  },
  subText: {
    color: "#eee",
    marginBottom: "30px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    cursor: "pointer",
    transition: "0.3s",
  },
  link: {
    textDecoration: "none",
    color: "black",
  },
};

