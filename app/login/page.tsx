import { useState, type FormEvent } from "react";
 
export default function LoginPage() {
  const [dark, setDark] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
 const [showPassword, setShowPassword] = useState(false);
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
 
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
 const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
 
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    try {
      // TODO: replace with your real authentication call
      await new Promise((r) => setTimeout(r, 1000));
      console.log({ email, password, remember });
    } catch {
      setError("We couldn't log you in. Check your details and try again.");
    } finally {
      setLoading(false);
    }
  };
 
  // Theme-dependent classes (light / dark)
  const t = dark
    ? {
        page: "bg-slate-950",
        card: "border-slate-700 bg-slate-900 shadow-black/40",
        heading: "text-white",
        muted: "text-slate-400",
        label: "text-slate-300",
        input:
          "border-slate-600 bg-slate-800 text-slate-100 placeholder-slate-500 focus:border-[#C2A06A] focus:ring-[#C2A06A]/30",
        link: "text-slate-100 hover:text-white",
        toggleText: "text-slate-400 hover:text-white",
        divider: "bg-slate-700",
        social:
          "border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700",
        primary: "bg-[#C2A06A] text-[#0F2A43] hover:bg-[#D2B27E]",
        check: "border-slate-600 bg-slate-800",
      }
    : {
        page: "bg-slate-100",
        card: "border-slate-300 bg-white shadow-slate-300/50",
        heading: "text-[#0F2A43]",
        muted: "text-slate-500",
        label: "text-slate-700",
        input:
          "border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:border-[#0F2A43] focus:ring-[#0F2A43]/20",
        link: "text-[#0F2A43] hover:text-[#1B4468]",
        toggleText: "text-slate-500 hover:text-[#0F2A43]",
        divider: "bg-slate-200",
        social: "border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
        primary: "bg-[#0F2A43] text-white hover:bg-[#1B4468]",
        check: "border-slate-300 bg-white",
      };
 
  const inputClass = `w-full rounded-md border px-3.5 py-2.5 text-sm shadow-sm transition focus:outline-none focus:ring-2 ${t.input}`;
 
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-2">
      {/* Info panel */}
      <aside className="hidden flex-col justify-center bg-[#0F2A43] p-12 text-slate-100 lg:flex">
        <div className="max-w-md">
          <h1 className="font-serif text-4xl leading-tight">
            Your work, exactly where you left it.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            Log in to pick up your projects, review your teams activity and
            manage your account in one place
          </p>
        </div>
      </aside>
 
      {/* Form side — background switches between light and dark */}
      <main
        className={`relative flex min-h-screen items-center justify-center px-6 py-16 transition-colors lg:min-h-0 ${t.page}`}
      >
        {/* Theme toggle */}
        <div
          role="group"
          aria-label="Background theme"
          className={`absolute right-5 top-5 flex rounded-md border p-0.5 text-xs font-medium ${
            dark ? "border-slate-700" : "border-slate-300 bg-white"
          }`}
        >
          {(["Light", "Dark"] as const).map((mode) => {
            const active = (mode === "Dark") === dark;
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={active}
                onClick={() => setDark(mode === "Dark")}
                className={`rounded px-3 py-1.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A06A] ${
                  active
                    ? "bg-[#0F2A43] text-white"
                    : t.toggleText
                } ${active && dark ? "bg-[#C2A06A] text-[#0F2A43]" : ""}`}
              >
                {mode}
              </button>
            );
          })}
        </div>
 
        {/* Bordered form box */}
        <div
          className={`w-full max-w-md rounded-lg border p-8 shadow-lg sm:p-10 ${t.card}`}
        >
          <h2 className={`font-serif text-3xl ${t.heading}`}>Log in</h2>
          <p className={`mt-2 text-sm ${t.muted}`}>
            Dont have an account?{" "}
            <a
              href="/signup"
              className={`font-medium underline decoration-[#C2A06A] underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A06A] ${t.link}`}
            >
              Sign up
            </a>
          </p>
 
          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            {error && (
              <div
                role="alert"
                className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}
 
            <div>
              <label
                htmlFor="email"
                className={`mb-1.5 block text-sm font-medium ${t.label}`}
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={inputClass}
              />
            </div>
 
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className={`block text-sm font-medium ${t.label}`}
                >
                  Password
                </label>
                <a
                  href="/forgot-password"
                  className={`text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A06A] ${t.toggleText}`}
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={`${inputClass} pr-16`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className={`absolute inset-y-0 right-0 px-3.5 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A06A] ${t.toggleText}`}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
 
            <label
              className={`flex cursor-pointer items-center gap-2.5 text-sm ${t.muted}`}
            >
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className={`h-4 w-4 rounded text-[#0F2A43] focus:ring-[#C2A06A] ${t.check}`}
              />
              Keep me logged in on this device
            </label>
 
            {/* Final submit button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full rounded-md px-4 py-2.5 text-sm font-semibold shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A06A] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${t.primary} ${
                dark ? "focus-visible:ring-offset-slate-900" : ""
              }`}
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>
 
          <div className={`my-7 flex items-center gap-4 text-xs ${t.muted}`}>
            <span className={`h-px flex-1 ${t.divider}`} />
            or continue with
            <span className={`h-px flex-1 ${t.divider}`} />
          </div>
 
          <button
            type="button"
            className={`flex w-full items-center justify-center gap-3 rounded-md border px-4 py-2.5 text-sm font-medium shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A06A] ${t.social}`}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
              <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.5 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24z" />
              <path fill="#FBBC05" d="M5.4 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.4a12 12 0 0 0 0 10.8l4-3.1z" />
              <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z" />
            </svg>
            Log in with Google
          </button>
        </div>
      </main>
    </div>
  );
}
