import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Contact from '#models/contact'

export default class extends BaseSeeder {
  async run() {
    await Contact.query().delete()

    await Contact.createMany([
      {
        label: 'Instagram',
        value: '@4xxuce_',
        icon: 'instagram',
        href: 'https://www.instagram.com/4xxuce_',
      },
      {
        label: 'WhatsApp',
        value: '+62 823-3878-1137',
        icon: 'whatsapp',
        href: 'https://wa.me/6282338781137',
      },
      {
        label: 'Email',
        value: 'kookibucharest@gmail.com',
        icon: 'email',
        href: 'mailto:kookibucharest@gmail.com',
      },
      {
        label: 'Our Store',
        value: 'Bulevardul Ion Mihalache 119, 011179 București, Romania',
        icon: 'store',
        href: 'https://maps.google.com/?q=Bulevardul+Ion+Mihalache+119+București',
      },
    ])
  }
}
