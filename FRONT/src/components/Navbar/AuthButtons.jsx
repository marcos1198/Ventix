import { Link } from 'react-router-dom'
import { RiUserLine } from 'react-icons/ri'
//creo que no lo voy a usar
const AuthButtons = () => {
  return (
    <div className="py-4 flex justify-center gap-4 flex-wrap">
      {/* Botón "Crear cuenta" Personalizado */}
      <Link
        to="/Login"
        className="btn btn-sm btn-outline rounded-lg border-[#0157cf] text-text-slate-700 hover:bg-[#0157cf] hover:border-[#0157cf] hover:text-white transition-colors"
      >
        <RiUserLine className="mr-0" />
        Ingresar
      </Link>
    </div>
  )
}

export default AuthButtons
