import router from '@adonisjs/core/services/router'
import { sep, normalize } from 'node:path'
import app from '@adonisjs/core/services/app'

const PostsController = () => import('#controllers/posts_controller')
const GalleryController = () => import('#controllers/gallery_controller')
const AuthController = () => import('#controllers/auth_controller')
const BreadController = () => import('#controllers/breads_controller')
const UserAuthController = () => import('#controllers/user_auths_controller')
const CommentsController = () => import('#controllers/comments_controller')
const ContactsController = () => import('#controllers/contact_controller')

const PATH_TRAVERSAL_REGEX = /(?:^|[\\/])\.\.(?:[\\/]|$)/

router.get('/uploads/*', ({ request, response }) => {
  const filename = request.param('*').join(sep)
  const filePath = app.publicPath('uploads', filename)
  if (PATH_TRAVERSAL_REGEX.test(normalize(filename))) {
    return response.badRequest('Malformed path')
  }
  return response.download(filePath)
})

router.get('/gallery-files/*', ({ request, response }) => {
  const filename = request.param('*').join(sep)
  if (PATH_TRAVERSAL_REGEX.test(normalize(filename))) {
    return response.badRequest('Malformed path')
  }
  const filePath = app.publicPath('gallery', filename)
  return response.download(filePath)
})

router.get('/breads/categories', [BreadController, 'categories'])
router.get('/breads', [BreadController, 'index'])
router.post('/breads', [BreadController, 'store'])
router.get('/breads/:id', [BreadController, 'show'])
router.post('/breads/:id/update', [BreadController, 'update'])
router.delete('/breads/:id', [BreadController, 'destroy'])
router.post('/breads/:id/toggle', [BreadController, 'toggleActive'])
router.post('/breads/:id/restore', [BreadController, 'restore'])

router.post('/login', [AuthController, 'login'])

router.post('/user/register', [UserAuthController, 'register'])
router.post('/user/login', [UserAuthController, 'login'])
router.get('/user/me', [UserAuthController, 'me'])

router.get('/gallery', [GalleryController, 'index'])
router.post('/gallery/upload', [GalleryController, 'upload'])
router.post('/gallery/:id/update', [GalleryController, 'update'])
router.delete('/gallery/:id', [GalleryController, 'destroy'])

router.get('/posts', [PostsController, 'index'])
router.get('/posts/:slug', [PostsController, 'show'])
router.post('/posts', [PostsController, 'store'])
router.post('/posts/:id/update', [PostsController, 'update'])
router.delete('/posts/:id', [PostsController, 'destroy'])
router.get('/posts/by-id/:id', [PostsController, 'showById'])

router.get('/posts/:slug/comments', [CommentsController, 'index'])
router.post('/posts/:slug/comments', [CommentsController, 'store'])

router.get('/admin/comments', [CommentsController, 'adminIndex'])
router.patch('/admin/comments/:id', [CommentsController, 'updateStatus'])
router.delete('/admin/comments/:id', [CommentsController, 'destroy'])

router.get('/contacts', [ContactsController, 'index'])
router.post('/contacts', [ContactsController, 'store'])
router.put('/contacts/:id', [ContactsController, 'update'])
router.delete('/contacts/:id', [ContactsController, 'destroy'])
