
import { useState, useEffect } from "react";
import Signup from "./component/signup";
import Login from "./component/Login";
import Dashboard from "./component/DashBoard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(sessionStorage.getItem("accessToken"))
  );

  const [showLogin, setShowLogin] = useState(true);

  // Store the selected theme
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  // Apply theme to the entire application
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  if (isLoggedIn) {
    return (
      <Dashboard
        onLogout={() => {
          setIsLoggedIn(false);
          setShowLogin(true);
        }}
        theme={theme}
        setTheme={setTheme}
      />
    );
  }

  return showLogin ? (
    <Login
      onLogin={() => setIsLoggedIn(true)}
      onShowSignup={() => setShowLogin(false)}
    />
  ) : (
    <Signup
      onShowLogin={() => setShowLogin(true)}
    />
  );
}

export default App;
