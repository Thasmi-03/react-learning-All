import React, { useState } from "react";
import "../../styles/Forms.css"
function StudentForm() {
 const [fname, setFname] = useState("")
 const [lname, setLname] = useState("")
    const handleSubmit = (e) =>{
        e.preventDefault()
        console.log(`First Name: ${fname}`);
        console.log(`Last Name:${lname}`);
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label for="fname">First name:</label>
        <br />
        <input type="text" id="fname" name="fname" onChange={(e) => setFname(e.target.value)}/>
        <br />
        <label for="lname">Last name:</label>
        <br />
        <input type="text" id="lname" name="lname" onChange={(e) => setLname(e.target.value)}/><br />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
export default StudentForm;