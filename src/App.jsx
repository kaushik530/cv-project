import { useState } from "react";
import Education from "./Education";
import General from "./General";
import Practical from "./Practical";
import Cv from "./Cv";

function App() {
  const [page, setPage] = useState(0);
  const [person, setPerson] = useState({});

  return (
    <div className="App">
      {page === 0 && (
        <General
          person={person}
          setPerson={setPerson}
          next={() => setPage(1)}
        />
      )}
      {page === 1 && (
        <Practical
          person={person}
          setPerson={setPerson}
          previous={() => setPage(0)}
          next={() => setPage(2)}
        />
      )}
      {page === 2 && (
        <Education
          person={person}
          setPerson={setPerson}
          previous={() => setPage(1)}
          next={() => setPage(3)}
        />
      )}
      {page === 3 && (
        <Cv
          person={person}
          setPerson={setPerson}
          setPage={setPage}
        />
      )}
    </div>
  );
}

export default App;
