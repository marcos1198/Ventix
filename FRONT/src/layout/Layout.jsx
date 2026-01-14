import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar/Navbar'

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. El Navbar va FUERA del contenedor limitado para ocupar todo el ancho */}
      <Navbar />

      {/* 2. El contenido principal (Outlet) se queda DENTRO del contenedor limitado y centrado */}
      <div className="w-full max-w-[1000px] mx-auto px-6 pb-10 flex-1">
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
