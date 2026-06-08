import { defineConfig } from '@adonisjs/cors'

const corsConfig = defineConfig({
  /**
   * Aktifkan CORS
   */
  enabled: true,

  /**
   * DEVELOPMENT MODE:
   * pakai true agar tidak kena masalah localhost / 127.0.0.1 / port beda
   */
  origin: true,

  /**
   * Method yang diizinkan
   */
  methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'],

  /**
   * Header yang diizinkan
   * true = terima semua header (aman untuk development)
   */
  headers: true,

  /**
   * Header yang boleh diakses di browser
   */
  exposeHeaders: [],

  /**
   * Kalau pakai cookie / auth token
   */
  credentials: true,

  /**
   * Cache preflight request (OPTIONS)
   */
  maxAge: 90,
})

export default corsConfig
