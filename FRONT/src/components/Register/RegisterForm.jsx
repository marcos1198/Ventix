import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { useUser } from '../../context/UserContext'
import { registerService } from '../../services/authServices'
import { Navigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  RiUserLine,
  RiMailLine,
  RiLockLine,
  RiEyeLine,
  RiEyeOffLine,
} from 'react-icons/ri'

const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    mode: 'onChange', //validaciones en tiempo real
  })

  const { userInfo, checkSession } = useUser()
  // const { userInfo, checkSession } = useContext(UserContext)
  const [showPassword, setShowPassword] = useState(false)
  const handleShowPassword = () => {
    setShowPassword(!showPassword)
  }
  const [redirect, setRedirect] = useState(false)
  const onSubmit = async (data) => {
    //Registrar al usuario
    const result = await registerService(data, reset, setRedirect, checkSession)

    if (result.message) {
      toast.success('Registro exitoso')
    } else {
      toast.error('Error, intente más tarde')
    }
  }

  if (redirect && userInfo.isAdmin) {
    //llevarlo a la pagina admin
  }
  if (redirect && !userInfo.isAdmin) {
    return <Navigate to={'/'} />
  }
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      // 1. CAMBIO: Usamos 'gap-3' para que todo (inputs y botones) tenga la misma separación
      className="flex flex-col gap-3 mb-6"
    >
      {/* Input Nombres */}
      <div>
        <div className="relative">
          <RiUserLine className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            autoComplete="username"
            placeholder="Nombre de usuario"
            // 2. CAMBIO: py-1.5 y text-sm para estilo compacto
            className={`w-full border-2 outline-none py-1.5 px-8 rounded-lg transition-colors text-sm ${
              errors.username
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-200 focus:border-[#0157cf]'
            }`}
            {...register('username', {
              required: { value: true, message: 'Este campo es requerido' },
              minLength: { value: 3, message: 'Mínimo 3 caracteres' },
              maxLength: { value: 20, message: 'Máximo 20 caracteres' },
            })}
          />
        </div>
        {errors.username && (
          <span className="text-red-500 text-xs ml-1 mt-1 block">
            {errors.username.message}
          </span>
        )}
      </div>
      {/* Input E-mail */}
      <div>
        <div className="relative">
          <RiMailLine className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="email"
            autoComplete="email"
            placeholder="Correo electrónico"
            className={`w-full border-2 outline-none py-1.5 px-8 rounded-lg transition-colors text-sm ${
              errors.email
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-200 focus:border-[#0157cf]'
            }`}
            {...register('email', {
              required: {
                value: true,
                message: 'El correo electrónico es requerido',
              },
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
          <span className="text-red-500 text-sm mt-1 block">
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
            className={`w-full border-2 outline-none py-1.5 px-8 rounded-lg transition-colors text-sm ${
              errors.password
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-200 focus:border-[#0157cf]'
            }`}
            {...register('password', {
              required: {
                value: true,
                message: 'La contraseña es requerida',
              },
              minLength: { value: 6, message: 'Mínimo 6 caracteres' },
              maxLength: { value: 254, message: 'Máximo 30 caracteres' },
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
          <span className="text-red-500 text-sm mt-1 block">
            {errors.password.message}
          </span>
        )}
      </div>

      {/* Input Confirmar Password */}
      <div>
        <div className="relative">
          <RiLockLine className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Confirmar Contraseña"
            className={`w-full border-2 outline-none py-1.5 px-8 rounded-lg transition-colors text-sm ${
              errors.confirmPassword
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-200 focus:border-[#0157cf]'
            }`}
            {...register('confirmPassword', {
              required: 'La confirmación es requerida',
              validate: (value) => {
                if (value !== watch('password')) {
                  return 'Las contraseñas no coinciden'
                }
                return true
              },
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
        {errors.confirmPassword && (
          <span className="text-red-500 text-sm mt-1 block">
            {errors.confirmPassword.message}
          </span>
        )}
      </div>

      {/* Botones - Contenedor */}
      {/* 3. CAMBIO: Envolvemos botones en un div con gap-3 para separarlos entre sí igual que los inputs */}
      <div className="flex flex-col gap-3">
        <button
          type="submit"
          // 4. CAMBIO: Quitamos 'mt-6'. El espacio lo maneja el gap del padre.
          className="bg-[#0157cf] text-white w-full py-2 px-6 rounded-lg hover:scale-105 transition-all text-sm font-medium"
        >
          Registrarse
        </button>

        <button
          // 5. CAMBIO: Quitamos 'mt-6'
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
          Registrarse con Google
        </button>
      </div>
    </form>
  )
}

export default RegisterForm
