import process from 'node:process';
import childProcess from 'node:child_process';

const child = childProcess.spawn(process.execPath, ['-e', 'setInterval(() => {}, 10_000)'], {
	stdio: 'ignore',
});

process.stdout.write(`${child.pid}\n`);
setInterval(() => {}, 10_000);
