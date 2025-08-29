const express = require('express');
const router = express.Router();
const {register, login ,verifyUser , resendVerification, updateUser} = require('../UserController/UserController.js'); // nếu đây export 1 hàm tên register

router.post('/user/register', register);

router.post('/login', login);

router.put('/updateUser' , JWT_AUTH , updateUser );

router.get('/verify/:token',verifyUser );

router.get('/resendVerification' , resendVerification);

module.exports = router;