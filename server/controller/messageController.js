const { prisma } = require("../config/prisma");

const sendMessage = async (req, res) => {
  try {
    const {
      chatId,
      senderId,
      receiverId,
      messageType,
      message
    } = req.body;

    const newMessage = await prisma.message.create({
      data: {
        chatId,
        senderId,
        receiverId,
        messageType,
        message
      }
    });

    res.status(201).json({
      success: true,
      data: newMessage
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error
    });
  }
};

const getMessages = async (req,res) => {
  try {
    const {chatId} = req.params;
    const result = await prisma.message.findMany({
      where:{
        chat_id:Number(chatId)
      }
    })
    return res.status(200).json({
      success:true,
      result
    });
  } catch (error) {
     res.status(500).json({
      success: false,
      error
    });
  }
}

const getByMsgId = async (req,res) => {
try {
  const {id} = req.body;
  const result = await prisma.message.findFirst({
    where:{id}
  })
   return res.status(200).json({
      success:true,
      result:result.message
    });
} catch (error) {
   res.status(500).json({
      success: false,
      error
    });
}  
}

module.exports = {sendMessage,getMessages,getByMsgId}