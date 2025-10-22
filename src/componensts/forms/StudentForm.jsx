import React, { useState } from "react";
import "../../styles/Forms.css"
function StudentForm() {
//  const [fname, setFname] = useState("")
//  const [lname, setLname] = useState("")
const [formData, setFormData] = useState({
    name:"",
    age:"",
    isActive:true
});
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log(formData);
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label for="name">First name:</label>
        <br />
        <input type="text" id="name" name="name" onChange={handleChange}/>
        <br />
        <label for="age">Age:</label>
        <br />
        <input type="number" id="age" name="age"onChange={handleChange}/><br />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
export default StudentForm;