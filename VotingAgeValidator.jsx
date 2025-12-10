import React, { useState } from "react";
import "../css/VotingAgeValidator.css";

function VotingAgeValidator() {
  const [age, setAge] = useState("");
  const [message, setMessage] = useState("");

  const checkEligibility = () => {
    const ageNum = Number(age);

    if (!age || isNaN(ageNum)) {
      setMessage("Please enter a valid age.");
    } else if (ageNum >= 18) {
      setMessage("You are eligible to vote ");
    } else {
      setMessage("You are NOT eligible to vote ");
    }
  };

  return (
    <div className="validator-container">
      <h2>Voting Age Validator</h2>

      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Enter your age"
        className="age-input"
      />

      <button onClick={checkEligibility} className="check-btn">
        Check Eligibility
      </button>

      {message && <p className="result-message">{message}</p>}
    </div>
  );
}

export default VotingAgeValidator;
