import React from "react";
import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function ChatMessage({ message, index }) {
  const isBot = message.role === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={flex gap-4 ${isBot ? "justify-start" : "justify-end"} mb-6}
    >
      {isBot && (
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-lg">
          <Bot className="w-6 h-6 text-white" />
        </div>
      )}
      
      <div className={max-w-[70%] ${isBot ? "" : "order-first"}}>
        <div
          className={`rounded-2xl px-6 py-4 ${
            isBot
              ? "bg-white/10 backdrop-blur-sm border border-white/20 text-white"
              : "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30"
          }`}
        >
          {isBot ? (
            <div className="prose prose-invert prose-sm max-w-none">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          ) : (
            <p className="text-white whitespace-pre-wrap leading-relaxed">{message.content}</p>
          )}
        </div>
        <p className="text-xs text-white/40 mt-2 px-2">
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>

      {!isBot && (
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0 shadow-lg">
          <User className="w-6 h-6 text-white" />
        </div>
      )}
    </motion.div>
  );
}
