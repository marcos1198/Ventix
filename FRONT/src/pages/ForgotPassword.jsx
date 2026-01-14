import { Link } from 'react-router-dom'
import { RiArrowLeftLine } from 'react-icons/ri'
import ForgotPasswordForm from '../components/Password/ForgotPasswordForm.jsx'

const ForgotPassword = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full md:max-w-sm relative">
        <Link
          to="/"
          className="absolute top-4 left-4 text-gray-400 hover:text-[#0157cf] transition-colors p-2 rounded-full hover:bg-gray-100"
        >
          <RiArrowLeftLine className="text-2xl" />
        </Link>
        <div className="mb-2">
          <div className="flex justify-center mb-4">
            <img
              src="/texto-logo.svg"
              alt="Vertix logo"
              className="h-8 w-auto "
            />
          </div>
          <h1 className="text-3xl uppercase font-bold text-center mb-8">
            Recuperar contraseña
          </h1>

          <ForgotPasswordForm />
        </div>
        <div className="flex items-center justify-between">
          <div>
            ¿Ya tienes una cuenta?{' '}
            <Link
              to="/Login"
              className="text-sky-600 font-medium hover:underline transition-all"
            >
              Ingresa
            </Link>
          </div>
          <div className="text-right">
            ¿No tienes una cuenta?{' '}
            <Link
              to="/Register"
              className="text-sky-600 font-medium hover:underline transition-all"
            >
              Registrate
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
