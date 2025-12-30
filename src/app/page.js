"use client";

import SearchBar from "./components/searchBar/searchBar";
import CardComponent from "./components/cardComponent/cardComponent";
import { useState, useEffect } from "react";

export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchPokemons = async () => {
      const res = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20&offset=0"
      );
      const json = await res.json();

      const detailedPokemons = await Promise.all(
        json.results.map(async (pokemon) => {
          const res = await fetch(pokemon.url);
          return res.json();
        })
      );
      setData(detailedPokemons);
    };
    fetchPokemons();
  }, []);

  return (
    <div className="bg-background font-nunito">
      <main className="flex flex-col">
        <img src="/images/logo.png" className="max-w-80 mx-auto my-9" />
        <SearchBar setData={setData} className={"my-9"} />
        <div className="min-h-px bg-black mx-12 opacity-70"></div>
        <section className="flex flex-wrap justify-center">
          {data.map((pokemon, index) => (
            <CardComponent pokemon={pokemon} key={index} />
          ))}
        </section>
      </main>
    </div>
  );
}
