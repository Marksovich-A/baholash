import { Link, useParams } from "react-router-dom";
import { items } from "../data/items";

function ItemPage() {
  const { itemId } = useParams();
  const item = items.find((el) => el.id === itemId);

  if (!item) {
    return (
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <p>Bunday suv topilmadi.</p>
        <Link to="/" className="text-sky-600">
          Bosh sahifaga qaytish
        </Link>
      </main>
    );
  }

  return (
    <div className="p-4 pb-28">
      <Link
        to="/"
        className="inline-flex items-center h-10.5 px-4.5 mb-4 rounded-full bg-white border border-sky-200 text-sm font-semibold text-sky-950"
      >
        ← Orqaga
      </Link>

      <section className="flex flex-col gap-6 p-3.5 rounded-4xl bg-white/65 border border-white shadow-xl shadow-sky-900/10">
        <div className="p-6 rounded-3xl bg-sky-100">
          <div className="h-67.5 flex items-center justify-center text-slate-500">
            <h2 className="text-2xl">{item.name}</h2>
          </div>
        </div>

        <div className="flex flex-col gap-5 px-1.5 pb-3">
          {/* chip shu yerga */}

          <div>
            <h1 className="text-[44px] leading-[1.05] font-extrabold text-sky-950">
              {item.name}
            </h1>
            <p className="mt-1.5 text-slate-500">{item.type}</p>
          </div>

          <div>
            <p className="mb-2 font-semibold text-sky-950">Turini tanlang</p>
            <div className="grid grid-cols-2 gap-2.5">
              {item.variants.map((v) => {
                return (
                <button className="flex flex-col items-start gap-1.5 p-3 rounded-[20px] border-2 border-sky-100 bg-white/70 text-left" key={v.id}>
                <span className="text-lg font-bold text-sky-950">{v.name}</span>
                <span className="text-[13px] text-slate-500">{v.volume}L</span>
                <span className="text-[13px] text-slate-500">{v.price}</span>
              </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ItemPage;
