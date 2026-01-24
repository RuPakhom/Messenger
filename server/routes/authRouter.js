import { Router } from 'express'
import controller from '../controllers/authController.js'
import requireAuth from '../middlewares/requireAuth.js'

const router = Router()

router.post('/register', controller.register)
router.post('/login', controller.login)
router.post('/logout', controller.logout)
router.get('/me', requireAuth, controller.me)

export default router
