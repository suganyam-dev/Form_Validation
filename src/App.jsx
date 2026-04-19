import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({Name: "",Email: "",Password: "" });
  const [errors, setErrors] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);
  const validateForm = (data) => {
    let errors = {};

    if (!data.Name.trim()) {
      errors.Name = "Name is Required";
    } else if (data.Name.trim().length < 6) {
      errors.Name = "Name must be at least 6 characters";
    }

    if (!data.Email.trim()) {
      errors.Email = "Email is Required";
    } else if (!/\S+@\S+\.\S+/.test(data.Email)) {
      errors.Email = "Invalid Email format (example: abc@gmail.com)";
    } else if (data.Email !== data.Email.toLowerCase()) {
      errors.Email = "Email must be in lowercase";
    }

    if (!data.Password.trim()) {
      errors.Password = "Password is Required";
    } else if (!/^(?=.*[0-9])(?=.*[!@#$%^&*]).{6,}$/.test(data.Password)) {
      errors.Password =
        "Min 6 chars, 1 number & 1 special character required";
    }

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  
  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);

    validateForm(updatedForm); // 👈 key fix
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm(formData)) {
      setIsSubmit(true);

      setFormData({
        Name: "",
        Email: "",
        Password: ""
      });

      setErrors({});
    } else {
      setIsSubmit(false);
    }
  };

  
  const isFormValid =
    formData.Name.trim() &&
    formData.Email.trim() &&
    formData.Password.trim() &&
    /\S+@\S+\.\S+/.test(formData.Email) &&
    formData.Email === formData.Email.toLowerCase() &&
    /^(?=.*[0-9])(?=.*[!@#$%^&*]).{6,}$/.test(formData.Password);

  return (
    <div className="container">
      {isSubmit && (
        <div className="success-msg">
          🎉 Form Submitted Successfully!
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <h1>Registration Form</h1>
        <div className="ui-divider"></div>

        
        <div className="field">
          <label>👤 Name</label>
          <input
            type="text"
            name="Name"
            placeholder="Enter your Name"
            value={formData.Name}
            onChange={handleChange}
          />
          {errors.Name && <span className="error">{errors.Name}</span>}
        </div>

      
        <div className="field">
          <label>📧 Email</label>
          <input
            type="email"
            name="Email"
            placeholder="Enter your Email"
            value={formData.Email}
            onChange={handleChange}
          />
          {errors.Email && <span className="error">{errors.Email}</span>}
        </div>

        
        <div className="field">
          <label>🔒 Password</label>
          <input
            type="password"
            name="Password"
            placeholder="Enter your Password"
            value={formData.Password}
            onChange={handleChange}
          />
          {errors.Password && (
            <span className="error">{errors.Password}</span>
          )}
        </div>

        <button className="ui_button" disabled={!isFormValid}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;