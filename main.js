const fs = require("fs");
const crypto = require("crypto");

console.log("1. Start");

// Timer (macrotask - Timers phase)
setTimeout(() => {
  console.log("2. setTimeout callback");
}, 0);

// Immediate (macrotask - Check phase)
setImmediate(() => {
  console.log("3. setImmediate callback");
});

// Promise (microtask)
Promise.resolve().then(() => {
  console.log("4. Promise resolved");
});

// process.nextTick (microtask - higher priority)
process.nextTick(() => {
  console.log("5. process.nextTick");
});

// File system I/O (thread pool)
fs.readFile("example.txt", "utf8", () => {
  console.log("6. fs.readFile callback");

  // CPU-intensive async crypto (thread pool)
  crypto.pbkdf2("password", "salt", 100000, 64, "sha512", () => {
    console.log("7. crypto.pbkdf2 callback");
  });

  // Microtask inside I/O callback
  Promise.resolve().then(() => {
    console.log("8. Promise inside fs.readFile");
  });
});

console.log("9. End");
