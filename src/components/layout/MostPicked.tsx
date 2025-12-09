import Card from "./Card";

const MostPicked = () => {
  return (
    <>
      <div className="my-20 mb-2">
        <h2>Most Picked</h2>
      </div>
      <div className="grid grid-cols-3 grid-rows-2 gap-x-5 gap-y-5">
        <div className="row-span-2">
          <Card />
        </div>
        <div>
          <Card />
        </div>
        <div>
          <Card />
        </div>
        <div className="col-start-2 row-start-2">
          <Card />
        </div>
        <div className="col-start-3 row-start-2">
          <Card />
        </div>
      </div>
    </>
  );
};

export default MostPicked;
