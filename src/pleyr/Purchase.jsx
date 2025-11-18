import { MdDelete } from "react-icons/md";

const Purchase = ({ players, setPlayers, setActive2}) => {
  const removeHandler = (id) => {
    console.log({playerId: id});
    const isPlayer = players.find((pl) => pl.id === id);
    if (isPlayer) {
      const filteredPlayer = players.filter((pl) => pl.id !== id);
      setPlayers(filteredPlayer);
    } else {
      alert("Player not found!");
    }
  };
  return (
   <div>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
      <div> 
      {players?.map((player, idx) => (
        <div key={idx} className="flex justify-between border-2 ">
          <img className="w-32 px-2 py-2 rounded-2xl  mt-3" src={player.img} alt="Player" />
          <button className="mr-3" onClick={() => removeHandler(player.id)}><MdDelete /></button>
          
        </div>
      ))}
      </div>
    </div>
    <button
    className="mt-3  bg-green-400 px-2 py-2 rounded-l-lg"
    onClick={() => setActive2(true)}
    >
    Add more playr
</button>
   </div>
  );
};

export default Purchase;

