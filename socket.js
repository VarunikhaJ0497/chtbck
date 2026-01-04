
let onlineUsers = [];

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("Connected:", socket.id);

    socket.on("join", (userId) => {
      socket.userId = userId;

      if (!onlineUsers.includes(userId)) {
        onlineUsers.push(userId);
      }

      io.emit("onlineUsers", onlineUsers);
      socket.join(userId);
    });

    socket.on("sendMessage", ({ senderId, receiverId, text }) => {
      io.to(receiverId).emit("receiveMessage", {
        senderId,
        text
      });
    });

    socket.on("disconnect", () => {
      onlineUsers = onlineUsers.filter(id => id !== socket.userId);
      io.emit("onlineUsers", onlineUsers);
    });
  });
};
