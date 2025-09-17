import express from 'express'

import * as profilesController from './profiles.controller.js'
const router = express.Router();

router.get('/', profilesController.getProfiles.bind(profileController))
router.get('/:id', profilesController.getProfilesById.bind(profileController))
router.post('/', profilesController.createdProfiles.bind(profileController))
router.put('/:id', profilesController.updateProfiles.bind(profileController))
router.delete('/:id', profilesController.deleteProfiles.bind(profileController))
router.get(
  '/user/:userId',
  profileController.getProfilesByUserId.bind(profilesController)
)

export default router