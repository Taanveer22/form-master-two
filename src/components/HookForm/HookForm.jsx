import useInputState from "../../hooks/useInputState";

const HookForm = () => {
  const [name, handleNameChange] = useInputState("rojoni hooked");
  const [email, handleEmailChange] = useInputState("rojonihooked@gmail.com");
  const [password, handlePasswordChange] = useInputState();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("name data", name);
    console.log("email data", email);
    console.log("password data", password);
  };

  return (
    <div>
      <h1>Hook Form</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={handleNameChange}
          type="text"
          name="name"
        />
        <br />
        <input
          value={email}
          onChange={handleEmailChange}
          type="email"
          name="email"
        />
        <br />
        <input
          value={password}
          onChange={handlePasswordChange}
          type="password"
          name="password"
        />
        <br />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
};

export default HookForm;
