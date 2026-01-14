import mongoose from 'mongoose'
import { trim } from 'zod'
import { de, is } from 'zod/locales'

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true, //para que no haya espacios en blanco atras ni adelante
        minLength: 6,
        maxLength: 254,
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minLength: 6,
        maxLength: 254,
    },
    username: {
        type: String,
        default: '',
        required: true,
        trim: true,
        minLength: 3,
        maxLength: 20,
    },
    isAdmin: {
        type: Boolean,
        default: false,
        required: true,
    },
})
export default mongoose.model('User', userSchema)
