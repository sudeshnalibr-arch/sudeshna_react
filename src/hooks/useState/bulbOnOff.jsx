import React, { useState } from 'react';

export default function BulbOnOff() {
    const [bulbState,setBulbState] = useState(false);
    console.log(bulbState)

    const bulbOnOff = () =>{
        setBulbState(!bulbState);
    }
  return (
    <>
    <div>
        {bulbState ? <img src="../src/pictBulb1.jpg" alt="bulbOn"/> : <img src="../src/pictBulb.jpg" alt="bulbOff"/>}
    </div>
    <button onClick={bulbOnOff}>Click Me</button>
    </>
    
  );
}
