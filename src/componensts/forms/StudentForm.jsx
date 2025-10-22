// import React, { useState } from "react";
// import "../../styles/Forms.css"
// function StudentForm() {
// //  const [fname, setFname] = useState("")
// //  const [lname, setLname] = useState("")

// const defaultValue ={
//     name:"",
//     age:"",
//     isActive:true
// };
// const [formData,setFormData]=useState(defaultValue)

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };
//     const handleSubmit = (e) =>{
//         e.preventDefault();
//         console.log(formData);
//         alert("created success!");
//          setFormData (defaultValue)
//     }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <label for="name">First name:</label>
//         <br />
//         <input type="text" id="name" name="name" value={formData.name} onChange={handleChange}/>
//         <br />
//         <label for="age">Age:</label>
//         <br />
//         <input type="number" id="age" name="age" value={formData.age} onChange={handleChange}/><br />
//         <button type="submit">Send</button>
//       </form>
//     </div>
//   );
// }
// export default StudentForm;