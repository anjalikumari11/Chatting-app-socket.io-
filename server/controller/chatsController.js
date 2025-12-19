const { prisma } = require("../config/prisma");

const ChatsWithUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    const chats = await prisma.chats.findMany({
      where: {
        OR: [
          { user_one_id: Number(userId) },
          { user_two_id: Number(userId) }
        ]
      },
      include: {
        userOne: true,
        userTwo: true,
      }
    });
    return res.status(200).json({
      success: true,
      result: chats
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


const chatWithChatId = async (req, res) => {
  try {

    const { chatId } = req.body;
    const result = await prisma.chats.findFirst({
      where: {
        id: chatId
      },
      include: {
        userOne: true,
        userTwo: true,
      }
    })
    return res.status(200).json({ result });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
}
module.exports = { ChatsWithUserId, chatWithChatId };