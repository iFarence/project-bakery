import type { HttpContext } from '@adonisjs/core/http'
import Admin from '#models/admin'

export default class AuthController {
  async login({ request }: HttpContext) {
    const { username, password } = request.only(['username', 'password'])

    const admin = await Admin.query()
      .where('username', username)
      .where('password', password)
      .first()

    if (admin) {
      return {
        token: 'admin-token',
      }
    }

    return {
      error: 'Invalid credentials',
    }
  }
}
