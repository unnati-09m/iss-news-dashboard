import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Trash2, Bot, ChevronDown, Loader2 } from 'lucide-react';
import { useChatbot } from '../hooks/useChatbot';

function MessageBubble({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'} items-end mb-3`}
    >
      {/* Avatar */}
      <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
        style={{ background: isUser ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
        {isUser ? '👤' : '🤖'}
      </div>
      {/* Bubble */}
      <div className={`max-w-[75%] px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap ${isUser ? 'chat-bubble-user' : 'chat-bubble-ai'}`}
        style={{ wordBreak: 'break-word' }}>
        {msg.content}
      </div>
    </motion.div>
  );
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const { messages, input, setInput, loading, sendMessage, clearChat } = useChatbot();
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) sendMessage(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim()) sendMessage(input);
    }
  };

  return (
    <>
      {/* FAB Button */}
      <motion.button
        id="chatbot-toggle"
        onClick={() => setOpen((p) => !p)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
        style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 0 24px rgba(99,102,241,0.5)' }}
        aria-label="Toggle AI chatbot"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <ChevronDown size={22} color="white" />
            </motion.span>
          ) : (
            <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <Bot size={22} color="white" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="chatbot-window"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed bottom-24 right-6 z-50 flex flex-col rounded-2xl overflow-hidden shadow-2xl"
            style={{
              width: '360px', height: '520px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              backdropFilter: 'blur(16px)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3"
              style={{ background: 'linear-gradient(135deg,rgba(99,102,241,0.2),rgba(139,92,246,0.15))', borderBottom: '1px solid var(--border-color)' }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-base"
                  style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>🤖</div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>AstroAI</p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Powered by Mistral-7B</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={clearChat} title="Clear chat"
                  className="p-1.5 rounded-lg transition-all hover:opacity-70">
                  <Trash2 size={15} style={{ color: 'var(--text-secondary)' }} />
                </button>
                <button onClick={() => setOpen(false)} title="Close"
                  className="p-1.5 rounded-lg transition-all hover:opacity-70">
                  <X size={15} style={{ color: 'var(--text-secondary)' }} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3">
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center gap-3"
                  style={{ color: 'var(--text-secondary)' }}>
                  <div className="text-3xl">🚀</div>
                  <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Ask AstroAI anything!</p>
                  <p className="text-xs">Space facts, ISS info, missions, astronomy...</p>
                  <div className="flex flex-col gap-2 mt-2 w-full">
                    {["What is the ISS?", "How fast does the ISS orbit?", "Who is in space right now?"].map((q) => (
                      <button key={q} onClick={() => sendMessage(q)}
                        className="text-xs px-3 py-2 rounded-xl text-left transition-all hover:opacity-80"
                        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--accent)' }}>
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)}
              {loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>🤖</div>
                  <div className="px-3 py-2 rounded-2xl flex items-center gap-2 chat-bubble-ai">
                    <Loader2 size={14} className="animate-spin" style={{ color: '#6366f1' }} />
                    <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Thinking...</span>
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit}
              className="flex items-end gap-2 px-3 py-3"
              style={{ borderTop: '1px solid var(--border-color)' }}>
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about space..."
                rows={1}
                disabled={loading}
                className="flex-1 resize-none text-sm rounded-xl px-3 py-2 outline-none"
                style={{
                  background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)', maxHeight: '100px',
                }}
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                disabled={!input.trim() || loading}
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: input.trim() && !loading ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : 'var(--bg-card)',
                  border: '1px solid var(--border-color)', opacity: !input.trim() || loading ? 0.5 : 1,
                }}
              >
                <Send size={15} color="white" />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
