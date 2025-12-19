const { Server } = require("socket.io");
const userSocketMap = require("./userSocketMap");
const { prisma } = require("./prisma");
let io = null;

function initlizeSocket(server) {
  io = new Server(server, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);

    socket.on("user-connected", (userId) => {
      userSocketMap.set(Number(userId), socket.id);
    });

    socket.on("sendMessage", async (data) => {
      try {
        const {
          chatId,
          senderId,
          receiverId,
          messageType,
          message
        } = data;

        console.log(data);

        if (chatId == 0) return;
        const savedMessage = await prisma.message.create({
          data: {
            chat_id: Number(chatId),
            sender_id: Number(senderId),
            receiver_id: Number(receiverId),
            message_type: messageType,
            message: message
          }
        });

        const newMsgId = savedMessage.id;
        const updateChatMsgId = await prisma.chats.update({
          where:{
            id:chatId
          },
          data:{
            last_message_id:newMsgId,
          }
        })
        const receiverSocket = userSocketMap.get(Number(receiverId));
        console.log(receiverSocket);

        if (receiverSocket) {
          console.log(`newMessage`);
          socket.to(receiverSocket).emit(
            `newMessage`,
            savedMessage
          );
        } else {
          console.log(userSocketMap);
        }

      } catch (error) {
        console.log("Socket Message Error:", error);
      }
    });


    socket.on("disconnect", () => {
      for (let [uid, sId] of userSocketMap) {
        if (sId === socket.id) {
          userSocketMap.delete(uid);
          break;
        }
      }
    });
  });

  return io;
}

function getSocket() {
  return io;
}

module.exports = { initlizeSocket, getSocket };
