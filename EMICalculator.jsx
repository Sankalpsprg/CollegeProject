import React, { useState } from 'react';
import axios from 'axios';

const EMICalculator = () => {
  // 1. States for Input
  const [amount, setAmount] = useState(500000);
  const [tenure, setTenure] = useState(60);

  // 2. Simple EMI Calculation Logic (Approx)
  const emi = Math.round(amount / tenure); 

  // 3. APPLY FUNCTION (Main Part)
  const handleApply = () => {
    const data = {
      customerName: "Rahul Sharma", 
      email: "rahul@test.com",
      loanAmount: amount,
      tenure: tenure
    };

    // React se Spring Boot ko data bhejna
    axios.post('http://localhost:8080/api/applications/submit', data)
      .then(res => alert("Application Saved! ID: " + res.data.id))
      .catch(err => alert("Error: Backend chalu hai?"));
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', textAlign: 'center' }}>
      <h2>EMI Calculator</h2>
      
      <p>Amount: <b>₹{amount}</b></p>
      <input type="range" min="100000" max="2000000" step="50000" 
             value={amount} onChange={(e) => setAmount(e.target.value)} />

      <p>Tenure: <b>{tenure} Months</b></p>
      <input type="range" min="12" max="84" step="12" 
             value={tenure} onChange={(e) => setTenure(e.target.value)} />

      <h3 style={{ color: 'red' }}>Estimated EMI: ₹{emi}/mo</h3>

      {/* Button jo function chalayega */}
      <button onClick={handleApply} 
              style={{ background: 'red', color: 'white', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>
        APPLY NOW
      </button>
    </div>
  );
};

export default EMICalculator;