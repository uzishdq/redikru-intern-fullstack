import "./App.css";
import CardAuth from "./components/auth/card-auth";
import { FormLogin } from "./components/auth/form-auth";

function App() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <h2 className="flex items-center gap-2 self-center font-bold">
          TECH TEST RESULT INTERN FULLSTACK
        </h2>
        <CardAuth
          title="Login to your account"
          description="Enter your email below to login to your account"
          link={{
            label: "Don't have an account? Register",
            href: "/register",
          }}
        >
          <FormLogin />
        </CardAuth>
      </div>
    </div>
  );
}

export default App;
