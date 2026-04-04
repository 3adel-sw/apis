import { Routes, Route } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Main from "../pages/main";
import Top from "../pages/Top";
import Last from "../pages/last";



const AppRouter = () => {
  return (
    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/app" element={<App />} />
      <Route path="/main" element={<Main />} />
      <Route path="/Top" element={<Top />} />
      <Route path="/last" element={<Last />} />
    </Routes>
  );
};

export default AppRouter;