import Card from "./Card";

type SectionHousesProps = {
  titleSectionProps?: string;
};

const SectionHouses = ({ titleSectionProps = "" }: SectionHousesProps) => {
  return (
    <>
      <div className="my-20">
        <div className="mb-2">
          <h2>{titleSectionProps}</h2>
        </div>
        <div className="flex justify-between gap-x-5">
          <Card />
          <Card />
          <Card />
          <Card />
        </div>
      </div>
    </>
  );
};

export default SectionHouses;
