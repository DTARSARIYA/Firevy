import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { ArrowUpRight, Eye, EyeOff, LockKeyhole } from "lucide-react";
import "../styles/Admin.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AdminLogin() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [visiblePasswords, setVisiblePasswords] = useState({});

  const togglePasswordVisibility = (field) => {
    setVisiblePasswords((currentVisibility) => ({
      ...currentVisibility,
      [field]: !currentVisibility[field],
    }));
  };

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    reset: resetLogin,
    formState: { errors: loginErrors, isSubmitting: isLoggingIn },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const {
    register: registerCredentials,
    handleSubmit: handleCredentialsSubmit,
    reset: resetCredentials,
    watch: watchCredentials,
    formState: { errors: credentialErrors, isSubmitting: isChangingCredentials },
  } = useForm({
    defaultValues: {
      currentEmail: "",
      currentPassword: "",
      newEmail: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const newPassword = watchCredentials("newPassword");

  const handleLogin = async ({ email, password }) => {
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Invalid email or password.");
      }

      localStorage.setItem("firevy_admin_token", data.token);
      localStorage.setItem("firevy_admin", JSON.stringify(data.admin));
      sessionStorage.setItem("firevy_admin_logged_in", "true");
      navigate("/admin/dashboard");
    } catch (requestError) {
      setError(
        requestError.message === "Failed to fetch"
          ? "Cannot connect to server. Please check your backend."
          : requestError.message || "Sign in failed. Please try again."
      );
    }
  };

  const handleCredentialsChange = async ({
    currentEmail,
    currentPassword,
    newEmail,
    newPassword: requestedPassword,
  }) => {
    setError("");
    setSuccess("");

    const normalizedNewEmail = newEmail.trim();
    if (!normalizedNewEmail && !requestedPassword) {
      setError("Enter a new email address or a new password.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/change-credentials",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentEmail: currentEmail.trim(),
            currentPassword,
            ...(normalizedNewEmail ? { newEmail: normalizedNewEmail } : {}),
            ...(requestedPassword ? { newPassword: requestedPassword } : {}),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not update credentials.");
      }

      setSuccess(data.message || "Credentials updated. Please sign in again.");
      resetLogin({
        email: normalizedNewEmail || currentEmail.trim(),
        password: "",
      });
      resetCredentials();
      setMode("login");
    } catch (requestError) {
      setError(
        requestError.message === "Failed to fetch"
          ? "Cannot connect to server. Please check your backend."
          : requestError.message || "Could not update credentials."
      );
    }
  };

  const toggleMode = () => {
    setError("");
    setSuccess("");
    setMode((currentMode) =>
      currentMode === "login" ? "change-credentials" : "login"
    );
  };

  const isLoginMode = mode === "login";

  return (
    <div className="admin-app admin-login-page">
      <section className="admin-login-visual">
        <div className="admin-login-brand">
          FIREVY<span>.</span>
        </div>

        <div className="admin-login-visual-content">
          <div className="admin-login-eyebrow">
            FIREVY STUDIO / ADMINISTRATION
          </div>

          <h1>
            Create.
            <br />
            Manage.
            <br />
            <span>Elevate.</span>
          </h1>

          <p>
            Your creative workspace starts here. Manage projects, content and
            enquiries from one central dashboard.
          </p>
        </div>

        <div className="admin-login-visual-footer">
          © {new Date().getFullYear()} FIREVY STUDIO. ALL RIGHTS RESERVED.
        </div>
      </section>

      <section className="admin-login-form-area">
        <div className="admin-login-card">
          <div className="admin-login-mobile-brand">
            FIREVY<span>.</span>
          </div>

          <div className="admin-login-icon">
            <LockKeyhole size={21} />
          </div>

          <h1>{isLoginMode ? "Welcome back." : "Change credentials."}</h1>

          <p>
            {isLoginMode
              ? "Enter your administrator credentials to access your workspace."
              : "Verify your current credentials, then set a new email or password."}
          </p>

          {success && (
            <div className="admin-login-success" role="status">
              {success}
            </div>
          )}

          {error && (
            <div className="admin-login-error" role="alert">
              {error}
            </div>
          )}

          {isLoginMode ? (
            <form onSubmit={handleLoginSubmit(handleLogin)} noValidate>
              <div className="admin-field">
                <label htmlFor="admin-email">EMAIL ADDRESS</label>
                <input
                  id="admin-email"
                  type="email"
                  placeholder="admin@firevy.co"
                  autoComplete="username"
                  aria-invalid={Boolean(loginErrors.email)}
                  aria-describedby={
                    loginErrors.email ? "admin-email-error" : undefined
                  }
                  {...registerLogin("email", {
                    required: "Email address is required.",
                    pattern: {
                      value: EMAIL_PATTERN,
                      message: "Enter a valid email address.",
                    },
                  })}
                />
                {loginErrors.email && (
                  <span className="admin-field-error" id="admin-email-error">
                    {loginErrors.email.message}
                  </span>
                )}
              </div>

              <div className="admin-field">
                <label htmlFor="admin-password">PASSWORD</label>
                <div className="admin-password-input">
                  <input
                    id="admin-password"
                    type={visiblePasswords.login ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    aria-invalid={Boolean(loginErrors.password)}
                    aria-describedby={
                      loginErrors.password ? "admin-password-error" : undefined
                    }
                    {...registerLogin("password", {
                      required: "Password is required.",
                    })}
                  />
                  <button
                    type="button"
                    className="admin-password-toggle"
                    aria-label={
                      visiblePasswords.login ? "Hide password" : "Show password"
                    }
                    aria-controls="admin-password"
                    onClick={() => togglePasswordVisibility("login")}
                  >
                    {visiblePasswords.login ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
                {loginErrors.password && (
                  <span
                    className="admin-field-error"
                    id="admin-password-error"
                  >
                    {loginErrors.password.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="admin-primary-btn"
                disabled={isLoggingIn}
              >
                {isLoggingIn ? "Signing In..." : "Sign In To Dashboard"}
                {!isLoggingIn && (
                  <ArrowUpRight
                    size={17}
                    style={{ verticalAlign: "middle", marginLeft: 8 }}
                  />
                )}
              </button>
            </form>
          ) : (
            <form
              onSubmit={handleCredentialsSubmit(handleCredentialsChange)}
              noValidate
            >
              <div className="admin-field">
                <label htmlFor="current-admin-email">CURRENT EMAIL</label>
                <input
                  id="current-admin-email"
                  type="email"
                  placeholder="admin@firevy.co"
                  autoComplete="username"
                  aria-invalid={Boolean(credentialErrors.currentEmail)}
                  aria-describedby={
                    credentialErrors.currentEmail
                      ? "current-admin-email-error"
                      : undefined
                  }
                  {...registerCredentials("currentEmail", {
                    required: "Current email address is required.",
                    pattern: {
                      value: EMAIL_PATTERN,
                      message: "Enter a valid email address.",
                    },
                  })}
                />
                {credentialErrors.currentEmail && (
                  <span
                    className="admin-field-error"
                    id="current-admin-email-error"
                  >
                    {credentialErrors.currentEmail.message}
                  </span>
                )}
              </div>

              <div className="admin-field">
                <label htmlFor="current-admin-password">
                  CURRENT PASSWORD
                </label>
                <div className="admin-password-input">
                  <input
                    id="current-admin-password"
                    type={
                      visiblePasswords.currentPassword ? "text" : "password"
                    }
                    placeholder="Enter your current password"
                    autoComplete="current-password"
                    aria-invalid={Boolean(credentialErrors.currentPassword)}
                    aria-describedby={
                      credentialErrors.currentPassword
                        ? "current-admin-password-error"
                        : undefined
                    }
                    {...registerCredentials("currentPassword", {
                      required: "Current password is required.",
                    })}
                  />
                  <button
                    type="button"
                    className="admin-password-toggle"
                    aria-label={
                      visiblePasswords.currentPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    aria-controls="current-admin-password"
                    onClick={() => togglePasswordVisibility("currentPassword")}
                  >
                    {visiblePasswords.currentPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
                {credentialErrors.currentPassword && (
                  <span
                    className="admin-field-error"
                    id="current-admin-password-error"
                  >
                    {credentialErrors.currentPassword.message}
                  </span>
                )}
              </div>

              <div className="admin-field">
                <label htmlFor="new-admin-email">NEW EMAIL (OPTIONAL)</label>
                <input
                  id="new-admin-email"
                  type="email"
                  placeholder="Leave blank to keep your current email"
                  autoComplete="email"
                  aria-invalid={Boolean(credentialErrors.newEmail)}
                  aria-describedby={
                    credentialErrors.newEmail
                      ? "new-admin-email-error"
                      : undefined
                  }
                  {...registerCredentials("newEmail", {
                    validate: (value) =>
                      !value.trim() ||
                      EMAIL_PATTERN.test(value.trim()) ||
                      "Enter a valid email address.",
                  })}
                />
                {credentialErrors.newEmail && (
                  <span
                    className="admin-field-error"
                    id="new-admin-email-error"
                  >
                    {credentialErrors.newEmail.message}
                  </span>
                )}
              </div>

              <div className="admin-field">
                <label htmlFor="new-admin-password">
                  NEW PASSWORD (OPTIONAL)
                </label>
                <div className="admin-password-input">
                  <input
                    id="new-admin-password"
                    type={visiblePasswords.newPassword ? "text" : "password"}
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                    aria-invalid={Boolean(credentialErrors.newPassword)}
                    aria-describedby={
                      credentialErrors.newPassword
                        ? "new-admin-password-error"
                        : undefined
                    }
                    {...registerCredentials("newPassword", {
                      validate: (value) =>
                        !value || value.length >= 8
                          ? true
                          : "New password must be at least 8 characters.",
                    })}
                  />
                  <button
                    type="button"
                    className="admin-password-toggle"
                    aria-label={
                      visiblePasswords.newPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    aria-controls="new-admin-password"
                    onClick={() => togglePasswordVisibility("newPassword")}
                  >
                    {visiblePasswords.newPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
                {credentialErrors.newPassword && (
                  <span
                    className="admin-field-error"
                    id="new-admin-password-error"
                  >
                    {credentialErrors.newPassword.message}
                  </span>
                )}
              </div>

              <div className="admin-field">
                <label htmlFor="confirm-admin-password">
                  CONFIRM NEW PASSWORD
                </label>
                <div className="admin-password-input">
                  <input
                    id="confirm-admin-password"
                    type={
                      visiblePasswords.confirmPassword ? "text" : "password"
                    }
                    placeholder="Re-enter your new password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(credentialErrors.confirmPassword)}
                    aria-describedby={
                      credentialErrors.confirmPassword
                        ? "confirm-admin-password-error"
                        : undefined
                    }
                    {...registerCredentials("confirmPassword", {
                      validate: (value) =>
                        (!value && !newPassword) ||
                        value === newPassword ||
                        "Passwords do not match.",
                    })}
                  />
                  <button
                    type="button"
                    className="admin-password-toggle"
                    aria-label={
                      visiblePasswords.confirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    aria-controls="confirm-admin-password"
                    onClick={() => togglePasswordVisibility("confirmPassword")}
                  >
                    {visiblePasswords.confirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
                {credentialErrors.confirmPassword && (
                  <span
                    className="admin-field-error"
                    id="confirm-admin-password-error"
                  >
                    {credentialErrors.confirmPassword.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="admin-primary-btn"
                disabled={isChangingCredentials}
              >
                {isChangingCredentials
                  ? "Updating Credentials..."
                  : "Update Credentials"}
              </button>
            </form>
          )}

          <button
            type="button"
            className="admin-login-switch"
            onClick={toggleMode}
          >
            {isLoginMode ? "Change admin credentials" : "Back to sign in"}
          </button>

          <p className="admin-login-protected">
            Protected administrator access · Firevy Studio
          </p>
        </div>
      </section>
    </div>
  );
}
