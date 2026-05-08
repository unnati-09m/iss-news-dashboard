import { useState, useCallback } from 'react';
import { sendChatMessage } from '../services/api';
import { loadChatHistory, saveChatHistory, clearChatHistory } from '../utils/storage';

export function useChatbot() {
  const [messages, setMessages] = useState(() => loadChatHistory());
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', content: trimmed, id: Date.now() };
    const updatedMessages = [...messages, userMsg];

    setMessages(updatedMessages);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const response = await sendChatMessage(updatedMessages);
      const aiMsg = { role: 'assistant', content: response, id: Date.now() + 1 };
      const finalMessages = [...updatedMessages, aiMsg];
      setMessages(finalMessages);
      saveChatHistory(finalMessages);
    } catch (err) {
      const errMsg = err.message || 'Something went wrong. Please try again.';
      setError(errMsg);
      const errResponse = {
        role: 'assistant',
        content: `⚠️ ${errMsg}`,
        id: Date.now() + 1,
        isError: true,
      };
      const finalMessages = [...updatedMessages, errResponse];
      setMessages(finalMessages);
      saveChatHistory(finalMessages);
    } finally {
      setLoading(false);
    }
  }, [messages, loading]);

  const clearChat = useCallback(() => {
    setMessages([]);
    clearChatHistory();
  }, []);

  return { messages, input, setInput, loading, error, sendMessage, clearChat };
}
