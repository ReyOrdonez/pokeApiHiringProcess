export default function SearchBar({ className }) {
  return (
    <input
      name="searchBar"
      type="text"
      placeholder="Ex: Charizard"
      className={`text-2xl rounded-lg bg-myGray text-left mx-8 px-3 py-1 ${className}`}
    />
  );
}
