// 1. What is the Node.js Event Loop?
//The Event Loop is the mechanism that enables Node.js to perform non-blocking asynchronous
//I/O while JavaScript execution runs on a single thread.

//========================================================//
// 2. What is Libuv and What Role Does It Play in Node.js?
//libuv :is a C library that provides Node.js with asynchronous processes.
//  handle the asynchronous operation without blocking the JavaScript execution thread.

//========================================================//
// 3. How Does Node.js Handle Asynchronous Operations Under the Hood?
// by using Event loop , Main Thread and Thread Pool

//========================================================//
// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
//Call Stack: Executes JavaScript functions synchronously.
//Event Queue: Holds functions that are ready to be executed.
//Event Loop: checks the Call Stack and processes asynchronous callbacks when the JavaScript execution context is ready.

//========================================================//
// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size?
//Thread Pool : is a set of worker threads managed by libuv for certain asynchronous operations.
//by using : UV_THREADPOOL_SIZE=8 node app.js

//========================================================//
// 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?
//Blocking code : prevents the JavaScript thread from continuing until the operation finishes.
//Non-blocking code : starts an asynchronous operation and allows the JavaScript thread to continue executing another code while the operation completes in the background.
