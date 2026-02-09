"use client";

import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: string; text: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // ให้แชทเลื่อนลงล่างสุดอัตโนมัติ
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const newChat = [...chatHistory, { role: "user", text: message }];
    setChatHistory(newChat);
    setIsLoading(true);
    const currentMessage = message;
    setMessage("");

    try {
      const response = await fetch("https://phenphitcha048.app.n8n.cloud/webhook/v2/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: currentMessage,
          user_id: "student_01",
        }),
      });

      const result = await response.json();

      if (result.ok) {
        setChatHistory([...newChat, { role: "bot", text: result.data.reply }]);
      }
    } catch (error) {
      console.error("Error:", error);
      setChatHistory([...newChat, { role: "bot", text: "แงง ระบบขัดข้องนิดหน่อย ลองใหม่นะค๊าา 🎀" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#FDF2F8] p-4 font-sans text-gray-700">
      {/* กล่องแชทหลัก - ปรับให้โค้งมนและมีเงาสีชมพูอ่อน */}
      <div className="w-full max-w-2xl bg-white rounded-[32px] shadow-[0_20px_50px_rgba(244,114,182,0.15)] flex flex-col h-[85vh] border border-pink-100 overflow-hidden">
        
        {/* ส่วนหัว - ใช้สี Gradient ชมพู-ม่วงพาสเทล */}
        <div className="p-5 bg-gradient-to-r from-pink-300 to-indigo-200 text-white flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-sm">✨</div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Nong AI Assistant</h1>
            <p className="text-[10px] opacity-80 uppercase tracking-widest">Always here for you</p>
          </div>
        </div>

        {/* ส่วนแสดงแชท - พื้นหลังลายจุดจางๆ */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FAFAFA]">
          {chatHistory.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-pink-200 opacity-60">
              <span className="text-6xl mb-2">☁️</span>
              <p>เริ่มคุยกับน้องได้เลยน้าา</p>
            </div>
          )}

          {chatHistory.map((chat, index) => (
            <div key={index} className={`flex ${chat.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] px-5 py-3 shadow-sm rounded-[24px] ${
                chat.role === "user" 
                ? "bg-pink-400 text-white rounded-tr-none" 
                : "bg-white border border-pink-50 text-gray-600 rounded-tl-none"
              }`}>
                {chat.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="text-pink-300 text-xs animate-pulse flex items-center gap-2">
              <span className="w-2 h-2 bg-pink-300 rounded-full animate-bounce"></span>
              น้องกำลังพิมพ์...
            </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* ส่วนพิมพ์ข้อความ - ปรับปุ่มให้ดูนุ่มนวลขึ้น */}
        <div className="p-5 bg-white border-t border-pink-50 flex gap-3 items-center">
          <input
            type="text"
            className="flex-1 border-2 border-pink-50 rounded-full px-6 py-3 outline-none focus:border-pink-200 transition-all text-sm placeholder:text-gray-300"
            placeholder="ถามอะไรน้องดีน้าา..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="bg-pink-400 text-white w-12 h-12 rounded-full hover:bg-pink-500 transition-all shadow-lg shadow-pink-200 flex items-center justify-center text-xl disabled:bg-gray-200"
            disabled={isLoading}
          >
            🦄
          </button>
        </div>
      </div>
      <p className="mt-4 text-[10px] text-pink-300 uppercase tracking-widest">Created with love 💖</p>
    </div>
  );
}