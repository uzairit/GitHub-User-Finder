import React, { useEffect, useState } from "react";
import UserCard from "./Components/UserCard";
import Repositories from "./Components/Repositories";
import SearchBar from "./Components/SearchBar";
import { FaGithub } from "react-icons/fa";
import Spinner from "./Spinner";

function App() {
  const [userName, setUserName] = useState("");
  const [userData, setUserData] = useState(null);
  const [userRepo, setUserRepo] = useState([]);
  const [loading, setloading] = useState(false);

  useEffect(() => {
    if (!userName) return;
    setloading(true);

    fetch(`https://api.github.com/users/${userName}`)
      .then((res) => res.json())
      .then((result) => {
        setUserData(result);
        setloading(false);
      })
      .catch(() => setloading(false));

    fetch(`https://api.github.com/users/${userName}/repos`)
      .then((res) => res.json())
      .then((repo) => setUserRepo(repo));
  }, [userName]);

  return (
    <div className="appContainer">
      <div className="header">
        <FaGithub className="logo" />
        <h1>GitHub User Finder</h1>
        <p>Search GitHub profiles and repositories instantly</p>
      </div>

      <SearchBar onSearch={setUserName} />

      <div className="resultsContainer">
        {loading && <Spinner />}
        {!loading && userData && <UserCard userData={userData} />}
        {userData && <Repositories userRepo={userRepo} />}
      </div>
    </div>
  );
}

export default App;
