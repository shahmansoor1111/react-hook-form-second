import React from "react";
import { useForm } from "react-hook-form";
import "./App.css"; // <-- CSS file import

const App = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
   alert("Form submitted succecfully")
   console.log(data)
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit(onSubmit)} className="form-box">
        <h2>🌿 Registration Form</h2>

        <div className="form-group">
          <label>First Name:</label>
          <input
            {...register("firstName", { required: "First name is required" })}
          />
          {errors.firstName && (
            <p className="error">{errors.firstName.message}</p>
          )}
        </div>

        <div className="form-group">
          <label>Last Name:</label>
          <input
            {...register("lastName", { required: "Last name is required" })}
          />
          {errors.lastName && (
            <p className="error">{errors.lastName.message}</p>
          )}
        </div>

        <div className="form-group">
          <label>Phone Number:</label>
          <input
            {...register("phone", {
              required: "Phone number is required",
              maxLength: { value: 11, message: "11 digits required" },
              minLength: { value: 11, message: "11 digits required" },
              pattern: { value: /^[0-9]+$/, message: "Only numbers allowed" },
            })}
          />
          {errors.phone && <p className="error">{errors.phone.message}</p>}
        </div>

        <div className="form-group">
          <label>Age:</label>
          <input
            type="number"
            {...register("age", {
              min: { value: 18, message: "Age should be at least 18" },
              max: { value: 40, message: "Age should not exceed 40" },
            })}
          />
          {errors.age && <p className="error">{errors.age.message}</p>}
        </div>
        <div>
         <label></label>
        </div>

        <button type="submit" className="btn">
          Submit
        </button>
      </form>
    </div>
  );
};

export default App;
