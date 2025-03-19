"use client";
import { useState } from "react";
import styles from "../../styles/support.module.css"

export default function Support() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return; // Игнорируем пустые сообщения

    const userMessage = { role: "user", content: message };
    setChatHistory([...chatHistory, userMessage]);

    setMessage("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      const botMessage = { role: "assistant", content: data.reply };

      setChatHistory([...chatHistory, userMessage, botMessage]);
    } catch (error) {
      console.error("Ошибка отправки сообщения:", error);
    }
  };

  return (
    <div className={styles.chatContainer}>
      <h1>AI Support Chat</h1>
      <div className={styles.chatBox}>
        {chatHistory.map((msg, index) => (
          <div key={index} className={msg.role === "user" ? styles.userMsg : styles.botMsg}>
            {msg.content}
          </div>
        ))}
      </div>
      <div className={styles.inputContainer}>
        <input
          type="text"
          placeholder="Напишите сообщение..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Отправить</button>
      </div>
    </div>
  );
}
