
const mineflayer = require('mineflayer');

const botOptions = {
    host: 'goodunstable-smp.aternos.me',
    port: 14138,
    username: 'AFK_Bot_Free', 
    version: '1.21.1'
};

function createBot() {
    console.log('Пробуємо зайти на сервер...');
    const bot = mineflayer.createBot(botOptions);

    bot.on('spawn', () => {
        console.log('Ура! Бот зайшов на сервер і стоїть на спавні.');
        
        setInterval(() => {
            bot.setControlState('jump', true);
            setTimeout(() => {
                bot.setControlState('jump', false);
            }, 500);
        }, 30000);
    });

    bot.on('end', () => {
        console.log('Бота відключено. Перепідключення через 15 секунд...');
        setTimeout(createBot, 15000);
    });

    bot.on('error', (err) => {
        console.log('Помилка сервера:', err.message);
    });
}

createBot();
