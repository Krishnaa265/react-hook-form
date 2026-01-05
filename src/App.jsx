import { useForm } from "react-hook-form";

function App() {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm();

  async function onSubmit(data) {
    await new Promise((resolve) => setTimeout(resolve, 5000));
    console.log("submitting the form", data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      {/* First Name */}
      <div>
        <label>First Name:</label>
        <input
          className={errors.firstName ? "input-error" : ""}
          {...register("firstName", {
            required: "First Name is required"
          })}
        />
        {errors.firstName && (
          <p className="error-msg">{errors.firstName.message}</p>
        )}
      </div>

      <br />

      {/* Middle Name */}
      <div>
        <label>Middle Name:</label>
        <input
          {...register("middleName")}
        />
      </div>

      <br />

      {/* Last Name */}
      <div>
        <label>Last Name:</label>
        <input
          className={errors.lastName ? "input-error" : ""}
          {...register("lastName", {
            pattern: {
              value: /^[A-Za-z]+$/i,
              message: "Last Name is not as per the rules"
            }
          })}
        />
        {errors.lastName && (
          <p className="error-msg">{errors.lastName.message}</p>
        )}
      </div>

      <br />

      <input type="submit" disabled={isSubmitting} />

    </form>
  );
}

export default App;
