import { Link } from "react-router";
import Footer from "../layout/Footer";
import Navbar from "../layout/Navbar";
import Home from "./Home";
import Button from "../ui/Button";

type LinkProps = {
  to: string;
  children: ReactElement;
  className?: string;
};

const NotFound = () => {
  return (
    <div className="font-inter">
      <header className="container mx-auto">
        <Navbar />
      </header>
      <hr className="border-b border-slate-200" />

      <main>
        <div className="min-h-screen flex flex-col justify-center items-center">
          <h1 className="text-5xl font-bold">404</h1>
          <p>Sorry, Page Not Found</p>
          <Link to="/" element={<Home />} className="my-8">
            <Button label="Back to Home" className="py-3 px-10" />
          </Link>
        </div>
      </main>

      <hr className="border-t border-slate-200 shadow-sm" />
      <Footer />
    </div>
  );
};

export default NotFound;
