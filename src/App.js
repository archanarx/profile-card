import React from "react";
import profileImage from "./images/profile.jpg";

function App() {
  // Variables
  const name= "Archana";
  const description = "I am a beginner learning React and building simple projects.";

  // Internal CSS (JavaScript object)
  const cardStyle = {
    border: "2px solid #ccc",
    padding: "20px",
    backgroundColor: "#f8f9fa",
    width: "300px",
    borderRadius: "10px",
    textAlign: "Center",
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div style={cardStyle}>
        <h3> {name} </h3>
        <p> {description} </p>

        {/* Internal Image */}
        <img
        src={profileImage}
        alt="Profile"
        className="img-fluid mb-3"
        style={{ width: "150px" }}
        />

        {/* External Image */}
        <img
        src="https://www.reactfileupload.com/img/react.svg"
        alt="React logo"
        className="img-fluid"
        style= {{ width: "150px" }}
        />
      </div>
    </div>
  );
}

export default App;