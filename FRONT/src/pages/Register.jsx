import RegisterForm from '../components/Register/RegisterForm.jsx'
import { Link } from 'react-router-dom'
import { RiArrowLeftLine } from 'react-icons/ri'
const Register = () => {
  /*   return (
    <div className="mt-16">
      <h1 className="text-3xl font-bold text-center">Registrarse</h1>
      <RegisterForm />
    </div> */
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* 2. AGREGAMOS 'relative' A ESTE DIV */}
      {/* Esto es crucial para que la flecha 'absolute' se quede dentro de la tarjeta blanca */}
      <div className="bg-white p-6 rounded-lg shadow-lg w-full md:w-[400px] relative">
        {/* AGREGAMOS LA FLECHA AQUÍ */}
        <Link
          to="/Login" // Cambia esto a '/login' si tu login está en otra ruta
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
            Registrarse
          </h1>

          <RegisterForm />
        </div>
        <div className="flex items-center justify-center ">
          <div>
            ¿Ya tienes una cuenta? inicia sesion{' '}
            <Link
              to="/Login"
              className="text-[#0157cf] font-medium hover:underline transition-all"
            >
              aca
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
