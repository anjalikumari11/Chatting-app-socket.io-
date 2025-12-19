const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const { ChatsWithUserId, chatWithChatId } = require("../controller/chatsController");

const router = express.Router();
router.get("/AllChats/:userId", ChatsWithUserId);
router.post("/chats",chatWithChatId);

module.exports = router;