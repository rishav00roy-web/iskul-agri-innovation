import { requireAdmin } from "@/lib/admin";
import { changePassword } from "../actions";

const MSG: Record<string, string> = {
  current: "The current password is not right.",
  short: "The new password needs at least 6 characters.",
  match: "The two new passwords are not the same.",
  same: "Please choose a password different from the current one.",
};

export default async function Password({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const a = await requireAdmin({ allowMustChange: true });
  const { e } = await searchParams;
  return (
    <form action={changePassword} className="adm-card adm-login">
      <h1>{a.mustChange ? "Choose your own password" : "Change password"}</h1>
      {a.mustChange && <p>Before you continue, replace the starting password with one only you know.</p>}
      {e && MSG[e] && <p className="adm-err" role="alert">{MSG[e]}</p>}
      <label>Current password<input type="password" name="current" autoComplete="current-password" required /></label>
      <label>New password (at least 6 letters or digits)<input type="password" name="next" autoComplete="new-password" minLength={6} required /></label>
      <label>New password again<input type="password" name="again" autoComplete="new-password" minLength={6} required /></label>
      <button type="submit">Save password</button>
    </form>
  );
}
