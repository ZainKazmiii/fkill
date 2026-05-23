import childProcess from 'node:child_process';
import fs from 'node:fs';
import process from 'node:process';

const markerPath = process.argv[2];

if (!markerPath) {
	throw new Error('Missing marker path argument');
}

const child = childProcess.spawn(process.execPath, ['fixture-tree-child.js'], {stdio: 'ignore'});

fs.writeFileSync(markerPath, JSON.stringify({childPid: child.pid}));

setInterval(() => {}, 1000);
