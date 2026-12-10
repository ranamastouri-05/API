import { useState } from 'react';

function Search({ onSearchChange }) {
  const [search, setSearch] = useState("");

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearchChange?.(search);
  };

  return (
    <form className="navbar-search" onSubmit={handleSubmit}>
      <input
        type="search"
        placeholder="Nom ou email"
        aria-label="Rechercher un utilisateur par nom ou email"
        value={search}
        onChange={handleSearch}
      />
      <button type="submit">Rechercher</button>
    </form>
  );
}

export default Search;