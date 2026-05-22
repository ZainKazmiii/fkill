import childProcess from 'node:child_process';
import process from 'node:process';

const child = childProcess.spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], {
	stdio: 'ignore',
});

console.log(child.pid);
setInterval(() => {}, 1000);
