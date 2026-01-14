import axios from 'axios'

// Configuracion base de da axios para autenticacion
const API_URL = import.meta.env.VITE_BACKEND_URL + '/auth'
//http://localhost:3001/api/auth/register
//http://localhost:3001/api/auth/profile
//http://localhost:3001/api/auth/login

//Para incluir las cookies en las peticiones

axios.defaults.withCredentials = true

//http://localhost:3001/api/auth/register
export const getProfileService = async () => {
  try {
    const response = await axios.get(`${API_URL}/profile`)
    console.log('RESPONSE A /profile', response)
    return response.data
  } catch (error) {
    console.log(error)
    throw new Error('Error al obtener el perfil')
  }
}

export const loginService = async (data, reset, setRedirect, setUserInfo) => {
  try {
    const response = await axios.post(`${API_URL}/login`, data, {
      headers: { 'Content-Type': 'application/json' },
      withCredentials: true,
    })

    //Comprobando si la respuesta es exitosa
    if (response.status === 200) {
      setUserInfo(response.data)
      reset()
      setRedirect(true)
      return {
        succes: true,
        message: 'Inicio de sesión exitoso',
      }
    }
  } catch (error) {
    return {
      succes: false,
      message: 'Error al loguearse',
    }
  }
}

export const registerService = async (
  data,
  reset,
  sentRedirect,
  checkSession
) => {
  try {
    const response = await axios.post(`${API_URL}/register`, data, {
      headers: { 'Content-Type': 'application/json' },
      withCredentials: true,
    })
    //Registro exitoso
    //console.log('RESPUESTA', response)
    if (response.status === 201 || response.status === 200) {
      //alert('REGISTRO EXITOSO DEL USUARIO')
      //Verificar la sesion real del servior despues del registro
      await checkSession()
      reset()
      sentRedirect(true)

      return {
        message: true,
      }
    }
  } catch (error) {
    return {
      message: false,
    }
  }
}

export const logoutService = async () => {
  try {
    const response = await axios.post(`${API_URL}/logout`)
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Error al cerrar la sesion'
    )
  }
}

export const forgotPasswordService = async (email) => {
  try {
    const response = await axios.post(`${API_URL}/forgotPassword`, { email })
    return response.data
  } catch (error) {
    throw error // Lanzamos el error para manejarlo en el componente
  }
}

export const resetPasswordService = async (id, token, password) => {
  try {
    // NOTA: Aquí corregimos la URL para que coincida con el backend (/resetPassword)
    const response = await axios.post(
      `${API_URL}/resetPassword/${id}/${token}`,
      {
        password,
      }
    )
    return response.data
  } catch (error) {
    throw error
  }
}
