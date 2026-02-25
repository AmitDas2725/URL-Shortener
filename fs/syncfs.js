const fs = require('fs');
const path = require('path'); 
 const fileName = "test.txt";
// fs.writeFileSync(fileName,"this is the  initial Data","utf-8");
// const writeFile = fs.writeFileSync(
//  fileName,
//   "This is the initial Data",
//   "utf-8"
// );
// console.log(writeFile)
const filePath = path.join(__dirname, fileName);
const writeFile = fs.writeFileSync(
    filePath,
    "This is  the initail Data,updated1",
    "utf-8"
); 
console.log(writeFile)

//read the data ;

// const readFile = fs.readFileSync(filePath);
// console.log(readFile.toString());

const readFile = fs.readFileSync(filePath,"utf-8");
console.log(readFile);

//modify inside the file using appendFile

const appendFile = fs.appendFileSync(
    filePath,
    "\nThis is the initial Data",
    "utf-8"
);
console.log(appendFile) 

// for delete the file 

// const fileDelete = fs.unlinkSync(filePath);
// console.log(fileDelete)

// for rename the file 

const newUpdatedFileName = "updateTest.txt";
const newFilePath =  path.join(__dirname, newUpdatedFileName);
const renameFile = fs.renameSync(filePath, newFilePath);
console.log(renameFile);
