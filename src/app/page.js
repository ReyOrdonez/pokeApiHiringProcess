import SearchBar from "./components/searchBar/searchBar";
import CardComponent from "./components/cardComponent/cardComponent";

export default function Home() {
  return (
    <div className="bg-background font-nunito">
      <main className="flex flex-col">
        <img src="/images/logo.png" className="max-w-80 mx-auto my-9" />
        <SearchBar className={"my-9"} />
        <div className="min-h-px bg-black mx-12 opacity-70"></div>
        <section className="flex flex-wrap justify-center">
          {Array(20)
            .fill(0)
            .map((card, index) => (
              <CardComponent key={index} />
            ))}
        </section>
      </main>
    </div>
  );
}
