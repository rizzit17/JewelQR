import PageTransition from "../components/shared/PageTransition";
import LoginForm from "../components/auth/LoginForm";

export default function LoginPage() {
  return (
    <PageTransition className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6">
      <div className="w-full max-w-6xl">
        <LoginForm />
      </div>
    </PageTransition>
  );
}
