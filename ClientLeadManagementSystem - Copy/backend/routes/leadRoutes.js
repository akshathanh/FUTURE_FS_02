const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leadController');

const auth = require('../middleware/authMiddleware');

// Public route for website contact forms
router.post('/submit', leadController.createLead);

// Protected routes
router.use(auth);
router.get('/', leadController.getLeads);
router.post('/', leadController.createLead);
router.patch('/:id/status', leadController.updateLeadStatus);
router.post('/:id/notes', leadController.addNote);
router.delete('/:id', leadController.deleteLead);

module.exports = router;
