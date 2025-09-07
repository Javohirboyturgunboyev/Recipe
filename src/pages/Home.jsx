import Filter from "../components/Filter";
import Input from "../components/Input";

function Home() {
  return (
    <div className="home">
      <a href="#" className="btn">
        Explore
      </a>
      <div className="">
        <Filter />
      </div>
      <div className="">
        <Input />
      </div>
    </div>
  );
}

export default Home;
