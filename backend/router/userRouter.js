const express = require('express')
const { createHandler,findHandler } = require('../controller/userController')

const router = express.Router()

router.post('/users', createHandler )
router.get('/users', findHandler )

module.exports = router