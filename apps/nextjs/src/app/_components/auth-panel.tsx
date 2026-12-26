"use client";

import { useState, type FormEvent } from "react";

type AuthMode = "login" | "signup" | "forgot";

export function AuthPanel() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setNotice("");
    setShowPassword(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(
      mode === "forgot"
        ? "Password reset UI is ready. Email service will be connected later."
        : "Frontend preview only — secure authentication will be connected in the next phase.",
    );
  };

  return (
    <div className="auth-panel">
      {mode !== "forgot" ? (
        <div className="auth-tabs" role="tablist" aria-label="Account access">
          <button
            className={mode === "login" ? "auth-tab is-active" : "auth-tab"}
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            onClick={() => changeMode("login")}
          >
            Sign in
          </button>
          <button
            className={mode === "signup" ? "auth-tab is-active" : "auth-tab"}
            type="button"
            role="tab"
            aria-selected={mode === "signup"}
            onClick={() => changeMode("signup")}
          >
            Create account
          </button>
        </div>
      ) : (
        <button className="auth-back" type="button" onClick={() => changeMode("login")}>
          ← Back to sign in
        </button>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        {mode === "signup" && (
          <label className="auth-field">
            <span>FULL NAME</span>
            <input
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              minLength={2}
              required
            />
          </label>
        )}

        <label className="auth-field">
          <span>EMAIL ADDRESS</span>
          <input
            name="email"
            type="email"
            autoComplete={mode === "login" ? "username" : "email"}
            placeholder="you@example.com"
            required
          />
        </label>

        {mode !== "forgot" && (
          <>
            <label className="auth-field">
              <span>PASSWORD</span>
              <div className="auth-password-wrap">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  placeholder={mode === "login" ? "Enter your password" : "Create a strong password"}
                  minLength={8}
                  required
                />
                <button
                  className="auth-show-password"
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
            </label>
            {mode === "signup" && (
              <label className="auth-field">
                <span>CONFIRM PASSWORD</span>
                <input
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter password again"
                  minLength={8}
                  required
                />
              </label>
            )}
          </>
        )}

        {mode === "login" && (
          <div className="auth-options">
            <label className="auth-remember">
              <input type="checkbox" name="remember" />
              <span>Remember this device</span>
            </label>
            <button className="auth-text-button" type="button" onClick={() => changeMode("forgot")}>
              Forgot password?
            </button>
          </div>
        )}

        <button className="auth-submit" type="submit">
          {mode === "login" ? "SIGN IN" : mode === "signup" ? "CREATE ACCOUNT" : "CONTINUE"}
          <span aria-hidden="true">↗</span>
        </button>
      </form>

      {notice && <p className="auth-notice" role="status">{notice}</p>}

      <p className="auth-legal">
        {mode === "forgot"
          ? "We will add secure email recovery when authentication is connected."
          : "Your account security matters. Authentication setup comes after the frontend."}
      </p>
    </div>
  );
}
