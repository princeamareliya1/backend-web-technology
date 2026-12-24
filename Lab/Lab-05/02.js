const { spawn } = require('child_process');

const isWindows = process.platform === 'win32';
d
const command = isWindows ? 'cmd' : 'ls';
const args = isWindows ? ['/c', 'dir'] : ['-l'];

const child = spawn(command, args);

child.stdout.on('data', (data) => {
    console.log(`Output:\n${data.toString()}`);
});

child.stderr.on('data', (data) => {
    console.error(`Error:\n${data.toString()}`);
});

child.on('close', (code) => {
    console.log(`Process exited with code ${code}`);
});
