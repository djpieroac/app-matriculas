import express from 'express'
import profileRoutes from './modules/profiles/profiles.route.js'
import userRoutes from './modules/user/user.routes.js'
import authRoutes from './auth/auth.routes.js'
import studentRoutes from './modules/students/students.routes.js'


const router = express.Router();


router.use('/profiles', profileRoutes);
router.use('/users', userRoutes);
router.use('/students', studentRoutes);



router.use('/auth', authRoutes);

export default router;