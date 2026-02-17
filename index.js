const Imap = require("./lib/Connection");
const { credentials } = require("./credentials");

const { HOST, USER, PASSWORD } = credentials;
const PORT = 993;
const imap = new Imap({
  connTimeout: 2147483647,
  host: HOST,
  port: PORT,
  tls: true,
  autotls: true,
  user: USER,
  password: PASSWORD,
  debug: console.debug,
});
imap.connect(); // entry point for debugging
