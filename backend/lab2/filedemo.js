
// import { fs } from "node:fs";
import fs from "node:fs/promises";
const filepath="userdata.txt";

async function createFile(content) {
    try{
 await fs.writeFile("userdata.txt", content, "utf-8");
    console.log("File created successfully");
 }
catch(err){
    console.log("Error in the file ");
}}
 async function readFile() {
    try{
await fs.promises.readFile("userdata.txt", "utf-8");
    console.log(data);
 }
 catch(err){
    console.log("Error in the file ");
}}
async function appendFile(content) {
    try{
 await fs.appendFile("userdata.txt", content, "utf-8");
    console.log("File appended successfully");
 }
catch(err){
    console.log("Error in the file ");
}}
async function deleteFile() {
    try{
 await fs.unlink("userdata.txt");
    console.log("File deleted successfully");
 }
catch(err){
    console.log("Error in deleting the file ");
}}

"function calling"
// createFile("hello world");
// appendFile("hello adarsh");
deleteFile();


    
