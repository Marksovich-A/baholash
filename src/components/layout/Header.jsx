

//zustand
import { Link } from "react-router-dom";
import { useDataStore } from "../../store/useDataStore";

function Header() {
  const user = false;


  const {query, setQuery} = useDataStore()

  return (
    <div className="sticky top-3 z-20 mx-auto mt-3 flex w-[calc(100%-2rem)] max-w-304 flex-wrap items-center justify-between gap-x-3 gap-y-2.5 px-4 py-2.5 rounded-3xl bg-white/60 border border-white/90 backdrop-blur-lg backdrop-saturate-150 shadow-lg shadow-sky-900/10 md:mt-4 md:w-[calc(100%-4rem)] md:flex-nowrap md:gap-3 md:px-5 md:py-2 md:rounded-full">
      <h2 className="text-xl font-extrabold tracking-tight text-sky-950">
        Baholash
      </h2>
      {user && (
        <div className="flex items-center gap-3">
          <h3 className="max-w-28 truncate text-sm font-bold text-sky-950 sm:max-w-48">
            User Name
          </h3>
          <img
            src="https://picsum.photos/200/300?grayscale"
            alt=""
            className="size-10.5 rounded-full object-cover border-2 border-white shadow-md shadow-sky-500/20"
          />
        </div>
      )}

      <input
        onChange={(e) => setQuery(e.target.value)}
        value={query}
        type="search"
        placeholder="Suv nomini qidiring"
        aria-label="Suv nomini qidiring"
        className="order-last h-10.5 w-full px-4 rounded-full bg-white/80 border border-sky-200 text-base text-sky-950 placeholder:text-slate-400 outline-hidden transition focus:bg-white focus:border-sky-500 focus:ring-4 focus:ring-sky-500/15 md:order-none md:w-auto md:max-w-md md:flex-1 md:text-sm"
      />

      {!user && (
        <div className="flex shrink-0 gap-2">
          <Link to="/signup" className="inline-flex items-center h-10.5 px-3.5 rounded-full bg-white border border-sky-200 text-sm font-semibold text-sky-950 transition hover:bg-sky-50 hover:border-sky-500 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 md:px-4.5">
            SignIn
          </Link>
          <Link to = "/login" className="inline-flex items-center h-10.5 px-3.5 rounded-full bg-sky-950 text-sm font-semibold text-white transition hover:bg-sky-900 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 md:px-4.5">
            Login
          </Link>
        </div>
      )}
    </div>
  );
}

export default Header;
