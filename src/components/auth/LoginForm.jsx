import { useState } from "react";
import { Eye, EyeOff, Gem, KeyRound, Mail, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { loginUser } from "../../firebase/auth";
import { seedDatabase } from "../../firebase/seedData";
import { validateLogin } from "../../utils/validators";
import GoldBorderCard from "../shared/GoldBorderCard";

export default function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [seedLoading, setSeedLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const getRoleHome = (role) => (role === "admin" ? "/admin/dashboard" : "/staff/panel");

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateLogin(form);
    setErrors(validation);

    if (Object.keys(validation).length) {
      toast.error("Please correct the highlighted fields.");
      return;
    }

    try {
      setLoading(true);
      const { profile } = await loginUser(form.email, form.password);
      const requestedPath = location.state?.from?.pathname;
      const roleHome = getRoleHome(profile?.role);
      const canUseRequestedPath =
        requestedPath &&
        requestedPath !== "/login" &&
        ((profile?.role === "admin" && requestedPath.startsWith("/admin")) ||
          ((profile?.role === "staff" || profile?.role === "admin") && requestedPath.startsWith("/staff")));
      const redirectPath = canUseRequestedPath ? requestedPath : roleHome;

      toast.success(`Welcome back${profile?.username ? `, ${profile.username}` : ""}.`);
      navigate(redirectPath, { replace: true });
    } catch (error) {
      toast.error("Invalid email or password.");
      setErrors({ password: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleSeed = async () => {
    try {
      setSeedLoading(true);
      await seedDatabase();
      toast.success("Seed data created.");
    } catch (error) {
      toast.error(error.message || "Failed to seed database.");
    } finally {
      setSeedLoading(false);
    }
  };

  return (
    <GoldBorderCard className="grid overflow-hidden lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative hidden min-h-[640px] overflow-hidden bg-[radial-gradient(circle_at_top,rgba(240,208,96,0.2),transparent_40%),linear-gradient(180deg,rgba(201,168,76,0.12),transparent)] p-10 lg:block">
        <div className="absolute inset-0 bg-diamond-pattern bg-[length:60px_60px] opacity-60" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-primary">
              <Gem size={22} />
            </div>
            <div>
              <p className="font-display text-3xl text-accent">JewelQR</p>
              <p className="text-sm text-muted">Jewelry QR Composition Intelligence</p>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-md flex-col items-center gap-8 text-center">
            <div className="relative h-72 w-72">
              <svg viewBox="0 0 300 300" className="h-full w-full">
                <defs>
                  <linearGradient id="goldLine" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f0d060" />
                    <stop offset="100%" stopColor="#c9a84c" />
                  </linearGradient>
                </defs>
                <circle cx="150" cy="150" r="114" fill="none" stroke="url(#goldLine)" strokeWidth="1" opacity="0.4" />
                <path d="M150 30 228 84 246 176 150 270 54 176 72 84Z" fill="none" stroke="url(#goldLine)" strokeWidth="3" />
                <path d="M72 84h156M54 176h192M150 30v240M72 84l78 92 78-92" fill="none" stroke="url(#goldLine)" strokeWidth="2" opacity="0.8" />
              </svg>
            </div>
            <div>
              <h2 className="font-display text-4xl text-text">Luxury inventory control for modern jewelry retail.</h2>
              <p className="mt-4 text-base leading-7 text-muted">
                Secure staff access, instant QR composition, and transparent customer pricing in one premium workspace.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center text-sm text-muted">
            <div className="rounded-2xl border border-border bg-card/40 p-4">Cloud Inventory</div>
            <div className="rounded-2xl border border-border bg-card/40 p-4">Dynamic Pricing</div>
            <div className="rounded-2xl border border-border bg-card/40 p-4">Customer QR Reveal</div>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-10">
        <div className="mx-auto flex min-h-[640px] w-full max-w-md flex-col justify-center">
          <div className="mb-8 lg:hidden">
            <p className="font-display text-3xl text-accent">JewelQR</p>
            <p className="mt-2 text-sm text-muted">Jewelry QR Composition Intelligence</p>
          </div>
          <div className="mb-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.3em] text-accent">
              <Sparkles size={14} />
              Secure Access
            </p>
            <h1 className="mt-5 font-display text-4xl text-text">Welcome Back</h1>
            <p className="mt-3 text-sm leading-7 text-muted">
              Sign in to manage inventory, generate QR compositions, and update live pricing.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-text">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={16} />
                <input aria-label="Email" type="email" className="luxury-input pl-11" value={form.email} onChange={(event) => handleChange("email", event.target.value)} placeholder="admin@jewelqr.com" />
              </div>
              {errors.email ? <p className="mt-1 text-sm text-error">{errors.email}</p> : null}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-text">Password</label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={16} />
                <input aria-label="Password" type={showPassword ? "text" : "password"} className="luxury-input pl-11 pr-12" value={form.password} onChange={(event) => handleChange("password", event.target.value)} placeholder="Enter your password" />
                <button aria-label={showPassword ? "Hide password" : "Show password"} type="button" onClick={() => setShowPassword((current) => !current)} className="absolute right-3 top-1/2 inline-flex min-h-9 min-w-9 -translate-y-1/2 items-center justify-center rounded-xl text-muted transition hover:bg-primary/50 hover:text-text">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password ? <p className="mt-1 text-sm text-error">{errors.password}</p> : null}
            </div>

            <button type="submit" disabled={loading} className="luxury-button w-full">
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {import.meta.env.DEV ? (
            <button type="button" onClick={handleSeed} disabled={seedLoading} className="mt-4 min-h-11 rounded-2xl border border-border bg-primary/60 px-4 text-sm font-medium text-text transition hover:border-accent/50">
              {seedLoading ? "Seeding..." : "Seed Database"}
            </button>
          ) : null}
        </div>
      </div>
    </GoldBorderCard>
  );
}
