import type { HttpContext } from '@adonisjs/core/http'
import Contact from '#models/contact'

export default class ContactsController {
  async index({ response }: HttpContext) {
    const contacts = await Contact.all()
    return response.ok(contacts)
  }

  async store({ request, response }: HttpContext) {
    const data = request.only(['label', 'value', 'icon', 'href'])
    const contact = await Contact.create(data)
    return response.created(contact)
  }

  async update({ params, request, response }: HttpContext) {
    const contact = await Contact.findOrFail(params.id)
    const data = request.only(['label', 'value', 'icon', 'href'])
    contact.merge(data)
    await contact.save()
    return response.ok(contact)
  }

  async destroy({ params, response }: HttpContext) {
    const contact = await Contact.findOrFail(params.id)
    await contact.delete()
    return response.ok({ message: 'Deleted' })
  }
}
