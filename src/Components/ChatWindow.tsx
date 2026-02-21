import React, { useState, useEffect, useRef } from 'react';
import '../Styles/ChatWindow.css';

type MessageStatus = 'sent' | 'delivered' | 'failed' | 'streaming';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: number;
  status?: MessageStatus;
}

const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Load chat history
  useEffect(() => {
    const stored = localStorage.getItem('chat_history');
    if (stored) {
      setMessages(JSON.parse(stored));
    }
  }, []);

 
  useEffect(() => {
    localStorage.setItem('chat_history', JSON.stringify(messages));
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const delay = (ms: number) =>
    new Promise(resolve => setTimeout(resolve, ms));

  const updateMessageStatus = (id: string, status: MessageStatus) => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === id ? { ...msg, status } : msg
      )
    );
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessage: Message = {
      id: crypto.randomUUID(),
      text: input,
      sender: 'user',
      timestamp: Date.now(),
      status: 'sent'
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');

    processMessage(newMessage);
  };

  const processMessage = async (message: Message) => {
    try {
      await delay(800);
     const failed = Math.random() < 0.2;
    // const failed = true;  // for negative scenario

      if (failed) throw new Error('Failed');

      updateMessageStatus(message.id, 'delivered');

      await simulateBotResponse(message.text);
    } catch {
      updateMessageStatus(message.id, 'failed');
    }
  };

  const simulateBotResponse = async (userText: string) => {
    setIsTyping(true);

    await delay(1000);

    const botId = crypto.randomUUID();

    const botMessage: Message = {
      id: botId,
      text: '',
      sender: 'bot',
      timestamp: Date.now(),
      status: 'streaming'
    };

    setMessages(prev => [...prev, botMessage]);

    const fullResponse =
      "This is a simulated streaming response from the backend system.";

    const chunks = generateChunks(fullResponse);

    for (let chunk of chunks) {
      await delay(500);

      setMessages(prev =>
        prev.map(msg =>
          msg.id === botId
            ? { ...msg, text: msg.text + chunk }
            : msg
        )
      );
    }

    updateMessageStatus(botId, 'delivered');
    setIsTyping(false);
  };

  const generateChunks = (text: string) => {
    const words = text.split(' ');
    const chunkSize = Math.ceil(words.length / 4);
    const chunks: string[] = [];

    for (let i = 0; i < words.length; i += chunkSize) {
      chunks.push(words.slice(i, i + chunkSize).join(' ') + ' ');
    }

    return chunks;
  };

  const retryMessage = (msg: Message) => {
    updateMessageStatus(msg.id, 'sent');
    processMessage(msg);
  };

  const formatTime = (time: number) =>
    new Date(time).toLocaleTimeString();

  return (
    <div className="chat-wrapper">
      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`bubble ${msg.sender}`}>
            <p>{msg.text}</p>

            <div className="meta">
              <span>{formatTime(msg.timestamp)}</span>

              {msg.sender === 'user' && (
                <>
                  {msg.status === 'sent' && <span>✓</span>}
                  {msg.status === 'delivered' && <span>✓✓</span>}
                  {msg.status === 'failed' && (
                    <>
                      <span style={{ color: 'red' }}>Failed</span>
                      <button
                        className="retry-btn"
                        onClick={() => retryMessage(msg)}
                      >
                        Retry
                      </button>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="bubble bot">
            <em>Typing...</em>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default ChatWindow;