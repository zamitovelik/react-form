import { useState } from "react";

function App() {
  const sports = [
    { name: "Football", icon: "⚽" },
    { name: "Basketball", icon: "🏀" },
    { name: "Tennis", icon: "🎾" },
    { name: "Swimming", icon: "🏊" },
    { name: "Cycling", icon: "🚴" },
  ];

  const [text, setText] = useState("");
  const [list, setList] = useState([]);

  const addItem = (e) => {
    e.preventDefault();
    if (text.length > 1 && list.length > 0) {
      const lastSport = list[list.length - 1];
      lastSport.playerName = text;
      setList([...list]);
      setText("");
    } else if (text.length < 2 && list.length > 0) {
      alert("Минимум 2 символа");
    }
  };

  const selectSport = (sportName) => {
    if (!sportName) return;
    const sportData = sports.find((s) => s.name === sportName);
    setList([...list, { ...sportData, playerName: "" }]);
  };

  const deleteItem = (i) => {
    setList(list.filter((_, index) => index !== i));
  };

  return (
    <>
      <h1>SPORT</h1>
      <div className="form-group">
        <div className="form">
          <select onChange={(e) => selectSport(e.target.value)}>
            <option value="">Join Your Sport Squad!</option>
            {sports.map((sport) => (
              <option key={sport.name} value={sport.name}>
                {sport.icon} {sport.name}
              </option>
            ))}
          </select>
          <form onSubmit={addItem}>
            <input
              type="text"
              placeholder="Type your name..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button>Add Me</button>
          </form>
        </div>
      </div>
      <ul className="list">
        {list.map((sport, i) => (
          <li key={i}>
            <h3>
              {sport.icon} {sport.name}
            </h3>
            <p>{sport.playerName ? sport.playerName : "Be the first to join!"}</p>
            <button onClick={() => deleteItem(i)} className="del">
              ×
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;

