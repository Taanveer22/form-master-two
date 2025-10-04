import "./App.css";
import ReusableForm from "./components/ReusableForm/ReusableForm";
import HookFormTwo from "./components/HookFormTwo/HookFormTwo";
import HookForm from "./components/HookForm/HookForm";
import RefForm from "./components/RefForm/RefForm";
import SimpleForm from "./components/SimpleForm/SimpleForm";
import StatefulForm from "./components/StatefulForm/StatefulForm";

function App() {
  const handleSignUpSubmit = (data) => {
    console.log("sign up data", data);
  };

  const handleProfileUpdateSubmit = (data) => {
    console.log("profile update data", data);
  };

  return (
    <>
      <h1>Vite + React</h1>
      <SimpleForm></SimpleForm>
      <StatefulForm></StatefulForm>
      <RefForm></RefForm>
      <HookForm></HookForm>
      <HookFormTwo></HookFormTwo>
      <ReusableForm
        // formTitle="sign up"
        handleSubmit={handleSignUpSubmit}
      >
        <div>
          <h2>sign up</h2>
          <p>please sign up your profile now</p>
        </div>
      </ReusableForm>

      <ReusableForm
        // formTitle="profile update"
        submitBtnText="update"
        handleSubmit={handleProfileUpdateSubmit}
      >
        <div>
          <h2>profile update</h2>
          <p>always keep your profie update</p>
        </div>
      </ReusableForm>
    </>
  );
}

export default App;
