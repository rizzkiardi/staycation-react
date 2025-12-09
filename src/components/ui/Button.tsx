type ButtonProps = {
  label: string;
  className?: string;
};

const Button = ({ label, className }: ButtonProps) => {
  return (
    <>
      <button
        className={`px-5 py-1 bg-indigo-500 text-[#ffffff] rounded-sm cursor-pointer ${className}`}
      >
        {label}
      </button>
    </>
  );
};

export default Button;
