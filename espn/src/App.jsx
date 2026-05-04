import { useEffect, useState } from "react";
const link =
  "http://site.api.espn.com/apis/site/v2/sports/soccer/usa.1/scoreboard";
function App() {
  const [date, setDate] = useState("");
  const [data, setData] = useState(null);
  useEffect(() => {
    if (date === "") return;
    fetch(link + "?dates=" + date.split("-").join(""))
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        console.log(data);
      });
  }, [date]);

  return (
    <>
      <div>
        <h1>ESPN Soccer Scores</h1>
        <input
          type="date"
          name=""
          id="datepicker"
          onChange={(e) => {
            setDate(e.target.value);
          }}
        />
      </div>
      <div className="scroll-box">{JSON.stringify(data, 2)}</div>
    </>
  );
}

export default App;
