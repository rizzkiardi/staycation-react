import { Image, Star } from "lucide-react";
import Button from "../ui/Button";

const HappyFamily = () => {
  return (
    <>
      <div className="container mx-auto flex  gap-x-10 my-20">
        <div className="w-5/6 mx-auto bg-slate-200 rounded-md">
          <div className="w-full h-full flex justify-center items-center">
            <Image size={50} strokeWidth="1" color="#66A3FF" />
          </div>
        </div>
        <div>
          <p className="title text-sm mb-3">Happy Family</p>
          <div className="flex my-3">
            <Star fill="#000" />
            <Star fill="#000" />
            <Star fill="#000" />
            <Star fill="#000" />
            <Star fill="#000" />
          </div>
          <h3 className="text-xl my-5">
            What a great trip with my family and I should try again and again
            next time soon ...
          </h3>
          <p className="user text-sm mb-3">Angga UI Designer</p>
          <Button label="Read Story" />
        </div>
      </div>
    </>
  );
};

export default HappyFamily;
