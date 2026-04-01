import { Routes, Route } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";



const AppRouter = () => {
  return (
    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/app" element={<App />} />
    </Routes>
  );
};

export default AppRouter;