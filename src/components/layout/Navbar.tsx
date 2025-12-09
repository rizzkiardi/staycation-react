import { Link } from "react-router";
import Home from "../pages/Home";
import Detail from "../pages/Detail";

const Navbar = () => {
  return (
    <>
      <nav className="font-inter flex justify-between py-5">
        <div className="logo">
          <a href="" className="font-semibold text-lg">
            STAYCATION
          </a>
        </div>
        <div className="nav-list flex gap-x-5">
          <Link to="/" element={<Home />}>
            Home
          </Link>
          <Link to="/detail" element={<Detail />}>
            Detail
          </Link>
          <a href="" className="">
            Browse by
          </a>
          <a href="" className="">
            Stories
          </a>
          <a href="" className="">
            Agents
          </a>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
