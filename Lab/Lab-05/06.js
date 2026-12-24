
const EventEmitter = require('events');

const emitter = new EventEmitter();

emitter.on('greet', () => {
    console.log("Hello! Welcome to Node.js Events.");
});

emitter.emit('greet');