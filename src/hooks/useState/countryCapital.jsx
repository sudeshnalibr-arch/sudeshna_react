import React, { useState } from 'react'

export default function CountryCapital() {
    const [capital, setCapital]=useState("");
    const capitals = [
        {country:"India", caps:"New Delhi"},
        {country:"Bangladesh", caps:"Dhaka"},
        {country:"Nepal", caps:"Kathmandu"},
        {country:"SriLanka", caps:"Colombo"},
        {country:"Pakistan", caps:"Islamabad"},
        {country:"China", caps:"Beijing"},
    ];
    const onChangeFunc = (e) =>{
      setCapital(e.target.value);
    };
     console.log(setCapital,"capital");

  return (
    <>
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Select a Country</h2>
      
      <select value={capital} onChange={onChangeFunc}>
        <option value="">-- Select --</option>
        {capitals.map((capital) => (
          <option  key={capital.country} value={capital.caps}>
            {capital.country}
          </option>
        ))}
      </select>

      
        <div style={{ marginTop: "20px", color:"#fff" }}>
          <h3></h3>
          <h4>Capital: {capital}</h4>
        </div>
     
    </div>
    </>
    
  )
}
