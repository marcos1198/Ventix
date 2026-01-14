import { useUser } from '../../context/UserContext'
import toast from 'react-hot-toast'
import { logoutService } from '../../services/authServices'

const UserDropDown = () => {
  const { setUserInfo } = useUser()

  const handleLogout = async () => {
    try {
      await logoutService()
      setUserInfo({})
      toast.success('Sesión cerrada correctamente')
    } catch (error) {
      console.error('Error al cerrar sesión', error)
      toast.error('Error al iniciar sesión intente mas tarde')
    }
  }
  return (
    <div className="dropdown dropdown-end">
      <div
        tabIndex={0}
        role="button"
        className="btn btn-ghost btn-circle avatar"
      >
        <div className="w-10 rounded-full">
          <img
            alt="User avatar"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
          />
        </div>
      </div>
      <ul
        tabIndex={0}
        // CAMBIO: Cambié 'z-1' por 'z-50' y agregué 'mt-3' para separarlo un poco
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
      >
        <li>
          <a className="justify-between">
            Perfil
            <span className="badge">Nuevo</span>
          </a>
        </li>
        <li>
          <a className="justify-between">Configuración</a>
        </li>
        <li>
          <a onClick={handleLogout} className="justify-between">
            Cerrar sesión
          </a>
        </li>
      </ul>
    </div>
  )
}
export default UserDropDown
