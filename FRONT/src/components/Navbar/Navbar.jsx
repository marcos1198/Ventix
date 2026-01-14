import { Link } from 'react-router-dom'
import AuthButtons from './AuthButtons'
import Cart from './Cart'
import UserDropDown from './UserDropDown'
import { useUser } from '../../context/UserContext'
const Navbar = () => {
  const { loading, userInfo } = useUser()

  return (
    <header>
      <nav className="navbar bg-base-100 shadow-sm lg:rounded-box w-full">
        <div className="navbar-start">
          {/* 2. USAR LINK Y 'TO' (en lugar de 'a' y 'href') */}
          <Link className="btn btn-link text-xl" to="/">
            <img
              src="/texto-logo.svg"
              alt="Vertix logo"
              className="h-8 w-auto"
            />
          </Link>
        </div>
        <div className="nav-menu" id="navMenu">
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              href="#productos"
              className="text-slate-700 hover:text-[#0157cf] transition-colors"
            >
              Productos
            </Link>
            <Link
              href="#categorias"
              className="text-slate-700 hover:text-[#0157cf] transition-colors"
            >
              Categorías
            </Link>
            <Link
              href="#ofertas"
              className="text-slate-700 hover:text-[#0157cf] transition-colors"
            >
              Ofertas
            </Link>
            <Link
              href="#soporte"
              className="text-slate-700 hover:text-[#0157cf] transition-colors"
            >
              Soporte
            </Link>
          </nav>
        </div>
        <div className="navbar-end gap-3">
          {/*PARA QUE SOLO LO VEA EL ADMIN */}
          {userInfo?.isAdmin && (
            <a className="btn btn-sm btn-outline rounded-lg border-[#0157cf] text-text-slate-700 hover:bg-[#0157cf] hover:border-[#0157cf] hover:text-white transition-colors">
              DashBoard
            </a>
          )}

          {/* 1. SOLUCIÓN: Solo mostrar AuthButtons si NO hay usuario y NO está cargando */}
          {!loading && !userInfo?.username && <AuthButtons />}
          <Cart />
          {!loading && userInfo?.username && <UserDropDown />}
        </div>
      </nav>
    </header>
  )
}
export default Navbar
