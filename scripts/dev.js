import { spawn } from 'node:child_process';
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const server = spawn(process.execPath, ['server/index.js'], { stdio: 'inherit' });
const vite = spawn(npm, ['run', 'dev'], { stdio: 'inherit', shell: process.platform === 'win32' });
function stop() { server.kill(); vite.kill(); }
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
