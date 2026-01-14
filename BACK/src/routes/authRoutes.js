import express from 'express'
import {
    registerUser,
    profile,
    loginUser,
    logout,
    forgotPassword,
    resetPassword,
} from '../controllers/authControllers.js'

const router = express.Router()

router.post('/register', registerUser)

router.post('/login', loginUser)

router.post('/logout', logout)

// Ruta de Perfil (Protegida)
router.get('/profile', profile)

// Rutas de Recuperación de Contraseña
router.post('/forgotPassword', forgotPassword)

// ¡IMPORTANTE! Aquí definimos los parámetros :id y :token que espera el controlador
router.post('/resetPassword/:id/:token', resetPassword)

export default router
