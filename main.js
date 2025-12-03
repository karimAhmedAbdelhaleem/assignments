// question 1 :
// console.log({Dir : __dirname} ,{file: __filename});

// -------------------------------------------------------------------------------------------------------------------

// question 2 :
// const path = require("node:path");
// const filepath = "/user/files/report.pdf";
// console.log(path.basename(filepath));

// -------------------------------------------------------------------------------------------------------------------

// question 3 :
// const path = require("node:path");
// const pathname = { dir: "folder", name: "app", ext: ".js"}
// console.log(path.format(pathname))

// -------------------------------------------------------------------------------------------------------------------

// question 4 :
// const path = require("node:path");
// const pathname = "/docs/readme.md"
// console.log(path.extname(pathname))

// -------------------------------------------------------------------------------------------------------------------

// question 5 :
// const path = require("node:path");
// const pathname = "/home/app/main.js";
// const { name, ext } = path.parse(pathname);
// console.log({ Name: name, Ext: ext });

// -------------------------------------------------------------------------------------------------------------------

// question 6 :
// const path = require("node:path");
// const pathname = "/home/user/file.txt";
// console.log(path.isAbsolute(pathname));

// -------------------------------------------------------------------------------------------------------------------

// question 7 :
// const path = require("node:path");
// const pathname = "src";
// const second = "components";
// const third = "app.js";
// console.log(path.join(pathname, second, third));

// -------------------------------------------------------------------------------------------------------------------

// question 8 :
// const path = require("node:path")
// console.log(path.resolve(__dirname , "./index.js"))

// -------------------------------------------------------------------------------------------------------------------

// question 9 :
// const path = require("node:path");
// const firstpath = "/folder1";
// const secondpath = "folder2/file.txt";
// console.log(path.join(firstpath, secondpath));

// -------------------------------------------------------------------------------------------------------------------

// question 10 :
// const path = require("node:path");
// const fs = require("node:fs");

// const filepath = path.resolve("file.txt")
// fs.unlink(filepath , (error)=> {
//     console.log("done")
// })

// -------------------------------------------------------------------------------------------------------------------

// question 11 :
// const path = require("node:path");
// const fs = require("node:fs");
// const filepath = "folder1"
// fs.mkdirSync(filepath)

// -------------------------------------------------------------------------------------------------------------------

// question 12 :
// const { EventEmitter } = require("node:events");
// const event = new EventEmitter();
// event.on("karim", () => {
//   console.log("Welcome event triggered!");
// });
// event.emit("karim");

// -------------------------------------------------------------------------------------------------------------------

// question 13 :
// const { EventEmitter } = require("node:events");
// const event = new EventEmitter();
// event.on("karim", (username) => {
//   console.log(`User logged in: ${username}`);
// });
// event.emit("karim", "Ahmed");

// -------------------------------------------------------------------------------------------------------------------

// question 14 :
// const path = require("node:path");
// const fs = require("node:fs");
// const pathname = path.resolve('notes.txt')
// const data  = fs.readFileSync(pathname,"utf-8")
// console.log(`the file content => "${data}"`);

// -------------------------------------------------------------------------------------------------------------------

// question 15 :
// const path = require("node:path");
// const fs = require("node:fs");
// const pathname = path.resolve("async.txt")
// fs.writeFile(pathname , "Async save" , (error)=>{
//     return console.log(error)
// })

// -------------------------------------------------------------------------------------------------------------------

// question 16 :
// const path = require("node:path");
// const fs = require("node:fs");
// const filepath =  path.resolve("notes.txt");
// console.log(fs.existsSync(filepath))

// -------------------------------------------------------------------------------------------------------------------

// question 17 :
// const os = require('node:os')
// console.log({platform : os.platform() , Arch: os.arch()})


