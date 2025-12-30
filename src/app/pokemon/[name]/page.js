import Link from "next/link";

export default async function PokemonPage({ params }) {
  const { name } = await params;

  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

  const pokemon = await res.json();
  return (
    <div>
      <Link
        href={"/"}
        className="fixed top-0 ml-3 mt-3 bg-myGray p-2 rounded-md"
      >
        regresar
      </Link>
      <div className="rounded-md h-96 w-96 mx-auto bg-myGray my-16">
        <img src={pokemon.sprites.front_default} className="w-96 h-96" />
      </div>
      <p className="font-montserrat text-4xl text-center">{pokemon.name}</p>
      <div className="font-montserrat text-2xl my-10 text-center">
        <p className="my-4">Height:{pokemon.height * 10}cm</p>
        <p className="my-4">Weight{pokemon.weight}kg</p>
      </div>
    </div>
  );
}
