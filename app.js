const http = require("http");
const userRequestHandler = require("./user.js");
const server = http.createServer(userRequestHandler);

const PORT = 4000;
server.listen(PORT, () => {
  console.log("Server listening on PORT: ", PORT);
});
