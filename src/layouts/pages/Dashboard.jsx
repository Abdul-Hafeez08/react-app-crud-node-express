import React from "react";
import { Link, Outlet } from "react-router-dom";

const Dashboard = () => {
  const styles = {
    container: {
      display: "flex",
      height: "100vh",
      fontFamily: "Arial, sans-serif",
    },
    sidebar: {
      width: "220px",
      backgroundColor: "#1e293b",
      color: "white",
      padding: "20px",
      display:"flex",
      flexDirection:"column"
    },
    sidebarItem: {
      margin: "15px 0",
      color:"white",
      cursor: "pointer",
    },
    main: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
    },
    navbar: {
      height: "60px",
      backgroundColor: "#0f172a",
      color: "white",
      display: "flex",
      alignItems: "center",
      padding: "0 20px",
      justifyContent: "space-between",
    },
    content: {
      padding: "20px",
      backgroundColor: "#f1f5f9",
      flex: 1,
    },
    card: {
      backgroundColor: "white",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      marginBottom: "20px",
    },
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2>MyApp</h2>
        <Link to={''} style={styles.sidebarItem}>Dashboard</Link>
        <Link to={'users'} style={styles.sidebarItem}>Users</Link>
        <Link to={'/dashboard/settings'} style={styles.sidebarItem}>Settings</Link>
      </div>

      {/* Main Section */}
      <div style={styles.main}>
        {/* Navbar */}
        <div style={styles.navbar}>
          <h3>Dashboard</h3>
          <span>User</span>
        </div>

        {/* Content */}
        <div style={styles.content}>
          <Outlet/>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;