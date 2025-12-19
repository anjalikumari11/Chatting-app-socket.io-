const express = require('express');
const { getMessages, getByMsgId } = require('../controller/messageController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.get("/getChatMsg/:chatId",authMiddleware,getMessages);
router.post("/Msgid",authMiddleware,getByMsgId);

module.exports = router;