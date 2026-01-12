// UseFieldArrayForm.jsx
import React from "react";
import { useForm, useFieldArray } from "react-hook-form";

const UseFieldArrayForm = () => {
  const { control, register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      users: [{ name: "", email: "", skill: "" }] // initial field
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "users"
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <form 
        onSubmit={handleSubmit(onSubmit)} 
        style={{
          width: "400px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          backgroundColor: "#f9f9f9"
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Dynamic Users Form</h2>

        {fields.map((field, index) => (
          <div 
            key={field.id} 
            style={{ marginBottom: "15px", paddingBottom: "10px", borderBottom: "1px solid #ddd" }}
          >
            <label>Name:</label>
            <input
              type="text"
              placeholder="Name"
              {...register(`users.${index}.name`)}
              style={{ width: "100%", padding: "6px 8px", margin: "5px 0", boxSizing: "border-box" }}
            />
            {errors.users?.[index]?.name && (
              <p style={{ color: "red", fontSize: "12px" }}>{errors.users[index].name.message}</p>
            )}

            <label>Email:</label>
            <input
              type="email"
              placeholder="Email"
              {...register(`users.${index}.email`)}
              style={{ width: "100%", padding: "6px 8px", margin: "5px 0", boxSizing: "border-box" }}
            />
            {errors.users?.[index]?.email && (
              <p style={{ color: "red", fontSize: "12px" }}>{errors.users[index].email.message}</p>
            )}

            <label>Skill:</label>
            <input
              type="text"
              placeholder="Skill"
              {...register(`users.${index}.skill`)}
              style={{ width: "100%", padding: "6px 8px", margin: "5px 0", boxSizing: "border-box" }}
            />
            {errors.users?.[index]?.skill && (
              <p style={{ color: "red", fontSize: "12px" }}>{errors.users[index].skill.message}</p>
            )}

            <button 
              type="button" 
              onClick={() => remove(index)}
              style={{ marginTop: "5px", backgroundColor: "#dc3545", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => append({ name: "", email: "", skill: "" })}
          style={{ marginBottom: "10px", backgroundColor: "#007bff", color: "white", border: "none", padding: "8px 12px", borderRadius: "4px", cursor: "pointer" }}
        >
          Add User
        </button>

        <div>
          <button 
            type="submit" 
            style={{ width: "100%", backgroundColor: "#28a745", color: "white", border: "none", padding: "10px", borderRadius: "4px", cursor: "pointer" }}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default UseFieldArrayForm;
