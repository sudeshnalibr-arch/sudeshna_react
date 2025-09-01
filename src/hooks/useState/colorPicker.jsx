import React, { useState } from 'react'

export default function ColorPick() {
    const[color,setColor]=useState("red");
    const colors=[
        {label:"Red",value:"#ff0000"},
        {label:"Green",value:"#00ff00"},
        {label:"Blue",value:"#3b09ecff"},
        {label:"Yellow",value:"#eaff00ff"}, 
    ];
    const onChangeFun=(e)=>{
        setColor(e.target.value);
    };
    console.log(color,"color");
  return (
  <>
  <select value={color} onChange={onChangeFun}>
    {colors?.map((color)=>{
       return <option value={color.value}>{color.label}</option>
    })}
  </select>
  <div style={{
    backgroundColor:color,
    width:"100px",
    height:"100px",
    marginTop:"50px",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
  }}>

  </div>
  </>
  )
}

