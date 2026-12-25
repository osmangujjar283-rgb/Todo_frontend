

import { useState } from "react";
import "../style/Signup.css";

function Signup({ onShowLogin }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(

        `${import.meta.env.VITE_API_URL}/api/auth/signup`,

        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      // setMessage(data.message || "Account created successfully!");

      // setFormData({
      //   name: "",
      //   email: "",
      //   password: ""
      // });
      setEmailSent(true);

      setFormData({
        name: "",
        email: "",
        password: ""
      });

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  
if (emailSent) {
  return (
    <div className="signup-page">
      <div className="signup-card email-confirmation">

        <div className="signup-brand">
          <div className="signup-logo">T</div>
          <h2>TodoFlow</h2>
        </div>

        <h1>Check Your Email!</h1>

        <p>
          Your TodoFlow account has been created successfully.
        </p>

        <p>
          We've sent a verification link to your email address.
          Please check your inbox and click the Verify Email button.
        </p>

        <p className="email-expiry">
          Your verification link expires in 15 minutes.
        </p>

        <button
          type="button"
          className="signup-button"
          onClick={onShowLogin}
        >
          Back to Login
        </button>

      </div>
    </div>
  );
}

return (
  <div className="signup-page">

    <div className="signup-card">

      <div className="signup-brand">
        <div className="signup-logo">T</div>
        <h2>TodoFlow</h2>
        <p>Organize your day. Achieve more.</p>
      </div>

      <div className="signup-heading">
        <h1>Create Account</h1>
        <p>Join TodoFlow and manage your daily tasks.</p>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="signup-field">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="signup-field">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="signup-field">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {error && (
          <p className="signup-error">{error}</p>
        )}

        {message && (
          <p className="signup-success">{message}</p>
        )}

        <button
          type="submit"
          className="signup-button"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

      </form>

      <div className="signup-footer">
        <p>
          Already have an account?

          <button
            type="button"
            className="login-link"
            onClick={onShowLogin}
          >
            Login
          </button>
        </p>
      </div>

    </div>

  </div>
);

}

export default Signup;
