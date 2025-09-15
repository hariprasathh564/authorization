import { useForm } from "react-hook-form";
import "../components/register.css";
import"../components/register.css"

const RegisterForm = () => {
  const {register,handleSubmit,formState: { errors },} = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Registration Successful");
  };

  return (
    <div className="form-container">
      <form autoComplete="off" onSubmit={handleSubmit(onSubmit)}>
        <h1>Create Account</h1>


        <label htmlFor="name">Name</label>
        <input type="text" id="name" {...register("name", { required: "Name is required" })} placeholder="Enter your name"/>
        <p>{errors.name?.message}</p>




        <label htmlFor="email">Email</label>
        <input type="email" id="email" {...register("email", { required: "Email is required",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email format"} })}
          placeholder="Enter your email" />
        <p>{errors.email?.message}</p>




        <label htmlFor="password">Password</label>
        <input type="password" id="password" {...register("password", {required: "Password is required"})}
          placeholder="Enter your password" />
        <p>{errors.password?.message}</p>





        <label htmlFor="confirmPassword">Confirm Password</label>
        <input type="password" id="confirmPassword"  {...register("confirmPassword", { 
          required: "Confirm password is required",
            validate: (value, formValues) =>
              value === formValues.password || "Passwords do not match",
          })}
          placeholder="Confirm your password"  />
        <p>{errors.confirmPassword?.message}</p>




        <button type="submit">createaccount</button>
      </form>
    </div>
  )
};

export default RegisterForm;
