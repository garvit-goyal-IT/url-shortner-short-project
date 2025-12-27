const express= require('express')
const {handleGeneraterUserId,handleRedirectUser,handleAnalytics}= require('../controller/url')

const router= express.Router()

router.post('/', handleGeneraterUserId)
router.get('/:id', handleRedirectUser)
router.get('/analytics/:id', handleAnalytics)

module.exports= router