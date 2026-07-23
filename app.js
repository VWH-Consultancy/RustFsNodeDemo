const { upload, read, update, remove, list } = require("./crud");

const action = process.argv[2];

switch (action) {
  case "upload":
    upload();
    break;

  case "read":
    read();
    break;

  case "update":
    update();
    break;

  case "delete":
    remove();
    break;

  case "list":
    list();
    break;

  default:
    console.log("Usage:");
    console.log("node app.js upload");
    console.log("node app.js read");
    console.log("node app.js update");
    console.log("node app.js delete");
    console.log("node app.js list");
}
