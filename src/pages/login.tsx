import { useState } from "react";
import signup from "../assets/images/signup.png";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";
import { loginUser } from "../services/authServices";
import { useAuthStore } from "../store/authStore";

export default function Login() {
  const login = useAuthStore((state) => state.login);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      const data = await loginUser({
        username,
        password,
      });

      login(data.token);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container flex flex-col items-center gap-10 py-8 sm:py-12 lg:flex-row lg:justify-between lg:gap-10 lg:py-0">
      <div className="w-full lg:w-auto">
        <img
          src={signup}
          alt="login"
          className="h-auto w-full max-w-[805px] object-contain"
        />
      </div>

      <div className="w-full max-w-[371px] lg:h-[530px] lg:w-[371px]">
        <div>
          <h2 className="text-2xl sm:text-3xl">
            Log in to Exclusive
          </h2>

          <p className="my-3">
            Enter your details below
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex w-full flex-col gap-4"
        >
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="my-3 h-[32px] w-full border-b outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="my-3 h-[32px] w-full border-b outline-none sm:mb-6"
          />

          {error && (
            <p className="text-sm text-red-500">
              {error}
            </p>
          )}

          <div className="flex flex-col items-stretch gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Button
              text={loading ? "Logging in..." : "Log In"}
            />

            <Link
              to="#"
              className="text-center text-sm text-brand-primary sm:text-left"
            >
              Forget Password?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}