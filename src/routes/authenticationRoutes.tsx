import { Route, Routes } from "react-router-dom";
import LandingScreen from "../components/authentication-screens/landing-screen/landingScreen";

const AuthenticationRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingScreen />} />

    </Routes>
  );
};

export default AuthenticationRoutes;
