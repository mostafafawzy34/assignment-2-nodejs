const path = require('path');

// 1. Logs current file path and directory
const logPaths = () => console.log({ File: __filename, Dir: path.dirname(__filename) });

// 2. Returns file name
const getFileName = (p) => path.basename(p);

// 3. Builds path from object
const buildPath = (obj) => path.join(obj.dir, obj.name + obj.ext);

// 4. Returns extension
const getExt = (p) => path.extname(p);

// 5. Parses path
const parsePath = (p) => path.parse(p); 

// 6. Checks if absolute
const isAbsolute = (p) => path.isAbsolute(p);

// 7. Joins multiple segments
const joinSegments = (...args) => path.join(...args);

// 8. Resolves to absolute
const resolvePath = (p) => path.resolve(p);

// 9. Joins two paths
const joinTwo = (p1, p2) => path.join(p1, p2);


const fs = require('fs');

// 10. Deletes asynchronously
const deleteFile = (p) => fs.unlink(p, (err) => err ? console.error(err) : console.log("File deleted"));

// 11. Creates folder synchronously
const createFolder = (name) => fs.mkdirSync(name);

// 14. Reads file synchronously
const readContent = (p) => fs.readFileSync(p, 'utf8');

// 15. Writes asynchronously
const writeAsync = (p, content) => fs.writeFile(p, content, (err) => console.log("Async save"));

// 16. Check if directory exists
const checkExists = (p) => fs.existsSync(p);

const EventEmitter = require('events');
const os = require('os');

// 12 & 13. Event Emitter
const myEmitter = new EventEmitter();
myEmitter.on('start', () => console.log("Welcome event triggered!"));
myEmitter.on('login', (username) => console.log(`User logged in: ${username}`));

// 17. Returns OS platform and architecture
const getOSInfo = () => ({ Platform: os.platform(), Arch: os.arch() });

