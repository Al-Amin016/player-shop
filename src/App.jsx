import "./App.css";
import Blocks from "./Component/NavbarCover/Blocks";
import Contain from "./Component/Contain/contain";
import Footer from "./Component/Footer/Footer";
import { useState } from "react";
import Purchase from "./pleyr/Purchase";

function App() {
  const [active, setActive] = useState("available");

  const [addMani, setAddMany] = useState(0)
  
  const myAcount =()=>{
    setAddMany(150000 + addMani)
  }
  // console.log(active)
  const dicastMany =(price)=>{
    setAddMany(addMani -price)
    
  }

  const [purchase, setPurchase] = useState([]);
  const handlePrchase = (player) => {


    const isExist = purchase.find(
      (previousItem) => previousItem.id === player.id
    );
    if (!isExist) {
      setPurchase([...purchase, player]);
    } else {
      alert("Players alredi available");
    }
  };
  const [active2, setActive2] = useState(true);
  const [players, setPlayers] = useState([])
  return (
    <>
      <Blocks
      myAcount={myAcount}
      addMani={addMani}></Blocks>

      <div className="flex justify-between items-center gap-2 mt-8">
        <div className="font-bold text-lg">Available Players</div>
        <div className="flex justify-end gap-2">
          <button
            className={`${active2 && "bg-green-400 px-2 py-2 rounded-l-lg"}`}
            onClick={() => setActive2(true)}
          >
            Available
          </button>
          <button
            className={`${!active2 && "bg-green-400  bg-green-400 px-2 py-2 rounded-r-lg"}`}
            onClick={() => setActive2(false)}
          >
            Selected ({players.length})
          </button>
        </div>
      </div>
      <div>
        {active2 ? (
          <Contain addMani={addMani} dicastMany={dicastMany} players={players} setPlayers={setPlayers}></Contain>
        ) : (
          <Purchase players={players} setPlayers={setPlayers}  setActive2={setActive2}/>
        )}
      </div>
      <Footer></Footer>
    </>
  );
}

export default App;
