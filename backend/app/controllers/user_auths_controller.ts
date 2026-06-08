import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import hash from '@adonisjs/core/services/hash'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET ?? 'user_secret_key'

export default class UserAuthController {
  async register({ request, response }: HttpContext) {
    try {
      const { name, email, password } = request.only(['name', 'email', 'password'])

      if (!name || !email || !password) {
        return response.status(400).json({ message: 'Nama, email, dan password wajib diisi.' })
      }

      const existing = await User.findBy('email', email)
      if (existing) {
        return response.status(409).json({ message: 'Email sudah terdaftar.' })
      }

      const hashed = await hash.make(password)
      const user = await User.create({ name, email, password: hashed })

      const token = jwt.sign({ userId: user.id, role: 'user' }, JWT_SECRET, { expiresIn: '7d' })

      return response.json({
        token,
        user: { id: user.id, name: user.name, email: user.email },
      })
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async login({ request, response }: HttpContext) {
    try {
      const { email, password } = request.only(['email', 'password'])

      const user = await User.findBy('email', email)
      if (!user) {
        return response.status(401).json({ message: 'Email atau password salah.' })
      }

      const valid = await user.verifyPassword(password)
      if (!valid) {
        return response.status(401).json({ message: 'Email atau password salah.' })
      }

      const token = jwt.sign({ userId: user.id, role: 'user' }, JWT_SECRET, { expiresIn: '7d' })

      return response.json({
        token,
        user: { id: user.id, name: user.name, email: user.email },
      })
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async me({ request, response }: HttpContext) {
    try {
      const authHeader = request.header('authorization')
      if (!authHeader) return response.status(401).json({ message: 'Unauthorized' })

      const token = authHeader.replace('Bearer ', '')
      const payload = jwt.verify(token, JWT_SECRET) as { userId: number }
      const user = await User.findOrFail(payload.userId)

      return response.json({ id: user.id, name: user.name, email: user.email })
    } catch {
      return response.status(401).json({ message: 'Token tidak valid.' })
    }
  }
}
