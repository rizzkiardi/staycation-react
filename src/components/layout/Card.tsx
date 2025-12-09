import { Image } from "lucide-react";

const Card = ({ className = "" }) => {
  return (
    <>
      <div className="relative w-full h-full bg-slate-200 rounded-md">
        <div className={`flex justify-center items-center  ${className}`}>
          <Image size={50} strokeWidth="1" color="#66A3FF" />
        </div>
        <div className="px-5 py-5">
          <div className="title">Village Cidadas</div>
          <div className="address">Bogor, Indonesia</div>
        </div>
      </div>
    </>
  );
};

export default Card;
