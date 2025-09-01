import React, {useState} from 'react';

export default function InputSubmit() {
   const [inputText, setInputText] = useState("")
    const handleChange = (e) =>{
        setInputText(e.target.value);
       
    }
    const handleClick = () =>{
         alert(inputText);
    }
  return (
    <>
    <div>
      <input type="text" onChange={handleChange}  style={{height:"40px",width:"200px",marginRight:"20px",
        border:"2px solid #8f8c8cff",borderRadius:"10px",fontSize:"20px"}}/>
      <button type='submit' onClick={handleClick} style={{height:"42px"}}>SUBMIT</button>
    </div>
    </>
    
  );
}

