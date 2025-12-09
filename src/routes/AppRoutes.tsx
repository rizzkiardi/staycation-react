import { Route, Routes } from "react-router";
import Home from "../components/pages/Home";
import Detail from "../components/pages/Detail";

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail" element={<Detail />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
