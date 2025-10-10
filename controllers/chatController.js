const { generateChatResponse } = require('../services/chatService');

const chat = async (req, res) => {
  try {
    // Defensive: req.body may be undefined if Content-Type missing or middleware not applied
    const body = req.body || {};
    const prompt = (typeof body.prompt === 'string' && body.prompt) || req.query.prompt;

    console.log('[chatController] request headers:', {
      origin: req.headers.origin,
      contentType: req.headers['content-type'],
      authorization: !!req.headers.authorization
    });
    console.log('[chatController] request body sample:', body && (Object.keys(body).length ? body : '<empty>'));

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ message: 'Prompt (string) is required — send JSON body { "prompt": "..." } with Content-Type: application/json or use ?prompt= in query string' });
    }

    const reply = await generateChatResponse(prompt);
    res.json({ reply });
  } catch (error) {
    console.error('[chatController] error:', error && error.message ? error.message : error);
    res.status(500).json({ message: error.message || String(error) });
  }
};

module.exports = { chat };
