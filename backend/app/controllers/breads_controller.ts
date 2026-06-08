import type { HttpContext } from '@adonisjs/core/http'
import Bread from '#models/bread'
import app from '@adonisjs/core/services/app'
import { randomUUID } from 'node:crypto'
import { DateTime } from 'luxon'

export default class BreadsController {
  async index({ request }: HttpContext) {
    const q = request.input('q', '')
    const category = request.input('category', '')
    const all = request.input('all', '')
    const withDeleted = request.input('withDeleted', '')

    const query = Bread.query()

    if (!withDeleted) {
      query.whereNull('deleted_at')
    }

    if (!all) {
      query.where('is_active', true)
    }

    if (category && category !== 'all') {
      query.where('category', category)
    }

    if (q && q.trim().length > 0) {
      query.whereILike('name', `%${q.trim()}%`)
    }

    return await query.orderBy('name', 'asc')
  }

  async destroy({ params, request, response }: HttpContext) {
    try {
      const bread = await Bread.findOrFail(params.id)
      const deletedBy = request.qs().deletedBy || request.input('deletedBy', 'Admin')
      bread.deletedBy = deletedBy
      bread.deletedAt = DateTime.now()
      bread.isActive = false
      await bread.save()
      return { message: 'deleted', deletedBy }
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async restore({ params, response }: HttpContext) {
    try {
      const bread = await Bread.findOrFail(params.id)
      bread.deletedBy = null
      bread.deletedAt = null
      bread.isActive = true
      await bread.save()
      return bread
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async categories() {
    const breads = await Bread.query().where('is_active', true)
    const map: Record<string, number> = {}
    for (const b of breads) {
      map[b.category] = (map[b.category] ?? 0) + 1
    }
    return Object.entries(map).map(([name, count]) => ({ name, count }))
  }

  async store({ request, response }: HttpContext) {
    try {
      const image = request.file('image', {
        extnames: ['jpg', 'jpeg', 'png', 'webp'],
        size: '2mb',
      })

      let imageUrl: string | null = null

      if (image && image.isValid) {
        const filename = `${randomUUID()}.${image.extname}`
        await image.move(app.publicPath('uploads'), { name: filename })
        imageUrl = `/uploads/${filename}`
      }

      const bread = await Bread.create({
        name: request.input('name'),
        category: request.input('category'),
        price: request.input('price'),
        stock: request.input('stock'),
        description: request.input('description', null),
        isActive: true,
        imageUrl,
      })

      return bread
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async show({ params, response }: HttpContext) {
    try {
      return await Bread.findOrFail(params.id)
    } catch {
      return response.status(404).json({ message: 'Bread not found' })
    }
  }

  async update({ params, request, response }: HttpContext) {
    try {
      const bread = await Bread.findOrFail(params.id)

      const image = request.file('image', {
        extnames: ['jpg', 'jpeg', 'png', 'webp'],
        size: '2mb',
      })

      let imageUrl = bread.imageUrl

      if (image && image.isValid) {
        const filename = `${randomUUID()}.${image.extname}`
        await image.move(app.publicPath('uploads'), { name: filename })
        imageUrl = `/uploads/${filename}`
      }

      bread.merge({
        name: request.input('name'),
        category: request.input('category'),
        price: request.input('price'),
        stock: request.input('stock'),
        description: request.input('description', bread.description),
        imageUrl,
      })
      await bread.save()
      return bread
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async toggleActive({ params, response }: HttpContext) {
    try {
      const bread = await Bread.findOrFail(params.id)
      bread.isActive = !bread.isActive
      await bread.save()
      return bread
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }
}
