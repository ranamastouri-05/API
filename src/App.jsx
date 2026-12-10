import Users from "./components/Users";
import { useState } from "react";
import AddUser from "./components/AddUser";
import Search from "./components/Search";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Search onSearchChange={setSearchTerm} />
      <AddUser />
      <Users searchTerm={searchTerm} />
    </>
  );
}

export default App;
