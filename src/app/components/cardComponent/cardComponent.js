import Link from "next/link";

export default function CardComponent({ pokemon }) {
  return (
    <Link href={`/pokemon/${pokemon.name}`} className="text-center m-8">
      <div className="w-28 h-28 bg-myGray rounded-md mb-1 flex items-center justify-center">
        <img src={pokemon.sprites.front_default} />
      </div>
      <p>{pokemon.name}</p>
    </Link>
  );
}
