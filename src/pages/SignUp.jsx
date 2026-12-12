import { useState } from "react";
import { Link } from "react-router-dom";

function SignUp() {
    
    const [email, setEmail] = useState("")
    const [password,setPassword] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        setEmail("")
        setPassword("")
    }

    return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-8 bg-linear-to-b from-sky-100 to-sky-50">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mx-auto mb-6 flex w-fit items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500"
        >
          <img
            src="/favicon-b-sariq.svg"
            alt=""
            className="size-10 rounded-xl shadow-md shadow-sky-900/15"
          />
          <span className="text-xl font-extrabold tracking-tight text-sky-950">
            Bahola
          </span>
        </Link>

        <section className="p-6 rounded-4xl bg-white/65 border border-white shadow-xl shadow-sky-900/10 sm:p-8">
          <h1 className="text-2xl font-extrabold tracking-tight text-sky-950">
            Ro'yxatdan o'tish
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Akkaunt oching va tajribangiz bilan o'rtoqlashing.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-semibold text-sky-950">
                Ism
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Masalan, Alibek"
                className="h-12 w-full rounded-full px-5 bg-white border border-sky-200 text-base text-sky-950 placeholder:text-slate-400 outline-hidden transition focus:border-sky-500 focus:ring-4 focus:ring-sky-500/15"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-semibold text-sky-950">
                Email
              </label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="siz@example.com"
                className="h-12 w-full rounded-full px-5 bg-white border border-sky-200 text-base text-sky-950 placeholder:text-slate-400 outline-hidden transition focus:border-sky-500 focus:ring-4 focus:ring-sky-500/15"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-semibold text-sky-950">
                Parol
              </label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="Kamida 6 ta belgi"
                className="h-12 w-full rounded-full px-5 bg-white border border-sky-200 text-base text-sky-950 placeholder:text-slate-400 outline-hidden transition focus:border-sky-500 focus:ring-4 focus:ring-sky-500/15"
              />
            </div>

            <button
              type="submit"
              className="mt-2 min-h-13 rounded-full bg-sky-500 font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            >
              Ro'yxatdan o'tish
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Akkauntingiz bormi?{" "}
            <Link
              to="/login"
              className="font-semibold text-sky-700 hover:text-sky-900 hover:underline"
            >
              Kiring
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

export default SignUp;