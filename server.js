const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Kiểm tra sức khỏe server
app.get('/health', (req, res) => {
  res.json({ ok: true });
});

// Proxy chat đơn giản đến OpenAI
app.post('/api/chat', async (req, res) => {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'OPENAI_API_KEY chưa được thiết lập trên server.' });
    }

    const message = (req.body && req.body.message) || '';
    if (!message.trim()) {
      return res.status(400).json({ error: 'Thiếu tin nhắn' });
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'Bạn là một trợ lý hữu ích, trả lời ngắn gọn và rõ ràng.' },
          { role: 'user', content: message }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const text = await response.text();
      console.error('Lỗi OpenAI:', response.status, text);
      return res.status(502).json({ error: 'Lỗi từ phía OpenAI' });
    }

    const data = await response.json();
    const reply = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    res.json({ reply: reply || '' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});


