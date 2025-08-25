import axios from "axios";
import MovieCard from "./components/MovieCard";
import React, { useEffect, useState } from "react";
import Searchicon from "./assets/Searchicon.svg";

const App = () => {
  const [data, setData] = useState([]);
  const url = "http://www.omdbapi.com/";

  const getMovies = async (title) => {
    const response = await axios.get(url, {
      params: {
        apikey: "7fc7b882",
        s: title,
        type: "movie",
      },
    });
    const data = response.data;
    setData(data.Search);
  };

  const [value, setValue] = useState("");

  return (
    <>
      <div className="app">
        <h1>MovieNexus</h1>
        <div className="search">
          <input
            placeholder="search for movies"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
            }}
          />
          <img
            src={Searchicon}
            alt="search"
            onClick={() => {
              value != '' ? getMovies(value) : setData([]);
            }}
          />
        </div>
        {data.length > 0 ? (
          <div className="container">
            {data.map((e, idx) => {
              return <MovieCard key={idx} movie={e} />;
            })}
          </div>
        ):(
          <div className="empty">
            <h2>No movies found!</h2>
          </div>
        )}
      </div>
    </>
  );
};

export default App;
