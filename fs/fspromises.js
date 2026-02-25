const fs=require("fs");
const path = require("path");

const fileName = "fsPromises.txt";
const filePath = path.join(__dirname, fileName);

const file = __dirname;

// fs.promises
//   .readdir(__dirname)
//   .then(data => console.log(data))
//   .catch(err => console.error(err));

//write the inside the file
fs.promises
  .writeFile(filePath, "this is the initial file  data","utf-8")
  .then(console.log("File created successfully!"))
  .catch((err)=> console.log(err));

  //read the file 


 fs.promises
   .readFile(fileName,"utf-8")
   .then((data)=>console.log(data))
   .catch((err)=>console.error("Error reading |  file:" , err));
