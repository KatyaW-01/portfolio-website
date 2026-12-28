import {NavLink} from "react-router-dom"

function NavBar() {
  return (
    <nav className="bg-pink-100 flex justify-center items-center h-[60px] box-border">
      <div className="flex-auto items-start gap-[20px] ml-[20px]">
        <NavLink to='/' className={({ isActive }) => isActive ? "font-bold text-[20px] p-[7px] align-middle" : "p-[7px] rounded-[5px] text-mist-600 text-[20px] box-border align-middle hover:font-bold" } >Katya Laguisma</NavLink>

        <NavLink to='/about' className={({ isActive }) => isActive ? "font-bold text-[20px] p-[7px] align-middle" : "p-[7px] rounded-[5px] text-mist-600 text-[20px] box-border align-middle hover:font-bold" } >About</NavLink>

        <NavLink to='/projects' className={({ isActive }) => isActive ? "font-bold text-[20px] p-[7px] align-middle" : "p-[7px] rounded-[5px] text-mist-600 text-[20px] box-border align-middle hover:font-bold" }>Projects</NavLink>

        <NavLink to='/articles' className={({ isActive }) => isActive ? "font-bold text-[20px] p-[7px] align-middle" : "p-[7px] rounded-[5px] text-mist-600 text-[20px] box-border align-middle hover:font-bold" } >Articles</NavLink>
      </div>
    </nav>
  )
}

export default NavBar