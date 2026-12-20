import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin";
import { login } from "../actions";

const MSG: Record<string, string> = {
  bad: "That email and password do not match. Please try again.",
  locked: "Too many tries. Please wait 15 minutes and try again.",
};

export default async function Login({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  if (await currentAdmin().catch(() => null)) redirect("/admin/");
  const { e } = await searchParams;
  return (
    <form action={login} className="adm-card adm-login">
      <h1>Log in</h1>
      {e && MSG[e] && <p className="adm-err" role="alert">{MSG[e]}</p>}
      <label>Email<input type="email" name="email" autoComplete="username" required /></label>
      <label>Password<input type="password" name="password" autoComplete="current-password" required /></label>
      <button type="submit">Log in</button>
    </form>
  );
}
