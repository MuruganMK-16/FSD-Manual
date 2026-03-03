const express = require('express');
const router = express.Router();
router.get('/', (req, res) => {
res.send('Welcome to the Home Page');
});
router.get('/about', (req, res) => {
res.send('Welcome to the About Page');
});
router.get('/contact', (req, res) => {
res.send('Welcome to the Contact Page');
});
module.exports = router;