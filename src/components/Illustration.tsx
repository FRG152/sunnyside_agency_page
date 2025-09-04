import { illustration } from "../constants";

const Illustration = () => {
  return (
    <div className="container_illustration">
      {illustration.map((illustration) => (
        <div className={illustration.image} />
      ))}
    </div>
  );
};

export default Illustration;
