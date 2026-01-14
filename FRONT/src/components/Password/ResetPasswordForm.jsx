import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { useUser } from '../../context/UserContext'
import { registerService } from '../../services/authServices'
import { useNavigate, useParams } from 'react-router-dom'
import { Navigate } from 'react-router-dom'
import { resetPasswordService } from '../../services/authServices'
import toast from 'react-hot-toast'
import {
  RiLockPasswordLine,
  RiLockLine,
  RiEyeLine,
  RiEyeOffLine,
} from 'react-icons/ri'

const ResetPasswordForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  const navigate = useNavigate()
  const { id, token } = useParams() // Obtenemos id y token de la URL

  const onSubmit = async (data) => {
    try {
      await resetPasswordService(id, token, data.password)
      toast.success('Contraseña actualizada con éxito')
      navigate('/Login') // Redirigir al login
    } catch (error) {
      console.log(error)
      toast.error('Error al actualizar. El enlace puede haber expirado.')
    }
  }

  /*  const { userInfo, checkSession } = useUser()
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
  }*/

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 mb-6"
    >
      <div className="relative">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Nueva Contraseña
        </label>

        <div className="relative">
          <RiLockPasswordLine className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="password"
            placeholder="Ingresa tu nueva contraseña"
            autoComplete="off"
            className={`w-full border-2 outline-none py-2 px-8 rounded-lg transition-colors text-sm ${
              errors.password
                ? 'border-red-500 focus:border-red-500'
                : 'border-gray-200 focus:border-[#0157cf]'
            }`}
            {...register('password', {
              required: 'La contraseña es requerida',
              minLength: {
                value: 6,
                message: 'La contraseña debe tener al menos 6 caracteres',
              },
            })}
          />
        </div>

        {errors.password && (
          <span className="text-red-500 text-xs mt-1 block">
            {errors.password.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`bg-[#0157cf] text-white w-full py-2 px-6 rounded-lg transition-all text-sm font-medium ${
          isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
        }`}
      >
        {isSubmitting ? 'Actualizando...' : 'Actualizar Contraseña'}
      </button>
    </form>
  )
}

export default ResetPasswordForm
