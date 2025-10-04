import useInputStateTwo from "../../hooks/useInputStateTwo";

const HookFormTwo = () => {
  const nameState = useInputStateTwo("sojoni hooked");
  const emailState = useInputStateTwo("sojoni@go.com");
  const passwordState = useInputStateTwo();

  const handleSubmitTwo = (e) => {
    e.preventDefault();
    console.log("name data", nameState.value);
    console.log("email data", emailState.value);
    console.log("password data", passwordState.value);
  };

  return (
    <div>
      <h1>Hook Form 2</h1>
      <form onSubmit={handleSubmitTwo}>
        <input {...nameState} type="text" name="name" />
        <br />
        <input {...emailState} type="email" name="email" />
        <br />
        <input {...passwordState} type="password" name="password" />
        <br />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
};

export default HookFormTwo;
