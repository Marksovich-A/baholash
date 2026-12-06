function StarInput({ stars, setStars }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => setStars(n)}
          aria-label={`${n} yulduz`}
          className={`w-12 h-12 text-[34px] leading-none ${n <= stars ? "text-amber-500" : "text-slate-300"}`}
        >
          ★
        </button>
      ))}
    </div>
  )
}

export default StarInput