import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Zod schema
const schema = z.object({
  name: z.string().nonempty("Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  contactNo: z
    .string()
    .regex(/^[0-9]{10}$/, "Contact number must be 10 digits"),
});

const SignupForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <>
      {/* 1️⃣ Internal CSS */}
      <style>{`
        .form-container {
          max-width: 400px;
          margin: 50px auto;
          padding: 20px;
          border: 1px solid #ccc;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          font-family: Arial, sans-serif;
          background-color: #f9f9f9;
        }
        .form-container h2 {
          text-align: center;
          color: #333;
          margin-bottom: 20px;
        }
        .form-group {
          margin-bottom: 15px;
        }
        .form-group label {
          display: block;
          margin-bottom: 5px;
          font-weight: bold;
        }
        .form-group input {
          width: 100%;
          padding: 8px 10px;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 14px;
        }
        .form-group input:focus {
          border-color: #007bff;
          outline: none;
          box-shadow: 0 0 5px rgba(0,123,255,0.5);
        }
        .error-message {
          color: red;
          font-size: 12px;
          margin-top: 5px;
        }
        button {
          width: 100%;
          padding: 10px;
          background-color: #007bff;
          color: white;
          border: none;
          border-radius: 4px;
          font-size: 16px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        button:hover {
          background-color: #0056b3;
        }
      `}</style>

      {/* 2️⃣ Form */}
      <div className="form-container">
        <h2>SignupForm</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Name */}
          <div className="form-group">
            <label>Name:</label>
            <input type="text" {...register("name")} placeholder="Name" />
            {errors.name && <p className="error-message">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email:</label>
            <input type="email" {...register("email")} placeholder="Email" />
            {errors.email && <p className="error-message">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password:</label>
            <input type="password" {...register("password")} placeholder="Password" />
            {errors.password && <p className="error-message">{errors.password.message}</p>}
          </div>

          {/* Contact Number */}
          <div className="form-group">
            <label>Contact No:</label>
            <input type="text" {...register("contactNo")} placeholder="Contact Number" />
            {errors.contactNo && <p className="error-message">{errors.contactNo.message}</p>}
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
};

export default SignupForm;
