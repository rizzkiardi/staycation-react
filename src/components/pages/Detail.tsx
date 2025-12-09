import { Link } from "react-router";
import Navbar from "../layout/Navbar";
import Home from "./Home";
import HappyFamily from "../layout/HappyFamily";
import Footer from "../layout/Footer";
import {
  BedDouble,
  Bath,
  Wifi,
  TvMinimal,
  Hotel,
  Microwave,
  Image,
} from "lucide-react";
import Button from "../ui/Button";

const Detail = () => {
  return (
    <>
      <header className="container mx-auto font-inter">
        <Navbar />
      </header>
      <hr className="border-b border-slate-200" />

      <main className="font-inter">
        <div className="">
          <div>
            <div className="container mx-auto flex items-center my-10">
              <div>
                <Link to="/" element={<Home />}>
                  Home
                </Link>{" "}
                <span> / </span>
                <Link to="/detail" element={<Detail />}>
                  Details
                </Link>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 text-center">
                <h2 className="text-2xl">Village Cidadas</h2>
                <p className="text-sm mt-2">Bogor, Indonesia</p>
              </div>
            </div>
            <div className="w-full  bg-slate-200 grid grid-cols-2 grid-rows-2 gap-10 py-20">
              <div className="row-span-2 ">
                <div className="w-full h-full flex justify-center items-center">
                  <Image size={50} strokeWidth="1" color="#66A3FF" />
                </div>
              </div>
              <div className=" ">
                <div className="w-full h-full flex justify-center items-center">
                  <Image size={50} strokeWidth="1" color="#66A3FF" />
                </div>
              </div>
              <div className="col-start-2">
                <div className="w-full h-full flex justify-center items-center">
                  <Image size={50} strokeWidth="1" color="#66A3FF" />
                </div>
              </div>
            </div>
          </div>

          <div className="container mx-auto flex gap-x-15  ">
            <div className="description w-[60%] max-lg:w-[50%] max-lg:gap-10 max-2xl:w-[70%]">
              <p className="my-3">About the place</p>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Expedita id provident quia voluptatibus. Dolores commodi, itaque
                perferendis omnis eos, atque culpa eveniet repellendus sapiente
                assumenda nesciunt quod eum, odio dolorem.
              </p>
              <p className="mt-1">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nam
                maiores eveniet esse deserunt harum commodi earum nisi iste
                porro laboriosam consectetur itaque, dolorem consequuntur
                eligendi exercitationem, optio odit labore eaque deleniti cum
                soluta sequi! Hic optio adipisci suscipit? Neque, provident.
              </p>
              <div className="flex flex-col gap-5 mt-5">
                <div className="flex gap-x-5">
                  <div className="block">
                    <BedDouble />
                    <span>3 bedrooms</span>
                  </div>
                  <div className="block">
                    <Hotel />
                    <span>1 living room</span>
                  </div>
                  <div className="block">
                    <Bath />
                    <span>2 bathrooms</span>
                  </div>
                  <div className="block">
                    <Hotel />
                    <span>1 dining room</span>
                  </div>
                </div>
                <div className="flex gap-x-5">
                  <div className="block">
                    <Wifi />
                    <span>10 mbp/s</span>
                  </div>
                  <div className="block">
                    <Hotel />
                    <span>2 units ready</span>
                  </div>
                  <div className="block">
                    <Microwave />
                    <span>2 refrigerators</span>
                  </div>
                  <div className="block">
                    <TvMinimal />
                    <span>1 television</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="booking-place w-[40%]  max-lg:w-[50%] max-2xl:w-[30%]">
              <div className=" max-lg:flex max-lg:flex-col max-lg:w-full max-2xl:w-full max-2xl:flex max-2xl:flex-col">
                <p className="my-3">Booking place</p>
                <p className="text-lg font-semibold">Start from $280/night</p>
                <div className="my-3 max-lg:w-full max-2xl:w-full">
                  <label htmlFor="">How long you stay?</label>
                  <div>
                    <button className="px-3 py-1 rounded-sm text-white text-md bg-red-600">
                      -
                    </button>

                    <input
                      type="text"
                      className="py-1 px-3 border border-slate-200  md:w-[200px] outline-none focus:border-blue-500 focus:ring-blue-30 active:border-blue-600 rounded-sm"
                      placeholder="2 night"
                    />
                    <button className="px-3 py-1 rounded-sm text-white text-md bg-blue-600">
                      +
                    </button>
                  </div>
                </div>
                <div className="my-3 max-lg:w-full max-2xl:w-full">
                  <label htmlFor="">Pick date</label>
                  <div>
                    <input
                      type="text"
                      className="px-3 py-1 border border-slate-200 rounded-sm max-lg:w-full max-2xl:w-full outline-none focus:border-blue-500 focus:ring-blue-30 active:border-blue-600"
                      placeholder="DatePicker()"
                    />
                  </div>
                </div>
                <p className="my-3">You will pay about $480/2night</p>
                <Button label="Continue to Book" />
              </div>
            </div>
          </div>

          <div className="container mx-auto my-20">
            <p className="text-lg mb-3">Things to do</p>
            {/* <div className="flex justify-between gap-x-5"> */}
            <div className="grid grid-cols-4 gap-x-5">
              <div>
                <div className="py-15 bg-slate-200 rounded-md flex justify-center items-center">
                  <div className="w-full h-full flex justify-center items-center">
                    <Image size={50} strokeWidth="1" color="#66A3FF" />
                  </div>
                </div>
                <p className="text-md">Kebun Park</p>
                <p className="text-sm">nature</p>
              </div>
              <div>
                <div className="py-15 bg-slate-200 rounded-md flex justify-center items-center">
                  <div className="w-full h-full flex justify-center items-center">
                    <Image size={50} strokeWidth="1" color="#66A3FF" />
                  </div>
                </div>
                <p className="text-md">Water Park</p>
                <p className="text-sm">nature</p>
              </div>
              <div>
                <div className="py-15 bg-slate-200 rounded-md flex justify-center items-center">
                  <div className="w-full h-full flex justify-center items-center">
                    <Image size={50} strokeWidth="1" color="#66A3FF" />
                  </div>
                </div>
                <p className="text-md">Kebun Park</p>
                <p className="text-sm">nature</p>
              </div>
              <div>
                <div className="py-15 bg-slate-200 rounded-md flex justify-center items-center">
                  <div className="w-full h-full flex justify-center items-center">
                    <Image size={50} strokeWidth="1" color="#66A3FF" />
                  </div>
                </div>
                <p className="text-md">Water Park</p>
                <p className="text-sm">nature</p>
              </div>
            </div>
          </div>
          <HappyFamily />
        </div>
      </main>

      <hr className="border-t border-slate-200 shadow-sm" />
      <Footer />
    </>
  );
};

export default Detail;
