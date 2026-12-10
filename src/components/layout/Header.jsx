import React from "react";

function Header() {
  const user = false

  return (
  <div className="flex justify-between items-center px-3 py-4 items-center">

    <h2 className="text-xl font-bold text-black">Baholash</h2>
    {user && <div className="flex gap-4 items-center">
        <h3 className="font-bold">User Name</h3>
        <img src="https://picsum.photos/200/300?grayscale" alt="" className="w-[50px] h-[50px] rounded-3xl object-cover"/>
        </div>}

    {!user && <div className="flex gap-2">
        <button className="bg-white text-sm px-3 py-1 rounded-xl border border-black">SignIn</button>
        <button className="bg-blue-500 text-sm px-3 py-1 rounded-xl border border-black hover:bg-blue-300 active:bg-blue-100">Login</button>
        </div>}    

    </div>
)
}

export default Header;
