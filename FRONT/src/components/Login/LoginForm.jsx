import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { RiMailLine, RiLockLine, RiEyeLine, RiEyeOffLine } from 'react-icons/ri'
import { loginService } from '../../services/authServices'
import { useUser } from '../../context/UserContext'
import toast from 'react-hot-toast'
const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: 'onChange',
  })

  const { setUserInfo, userInfo } = useUser()
  const [showPassword, setShowPassword] = useState(false)
  const [redirect, setRedirect] = useState(false)

  console.log(userInfo)
  const handleShowPassword = () => {
    setShowPassword(!showPassword)
  }

  const onSubmit = async (data) => {
    // logueando al usuario
    const result = await loginService(data, reset, setRedirect, setUserInfo)

    if (result.succes) {
      toast.success(result.message)
    } else {
      toast.error(result.message)
    }
  }

  if (redirect && userInfo.isAdmin) {
    // return <navigate to{""}/admin/dashboard>
  }

  if (redirect && !userInfo.isAdmin) {
    return <Navigate to="/" />
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      // 1. CAMBIO: 'gap-3' para igualar la distancia de todo el formulario
      className="flex flex-col gap-3 mb-6"
    >
      {/* Input E-mail */}
      <div>
        <div className="relative">
          <RiMailLine className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="email"
            autoComplete="email"
            placeholder="Correo electrónico"
            // 2. CAMBIO: py-1.5 y text-sm para el estilo compacto
            className={`w-full border-2 outline-none py-1.5 px-8 rounded-lg transition-colors text-sm ${
              errors.email
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-200 focus:border-[#0157cf]'
            }`}
            {...register('email', {
              required: 'El correo electrónico es requerido',
              pattern: {
                value:
                  /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i,
                message: 'Correo electrónico inválido',
              },

              minLength: { value: 6, message: 'Mínimo 6 caracteres' },
              maxLength: { value: 254, message: 'Máximo 254 caracteres' },
            })}
          />
        </div>
        {errors.email && (
          <span className="text-red-500 text-xs ml-1 mt-1 block">
            {errors.email.message}
          </span>
        )}
      </div>

      {/* Input Password */}
      <div>
        <div className="relative">
          <RiLockLine className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Contraseña"
            // 2. CAMBIO: py-1.5 y text-sm
            className={`w-full border-2 outline-none py-1.5 px-8 rounded-lg transition-colors text-sm ${
              errors.password
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-200 focus:border-[#0157cf]'
            }`}
            {...register('password', {
              required:
                'La contraseña es requerida [6-254 cartacteres de longitud]',
              minLength: { value: 6, message: 'Mínimo 6 caracteres' },
              maxLength: { value: 254, message: 'Máximo 254 caracteres' },
            })}
          />
          {showPassword ? (
            <RiEyeOffLine
              onClick={handleShowPassword}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:cursor-pointer"
            />
          ) : (
            <RiEyeLine
              onClick={handleShowPassword}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:cursor-pointer"
            />
          )}
        </div>
        {errors.password && (
          <span className="text-red-500 text-xs mt-1 block">
            {errors.password.message}
          </span>
        )}
      </div>

      {/* Contenedor de Botones y Links */}
      {/* 3. CAMBIO: Usamos flex-col y gap-3 para que los botones tengan la misma separación que los inputs */}
      <div className="flex flex-col gap-3">
        {/* Link Olvidaste Contraseña (Alineado a la derecha) */}
        <div className="text-right">
          <Link
            to="/ForgetPassword"
            className="text-gray-500 hover:text-[#0157cf] hover:underline transition-colors text-xs font-medium"
          >
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        <button
          type="submit"
          // 4. CAMBIO: Quitamos 'mt-6'. Agregamos text-sm font-medium
          className="bg-[#0157cf] text-white w-full py-2 px-6 rounded-lg hover:scale-105 transition-all text-sm font-medium"
        >
          Iniciar Sesión
        </button>

        <button
          // 4. CAMBIO: Quitamos 'mt-6'.
          className="bg-[#0157cf] text-white w-full py-2 px-6 rounded-lg hover:scale-105 transition-all flex items-center justify-center gap-2 text-sm font-medium"
        >
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Iniciar sesión con Google
        </button>
      </div>
    </form>
  )
}

export default LoginForm
