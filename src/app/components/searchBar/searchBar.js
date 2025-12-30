import { useState } from "react";

export default function SearchBar({ setData, className }) {
  const [value, setValue] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${value}`);
    const json = await res.json();
    setData([json]);
  }

  return (
    <form className="flex flex-col" onSubmit={handleSubmit}>
      <input
        name="searchBar"
        type="text"
        placeholder="Ex: Charizard"
        className={`text-2xl rounded-lg bg-myGray text-left mx-8 px-3 py-1 ${className}`}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        required
      />
    </form>
  );
}
