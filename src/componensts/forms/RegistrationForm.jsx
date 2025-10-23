import React, { useState } from "react";
import "../../styles/RegistrationForm.css";

function RegistrationForm() {
  const defaultValues = {
    fullName: "",
    age: "",
    email: "",
    password: "",
    gender: "",
    country: "",
    skills: [],
    bio: "",
  };

  const countries = [
    "Saudi Arabia",
    "United Kingdom",
    "China",
    "Maldives",
    "Singapore",
  ];

  const skillsList = ["HTML", "CSS", "JS", "React", "Node.js"];

  const [formData, setFormData] = useState(defaultValues);

  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      const nextSkills = checked
        ? [...formData.skills, value]
        : formData.skills.filter((skill) => skill !== value);
      setFormData({ ...formData, skills: nextSkills });
    } else if (type === "radio") {
      setFormData({ ...formData, [name]: value });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData); 
    alert("Form submitted successfully! Check console for JSON data.");
    setFormData(defaultValues); 
  };

  return (
     <div className="form-container">
     
      <form onSubmit={handleSubmit}>
         <h1>Registration Form</h1>

        <label id="fullName">Full Name</label>
        <br />
       <input
  placeholder="Enter your name"
  id="fullName"
  type="text"
  name="fullName"
  value={formData.fullName}
  onChange={handleChange}
/>

        <br /><br />

        <label id="age">Age</label>
        <br />
        <input placeholder="Enter your age"
          id="age"
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />
        <br /><br />

        <label id="email">Email</label>
        <br />
        <input placeholder="Enter your email"
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <br /><br />

        <label id="password">Password</label>
        <br />
        <input placeholder="Enter your password"
          id="password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        <br /><br />
        <label >Gender</label>
        <br />
        <div>
          <label className="gender">
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange}
            />
            Male
          </label>
          <label className="gender">
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={handleChange}
            />
            Female
          </label>
        </div>
        <br /><br />
        <label id="country">Country</label>
        <br /><br />
        <select
          id="country"
          name="country"
          value={formData.country}
          onChange={handleChange}
        >
          <option value="">-- Select Country --</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <br /><br />

        <label>Skills</label>
        <br /><br />
        <div>
          {skillsList.map((skill) => (
            <label key={skill}>
              <input className="skills"
                type="checkbox"
                name="skills"
                value={skill}
                checked={formData.skills.includes(skill)}
                onChange={handleChange}
              />
              {skill}
            </label>
          ))}
        </div>
        <br /><br />

        <label >Bio </label>
        <br />
        <textarea placeholder="Tell something about yourself..."
          id="bio"
          name="bio"
          rows={4}
          value={formData.bio}
          onChange={handleChange}
          maxLength={300}
        />
        <br />

        <button type="submit">Register</button>
      </form>
   </div>

    
  );
}

export default RegistrationForm;
