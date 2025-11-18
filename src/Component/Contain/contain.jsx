// import { data } from "autoprefixer";
import { useEffect } from "react";
import { useState } from "react";
import MainContain from "../MainContain/MainContain";

const Contain = ({ players, setPlayers, dicastMany, addMani }) => {
  const [contain, setContain] = useState([]);
  useEffect(() => {
    fetch("players.json")
      .then((res) => res.json())
      .then((data) => setContain(data));
  }, []);
  return (
    <div>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-5 mt-12">
        {contain.map((contain) => (
          <MainContain
            key={contain.id}
            contain={contain}
            players={players}
            setPlayers={setPlayers}
            dicastMany={dicastMany}
            addMani={addMani}
          ></MainContain>
        ))}
      </div>
    </div>
  );
};

export default Contain;
