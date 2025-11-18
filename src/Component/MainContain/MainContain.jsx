const MainContain = ({ contain, players, setPlayers, dicastMany, addMani }) => {
  const { country, img, category, name, price, hand_bat, ratings } = contain;

  const selectPlayer = (contain) => {
    const isPlayer = players.find(player => player.id === contain.id);
    if(addMani < price){
      alert("not available many")
    }
    else{
      if(isPlayer) {
        alert("This player already exist")
      } else {
        dicastMany(contain.price)
        setPlayers([...players, contain])
      }
    }
    console.log(addMani)
  }
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-xl border-2">
        <figure></figure>
        <div className="card-body">
          <img className="rounded-2xl" src={img} alt={name} />
          <h2 className="rounded-2xl font-bold">
            {" "}
            <img
              src="https://img.icons8.com/?size=30&id=98957&format=png"
              alt=""
            />
            {name}
          </h2>
          <div className="flex justify-between">
            <div className="flex items-center gap-3">
              <img
                src="https://img.icons8.com/?size=24&id=94739&format=png"
                alt=""
              />
              <p className="textl">{country}</p>
            </div>
            <div className="border-2 px-4 py-2 rounded-2xl">{category}</div>
          </div>
          <hr />
          <h2 className="text-lg font-semibold justify-center">Rating</h2>
          <div className="grid grid-cols-2 gap-5">
            <h2 className="text-lg font-semibold">{hand_bat}</h2>
            <h2 className="text-lg text-gray-500 font-semibold">{hand_bat}</h2>
            <h2 className="text-lg font-semibold mt-2">Price: ${price}.00</h2>
            <button
              onClick={() =>selectPlayer(contain)}
              className="border-2 px-5 py-2 rounded-2xl"
            >
              Choose Player
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContain;
