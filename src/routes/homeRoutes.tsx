import { Route, Routes } from "react-router-dom";
import HomeScreen from "../components/home-screens/home-page/homePage";
import VendorProfile from "../components/vendor-screens/vendor-profile/vendorProfile";
import EditProfile from "../components/vendor-screens/edit-profile/editProfile";
import AddServices from "../components/vendor-screens/add-services/addServices";
import VendorServices from "../components/vendor-screens/vendor-services/service-screen";

const HomeRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/homescreen" element={<HomeScreen />} />
      <Route path="/vendorProfile" element={<VendorProfile />} />
      <Route path="/editProfile" element={<EditProfile />} />
      <Route path="/addServices" element={<AddServices />} />
      <Route path="/getServices" element={<VendorServices />} />
    </Routes>
  );
};

export default HomeRoutes;
