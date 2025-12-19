const { prisma } = require("../config/prisma");
const { getSocket } = require("../config/socket");
const userSocketMap = require("../config/userSocketMap");

const sendRequest = async (req, res) => {
    try {
        const { senderId, receiverId } = req.body;

        const exist = await prisma.request.findFirst({
            where: { senderId: Number(senderId), receiverId: Number(receiverId) },
        });

        if (exist) {
            return res.status(201).json({ message: "Please wait for request accept" });
        }

        const result = await prisma.request.create({
            data: {
                senderId: Number(senderId),
                receiverId: Number(receiverId),
            },
        });

        const io = getSocket();
        const receiverSocket = userSocketMap.get(Number(receiverId));

        if (receiverSocket) {
            io.to(receiverSocket).emit("new-request", {
                senderId,
                message: "You received a new friend request!",
            });
        } else {
            console.log("Receiver socket bnot found")
        }

        return res.status(201).json({
            message: "Request sent",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "backend error" });
    }
};


const checkreq = async (req, res) => {
    const { senderId, receiverId } = req.body;

    const exist = await prisma.request.findFirst({
        where: {
            senderId: senderId,
            receiverId: receiverId
        }
    });

    if (exist) {
        return res.status(201).json({ message: "true" });
    }

    return res.status(201).json({ message: "false" });
};

const FriendRequest = async (req, res) => {
    try {
        const { receiverId } = req.body;
        const result = await prisma.request.findMany({
            where: {
                receiverId: receiverId,
                status: "Pending"
            }
        })
        return res.status(201).json({ result })
    } catch (error) {
        return res.status(500).json({ message: "backend error" });
    }
}

const acceptRequest = async (req, res) => {
    try {
        const { reqId } = req.params;
        const { senderId, receiverId } = req.body;
          await prisma.request.update({
            where: {
                reqid: Number(reqId),
            },
            data: {
                status: "Accept",
            },
        });
        // create new chat in chat table
        const userOne = senderId < receiverId ? senderId : receiverId;
        const userTwo = senderId < receiverId ? receiverId : senderId;
        const chat = await prisma.chats.create({
            data: {
                user_one_id: Number(userOne),
                user_two_id: Number(userTwo),
                last_message_id: null,
                last_message_at: null,
            }
        })
      


        return res.status(200).json({
            message: "Request Accepted",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "backend error" });
    }
};

const rejectRequest = async (req, res) => {
    try {
        const { reqId } = req.params;
        await prisma.request.update({
            where: {
                reqid: Number(reqId)
            },
            data: {
                status: "Rejected"
            }
        })
        return res.status(200).json({
            message: "Request Rejected",
        });
    } catch (error) {
        return res.status(500).json({ message: "backend error" });
    }
}


module.exports = { sendRequest, checkreq, FriendRequest, acceptRequest, rejectRequest };
