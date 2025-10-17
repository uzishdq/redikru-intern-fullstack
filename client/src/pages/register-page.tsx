import CardAuth from "@/components/auth/card-auth";
import { FormRegister } from "@/components/auth/form-auth";
import { ROUTES } from "@/lib/constant";

export default function RegisterPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <CardAuth
          title="Register to create account"
          description="Enter your email below to register to your account"
          link={{
            label: "Have an account? Login",
            href: ROUTES.PUBLIC.LOGIN,
          }}
        >
          <FormRegister />
        </CardAuth>
      </div>
    </div>
  );
}
