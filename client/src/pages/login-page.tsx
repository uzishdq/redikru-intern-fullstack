import CardAuth from "@/components/auth/card-auth";
import { FormLogin } from "@/components/auth/form-auth";
import { ROUTES } from "@/lib/constant";

export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <CardAuth
          title="Login to your account"
          description="Enter your email below to login to your account"
          link={{
            label: "Don't have an account? Register",
            href: ROUTES.PUBLIC.REGISTER,
          }}
        >
          <FormLogin />
        </CardAuth>
      </div>
    </div>
  );
}
