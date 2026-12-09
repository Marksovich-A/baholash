import { Link, useParams } from "react-router-dom";
import { items } from "../data/items";
import { useState } from "react";

// compnent
import VariantInfo from "../components/items/VariantInfo";
import ItemActions from "../components/items/ItemActions";
import Reviews from "../components/review/Reviews";
import Izohlars from "../components/items/Izohlars";

//zutand
import { useDataStore } from "../store/useDataStore";

function ItemPage() {
  const { itemId } = useParams();
  const item = items.find((el) => el.id === itemId);

  const [selectedId, setSelectedId] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isModal, setIsModal] = useState(false);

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

   //zustand
  const { izohlar, isUser, toggleUser } = useDataStore()

   const selected =
    item.variants.find((v) => v.id === selectedId) ?? item.variants[0];

  // qaysi suvni korstaish uchun
  const variantIzohlar = izohlar.filter((s) => s.variantId === selected.id )
  const itemIzohlar = izohlar.filter((s) => s.itemId === item.id)
  const [mode, setMode] = useState("tur")
  const korsatiladigan = mode === "tur" ? variantIzohlar : itemIzohlar

   
    //komentraiyasga qaysi suv tanlanganligini idsini yuboramiz
    // props qilvoramiz
    const izoh = izohlar.filter((s) => selected.id === s.variantId)
    console.log(izoh)

  return (
    <div className="p-4 pb-28 mx-auto max-w-6xl md:px-8">
      <Link
        to="/"
        className="inline-flex items-center h-10.5 px-4.5 mb-4 rounded-full bg-white border border-sky-200 text-sm font-semibold text-sky-950"
      >
        ← Orqaga
      </Link>

      <section className="flex flex-col gap-6 p-3.5 rounded-4xl bg-white/65 border border-white shadow-xl shadow-sky-900/10 lg:grid lg:grid-cols-2 lg:gap-10 lg:p-6">
        <div className="p-6 rounded-3xl bg-sky-100">
          <div className="h-67.5 flex items-center justify-center text-slate-500 lg:h-full">
            <h2 className="text-2xl">{item.name}</h2>
          </div>
        </div>

        <div className="flex flex-col gap-5 px-1.5 pb-3 lg:px-0 lg:pb-0">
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
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedId(v.id)}
                    className={`flex flex-col items-start gap-1.5 p-3 rounded-[20px] border-2 text-left last:odd:col-span-2 ${
                      v.id === selected.id
                        ? "border-sky-500 bg-white shadow-lg shadow-sky-500/20"
                        : "border-sky-100 bg-white/70"
                    }`}
                  >
                    <span className="text-lg font-bold text-sky-950">
                      {v.name}
                    </span>
                    <span className="text-[13px] text-slate-500">
                      {v.volume}L
                    </span>
                    <span className="text-[13px] text-slate-500">
                      {v.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* VariantInnfo */}
          <VariantInfo variant={selected} />
          <ItemActions
            isFavorite={isFavorite}
            setIsModal={setIsModal}
            onToggle={() => setIsFavorite(!isFavorite)}
          />
        </div>
      </section>

      {/* izohlar */}
      {isUser && <Izohlars item = {item} korsatiladigan = {korsatiladigan} izoh={izoh} isUser={isUser} toggleUser={toggleUser} selected = {selected} setMode = {setMode}/>}

      {/* Modal izoh uchun  */}
      {isModal && <Reviews setIsModal={setIsModal} item = {item} variants = {selected} />}
    </div>
  );
}

export default ItemPage;