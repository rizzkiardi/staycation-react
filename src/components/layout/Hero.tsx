import Button from "../ui/Button";
import { Users, Image, Hotel, Crosshair } from "lucide-react";

const Hero = () => {
  return (
    <>
      <div className="container mx-auto flex hero gap-x-5 my-10">
        <div className="w-1/2">
          <h1 className="text-3xl">
            Forget the work,
            <span className="block"> and get your next holiday</span>
          </h1>
          <p className="mb-10 mt-2">
            We provide what you need to enjoy your holiday with family
          </p>
          <Button label="Show Me" />
          <div className="flex gap-x-8 mt-10">
            <div className="block">
              <Users />
              <span>80K traveler</span>
            </div>
            <div className="block">
              <Hotel />
              <span>12K cities</span>
            </div>
            <div className="block">
              <Crosshair />
              <span>55K treasure</span>
            </div>
          </div>
        </div>
        <div className="w-1/2 bg-slate-200 rounded-md">
          <div className="w-full h-full flex justify-center items-center">
            <Image size={100} strokeWidth="1" color="#66A3FF" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
