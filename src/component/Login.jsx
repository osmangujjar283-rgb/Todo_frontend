



import { useState, useEffect } from "react";
import "../style/Login.css";

function Login({ onLogin, onShowSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    if (!window.google) return;

    window.google.accounts.id.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      callback: handleGoogleLogin
    });

    window.google.accounts.id.renderButton(
      document.getElementById("google-signin-button"),
      {
        theme: "outline",
        size: "large",
        text: "continue_with"
      }
    );
  }, []);

  async function handleGoogleLogin(response) {
    try {
      setError("");
      setLoading(true);

      const result = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/google`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify({
            credential: response.credential
          })
        }
      );

      const data = await result.json();

      if (!result.ok) {
        throw new Error(data.message || "Google login failed");
      }

      sessionStorage.setItem("accessToken", data.token);

      onLogin();

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(event) {
    event.preventDefault();

    try {
      setError("");
      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      sessionStorage.setItem("accessToken", data.token);

      onLogin();

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-brand">
          <div className="login-logo">T</div>
          <h2>TodoFlow</h2>
          <p>Organize your day. Achieve more.</p>
        </div>

        <div className="login-heading">
          <h1>Welcome Back!</h1>
          <p>Please login to your account.</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="login-field">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              placeholder="Enter your email"
              onChange={event => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              placeholder="Enter your password"
              onChange={event => setPassword(event.target.value)}
              required
            />
          </div>

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login to Account"}
          </button>

        </form>
        <div className="login-divider">
          <span>OR</span>
        </div>

        <div className="google-login">
          <div id="google-signin-button"></div>
        </div>

        <div className="login-footer">
          <p>
            Don't have an account?
            <button
              type="button"
              className="signup-link"
              onClick={onShowSignup}
            >
              Sign Up
            </button>
          </p>
        </div>

      </div>

    </div>
  );
}

export default Login;
