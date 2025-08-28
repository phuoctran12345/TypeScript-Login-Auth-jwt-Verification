const express = require('express');
const router = express.Router();
const {register, login ,verifyUser , resendVerification} = require('../UserController/UserController.js'); // nếu đây export 1 hàm tên register

router.post('/user/register', register);

router.post('/login', login);

router.get('/verify/:token',verifyUser );

router.get('/resendVerification' , resendVerification);

module.exports = router;