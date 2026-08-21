
// import { appendFile } from "node:fs";
import fs from "node:fs/promises";
const filepath="userdata.json";

async function createFile(content) {
    try{
 await fs.writeFile("userdata.json", content, "utf-8");
    console.log("File created successfully");
 }
catch(err){
    console.log("Error in the file ");
}}
 async function readFile() {
    try{
await fs.promises.readFile("userdata.json", "utf-8");
    console.log(data);
 }
 catch(err){
    console.log("Error in the file ");
}}
async function appendFile(content) {
    try{
 await fs.appendFile("userdata.json", content, "utf-8");
    console.log("File appended successfully");
 }
catch(err){
    console.log("Error in the file ");
}}
async function deleteFile() {
    try{
 await fs.unlink("userdata.json");
    console.log("File deleted successfully");
 }
catch(err){
    console.log("Error in deleting the file ");
}}

"function calling"
createFile("hello world");
appendFile("hello adarsh");
deleteFile();


    
