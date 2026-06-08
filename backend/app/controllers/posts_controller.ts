import type { HttpContext } from '@adonisjs/core/http'
import Post from '#models/post'
import app from '@adonisjs/core/services/app'
import { randomUUID } from 'node:crypto'

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export default class PostsController {
  async index() {
    return await Post.query().orderBy('created_at', 'desc')
  }

  async show({ params, response }: HttpContext) {
    try {
      return await Post.findByOrFail('slug', params.slug)
    } catch {
      return response.status(404).json({ message: 'Post not found' })
    }
  }

  async store({ request, response }: HttpContext) {
    try {
      const thumbnail = request.file('thumbnail', {
        extnames: ['jpg', 'jpeg', 'png', 'webp'],
        size: '2mb',
      })

      let thumbnailFilename: string | null = null

      if (thumbnail && thumbnail.isValid) {
        thumbnailFilename = `${randomUUID()}.${thumbnail.extname}`
        await thumbnail.move(app.publicPath('uploads'), { name: thumbnailFilename })
      }

      const title = request.input('title')
      const baseSlug = generateSlug(title)

      let slug = baseSlug
      let counter = 1
      while (await Post.findBy('slug', slug)) {
        slug = `${baseSlug}-${counter}`
        counter++
      }

      const post = await Post.create({
        title,
        slug,
        thumbnail: thumbnailFilename,
        excerpt: request.input('excerpt', null),
        content: request.input('content'),
      })

      return post
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async update({ params, request, response }: HttpContext) {
    try {
      const post = await Post.findOrFail(params.id)

      const thumbnail = request.file('thumbnail', {
        extnames: ['jpg', 'jpeg', 'png', 'webp'],
        size: '2mb',
      })

      let thumbnailFilename = post.thumbnail

      if (thumbnail && thumbnail.isValid) {
        thumbnailFilename = `${randomUUID()}.${thumbnail.extname}`
        await thumbnail.move(app.publicPath('uploads'), { name: thumbnailFilename })
      }

      const title = request.input('title', post.title)

      let slug = post.slug
      if (title !== post.title) {
        const baseSlug = generateSlug(title)
        slug = baseSlug
        let counter = 1
        while (true) {
          const existing = await Post.findBy('slug', slug)
          if (!existing || existing.id === post.id) break
          slug = `${baseSlug}-${counter}`
          counter++
        }
      }

      post.merge({
        title,
        slug,
        thumbnail: thumbnailFilename,
        excerpt: request.input('excerpt', post.excerpt),
        content: request.input('content', post.content),
      })

      await post.save()
      return post
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async destroy({ params, response }: HttpContext) {
    try {
      const post = await Post.findOrFail(params.id)
      await post.delete()
      return { message: 'deleted' }
    } catch (error) {
      const err = error as Error
      return response.status(500).json({ message: err.message })
    }
  }

  async showById({ params, response }: HttpContext) {
    try {
      return await Post.findOrFail(params.id)
    } catch {
      return response.status(404).json({ message: 'Post not found' })
    }
  }
}
