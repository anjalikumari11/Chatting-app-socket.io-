const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {sendRequest, checkreq, FriendRequest, acceptRequest, rejectRequest,} = require("../controller/requestController");

const router = express.Router();

router.post("/send-request",authMiddleware,sendRequest);
router.post("/check-req",authMiddleware,checkreq);
router.post("/getAll",authMiddleware,FriendRequest);
router.put("/accept/:reqId",authMiddleware,acceptRequest);
router.put("/reject/:reqId",authMiddleware,rejectRequest);

module.exports = router;