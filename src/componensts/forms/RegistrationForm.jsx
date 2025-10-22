import React, { useState } from "react";
import "../../styles/RegistrationForm.css";

function StudentForm() {
  const defaultValue = {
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

  const [formData, setFormData] = useState(defaultValue);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      // checkbox group (skills)
      const nextSkills = checked
        ? [...formData.skills, value]
        : formData.skills.filter((s) => s !== value);
      setFormData((prev) => ({ ...prev, skills: nextSkills }));
    } else if (type === "radio") {
      setFormData((prev) => ({ ...prev, [name]: value }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", JSON.stringify(formData, null, 2));
    alert("Form submitted successfully! Check console for JSONdata.");
    setFormData(defaultValue);
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h1>Registration Form</h1>

        <label htmlFor="fullName">Full Name</label>
        <br />
        <input placeholder="Enter your name"
          id="fullName"
          type="text"
          name="fullName"
          value={formData.fullName }
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="age">Age</label>
        <br />
        <input placeholder="Enter your age"
          id="age"
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="email">Email</label>
        <br />
        <input placeholder="Enter your email"
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <br /><br />

        <label htmlFor="password">Password</label>
        <br />
        <input placeholder="Enter your password"
          id="password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        <br /><br />
        <label>Gender</label>
        <br />
        <div>
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange}
            />
            Male
          </label>
          <label>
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
        <label htmlFor="country">Country</label>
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
              <input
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

export default StudentForm;
