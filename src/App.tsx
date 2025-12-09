import { Routes, Route } from "react-router";
import Home from "./components/pages/Home";
import "./App.css";
import Detail from "./components/pages/Detail";
import NotFound from "./components/pages/NotFound";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail" element={<Detail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
