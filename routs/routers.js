const express = require('express');
const router = express.Router();
const paController = require('../controllers/controller.js');

// Define routes

router.get('/', paController.getHome);
router.get('/about', paController.about);
router.get('/menu', paController.menu);
router.get('/blog', paController.stories);
router.get('/contact', paController.contact);
router.get('/booking', paController.booking);

router.post('/booking', paController.submitContact);

module.exports = router;