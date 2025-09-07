const intId = setInterval(() => {}, 100);
console.log('Script running...');
console.log('Press Ctrl+C to shut down');

function shutdown() {
    return setTimeout(clearInterval, 1000, intId);
}

let exitTimeout = null;
process.on('SIGINT', () => {
    if (exitTimeout) return;
    console.log('Gracefully shutting down...');
    exitTimeout = shutdown();
});

process.on('exit', () => {
    console.log('Bye!');
});
