import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { RiMailLine } from 'react-icons/ri'
import { forgotPasswordService } from '../../services/authServices' // Importa el servicio
import toast from 'react-hot-toast' // Asumo que usas esto por tu App.jsx

const ForgotPasswordForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }, // isSubmitting es genial para deshabilitar el botón
  } = useForm()

  const onSubmit = async (data) => {
    try {
      await forgotPasswordService(data.email)
      toast.success('Correo enviado. Revisa tu bandeja de entrada.')
    } catch (error) {
      console.log(error)
      toast.error('Error al enviar el correo o usuario no encontrado.')
    }
  }
  /*    const { setUserInfo, userInfo } = useUser()
    const [showPassword, setShowPassword] = useState(false)
    const [redirect, setRedirect] = useState(false)
  
    console.log(userInfo)
    const handleShowPassword = () => {
      setShowPassword(!showPassword)
    }
   */

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      // 1. CAMBIO: gap-3 para consistencia
      className="flex flex-col gap-3 mb-6"
    >
      {/* Input E-mail */}
      <div>
        <div className="relative">
          <RiMailLine className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />

          <input
            type="email"
            autoComplete="desactivado"
            placeholder="Ingresar Correo electrónico"
            onChange={(e) => setEmail(e.target.value)}
            // 2. CAMBIO: py-1.5 y text-sm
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
          // 3. CAMBIO: text-xs y ml-1 para que se vea más limpio
          <span className="text-red-500 text-xs ml-1 mt-1 block">
            {errors.email.message}
          </span>
        )}
      </div>

      {/* Botón */}
      <div>
        <button
          type="submit"
          disabled={isSubmitting}
          // 4. CAMBIO: Quitamos 'mt-6'. Agregamos text-sm font-medium.
          className={`bg-[#0157cf] text-white w-full py-2 px-6 rounded-lg transition-all text-sm font-medium ${
            isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
          }`}
        >
          {isSubmitting ? 'Enviando...' : 'Enviar instrucciones'}
        </button>
      </div>
    </form>
  )
}

export default ForgotPasswordForm
