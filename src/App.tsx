import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import HomeRoutes from "./routes/homeRoutes";
import AuthenticationRoutes from "./routes/authenticationRoutes";
import { CircularProgress } from "@mui/material";
import NavigationBar from "./components/shared-components/navigation-bar/navigationBar";
import ErrorBoundary from "./error-handling/errorBoundary";
import { ToastContainer } from "react-toastify";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(
    !!localStorage.getItem("authToken")
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthenticated(!!localStorage.getItem("authToken"));
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setIsAuthenticated(false);
  };

  if (isAuthenticated === null) {
    return (
      <div className="slider-loading-container">
        <CircularProgress style={{ color: "#024749" }} />
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <ToastContainer />
      <Router>
        {isAuthenticated && <NavigationBar handleLogout={handleLogout} />}
        <Routes>
          {isAuthenticated ? (
            <Route path="/*" element={<HomeRoutes />} />
          ) : (
            <Route path="/*" element={<AuthenticationRoutes />} />
          )}

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
};

export default App;
