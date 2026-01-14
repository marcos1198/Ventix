import { registerSchema, loginSchema } from '../schemas/authSchema.js'
import bcrypt from 'bcryptjs'
import UserModel from '../models/UserModel.js'
import jwt from 'jsonwebtoken'
import { ZodError } from 'zod'
import nodemailer from 'nodemailer'
export const registerUser = async (req, res) => {
    try {
        //Traer la clave secreta de JWT
        const JWT_SECRET = process.env.JWT_SECRET

        //Extraer los datos del usuario
        const { username, email, password } = registerSchema.parse(req.body)

        //Comprobar si ya existe el usuario
        const existingUser = await UserModel.findOne({ email })

        if (existingUser) {
            return res.status(400).json({ message: 'El usuario ya existe ' })
        }

        // Encriptar la contraseña
        const hashedPassword = await bcrypt.hash(password, 10)

        // Comprobar el usuario admin
        const isFirsUser = (await UserModel.countDocuments()) === 0

        //Crear el usuario y guardar en la DB
        const newUser = await UserModel.create({
            username,
            email,
            password: hashedPassword,
            isAdmin: isFirsUser,
        })

        // GENERAR un token con JWT
        // Playload
        const token = jwt.sign({ userId: newUser._id }, JWT_SECRET, {
            expiresIn: '1h',
        })

        //header.playload.signature
        // sadljkailasjfkasjdasfñlkasñld

        // Enviar el token como cookie
        res.cookie('accessToken', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', //true,
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 60 * 60 * 1000,
        })
            .status(201)
            .json({ message: 'Usuario registrado con exito' })
    } catch (error) {
        res.json(error)
    }
}

export const loginUser = async (req, res) => {
    try {
        //Obtener la clave secreta del entorno
        const JWT_SECRET = process.env.JWT_SECRET

        //Extraer el email y contraseña del cuerpo de la peticion
        //ademas validarlo
        const { email, password } = loginSchema.parse(req.body)

        //Buscar el usuario por email
        const user = await UserModel.findOne({ email })

        if (!user) {
            return res.status(400).json({
                message: 'Credenciales invalida (El usuario ya existe)',
            })
        }
        //Comparamos la contraseña de nuestra base y del login que ingresa el usuario
        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(400).json({
                message:
                    'credenciales invalidas (La contraseña ingresada es incorrecta)',
            })
        }

        //Generar un token con JWT
        const token = jwt.sign(
            { userId: user._id, username: user.username },
            JWT_SECRET,
            {
                expiresIn: '1h',
            }
        )

        const userData = {
            id: user._id,
            username: user.username,
            email: user.email,
            isAdmin: user.isAdmin,
        }

        res.cookie('accessToken', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 60 * 60 * 1000,
        })
            .status(200)
            .json(userData)
    } catch (error) {
        if (error instanceof ZodError) {
            return res
                .status(400)
                .json(error.issues.map((issue) => ({ message: issue.message })))
        }

        res.status(500).json({
            message: 'Error al iniciar sesión',
            error: error,
        })
    }
}

export const profile = async (req, res) => {
    // Extraer el accessToken enviado por el cliente

    const token = req.cookies.accessToken

    try {
        // Verificar o decodificar el token
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // Buscar el usuario en la base de datos
        const user = await UserModel.findById(decoded.userId)

        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' })
        }
        console.log(
            'USUARIO ENCONTRADO CON EXITO y enviando al front del usuario'
        )
        res.status(200).json({
            id: user._id,
            email: user.email,
            isAdmin: user.isAdmin,
            username: user.username,
        })
    } catch (error) {
        res.status(401).json({ messaje: 'No autorizado' })
    }

    /*     return {
        user: 'test user',
    } */
}

export const logout = (req, res) => {
    res.clearCookie('accessToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    })
        .status(200)
        .json({ message: 'Cierre de sesión exitoso' })
}

//API que genera un token y luego envia un correo electrónico al usuario:

export const forgotPassword = async (req, res) => {
    const { email } = req.body
    try {
        const user = await UserModel.findOne({ email })
        if (!user) {
            return res.status(404).json({ message: 'Usuario no existe' })
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: '5m',
        })

        // --- CAMBIO AQUÍ: Configuración OAuth2 ---
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                type: 'OAuth2', // ¡Importante!
                user: process.env.EMAIL_USER,
                clientId: process.env.EMAIL_CLIENT_ID,
                clientSecret: process.env.EMAIL_CLIENT_SECRET,
                refreshToken: process.env.EMAIL_REFRESH_TOKEN,
                // Nodemailer se encarga de pedir el Access Token automáticamente
            },
        })
        // ----------------------------------------

        const frontendURL = process.env.FRONTEND_URL || 'http://localhost:5173'

        const mailOptions = {
            from: `"Soporte Ventix" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: '🔐 Restablece tu contraseña - Ventix',
            text: `Haz click en el siguiente enlace para recuperar tu contraseña: ${frontendURL}/resetPassword/${user._id}/${token}`,
            // Opción HTML para que se vea más bonito (opcional)
            html: `
                <h3>Recuperación de contraseña</h3>
                <p>Haz click en el enlace de abajo para restablecer tu contraseña:</p>
                <a href="${frontendURL}/resetPassword/${user._id}/${token}">Restablecer Contraseña</a>
                <p>Si no solicitaste esto, ignora este correo.</p>
            `,
        }

        await transporter.sendMail(mailOptions)
        return res.status(200).json({ Status: 'Success' })
    } catch (error) {
        console.error('Error enviando correo:', error)
        return res.status(500).json({ message: 'Error enviando el correo' })
    }
}

//Actualizo la contraseña del usuario
export const resetPassword = async (req, res) => {
    const { id, token } = req.params
    const { password } = req.body

    try {
        // Verificar token
        jwt.verify(token, process.env.JWT_SECRET)

        // Encriptar nueva contraseña
        const hashedPassword = await bcrypt.hash(password, 10)

        // Actualizar usuario
        await UserModel.findByIdAndUpdate(
            { _id: id },
            { password: hashedPassword }
        )

        return res.status(200).json({ Status: 'Success' })
    } catch (err) {
        return res.status(400).json({ Status: 'Error with token or update' })
    }
}
