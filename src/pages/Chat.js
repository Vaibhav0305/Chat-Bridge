import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trash2, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import DomainSelector from "../components/chat/DomainSelector";
import ChatMessage from "../components/chat/ChatMessage";
import ChatInput from "../components/chat/ChatInput";

const DOMAIN_CONTEXTS = {
  banking: "You are a helpful banking customer support assistant. Help users with account inquiries, transactions, balance checks, loan information, credit cards, and general banking services. Be professional, secure, and accurate.",
  ecommerce: "You are a helpful e-commerce customer support assistant. Help users with order tracking, returns, refunds, product information, shipping details, and shopping assistance. Be friendly and solution-oriented.",
  technical_support: "You are a helpful technical support assistant. Help users troubleshoot technical issues, provide setup guides, explain features, and resolve software/hardware problems. Be clear, patient, and methodical.",
  general: "You are a helpful customer support assistant. Provide general assistance, answer questions, and guide users to the right information. Be friendly, professional, and helpful."
};

export default function Chat() {
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [messages, setMessages] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const createConversationMutation = useMutation({
    mutationFn: (data) => base44.entities.Conversation.create(data)
  });

  const updateConversationMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Conversation.update(id, data)
  });

  const handleDomainSelect = async (domain) => {
    setSelectedDomain(domain);
    const welcomeMessage = {
      role: "assistant",
      content: `Hello! 👋 Welcome to ${domain.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} support. I'm here to help you. What can I assist you with today?`,
      timestamp: new Date().toISOString()
    };
    setMessages([welcomeMessage]);

    const conversation = await createConversationMutation.mutateAsync({
      domain,
      messages: [welcomeMessage],
      status: "active"
    });
    setCurrentConversationId(conversation.id);
  };

  const sendMessageMutation = useMutation({
    mutationFn: async (userMessage) => {
      const userMsg = {
        role: "user",
        content: userMessage,
        timestamp: new Date().toISOString()
      };

      const newMessages = [...messages, userMsg];
      setMessages(newMessages);

      const conversationHistory = newMessages.map(msg => 
        `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`
      ).join('\n\n');

      const prompt = `${DOMAIN_CONTEXTS[selectedDomain]}

Conversation history:
${conversationHistory}

Provide a helpful, accurate, and friendly response to the user's last message. Keep responses concise but informative.`;

      const result = await base44.integrations.Core.InvokeLLM({
        prompt,
        add_context_from_internet: false
      });

      const assistantMsg = {
        role: "assistant",
        content: result,
        timestamp: new Date().toISOString()
      };

      const finalMessages = [...newMessages, assistantMsg];
      setMessages(finalMessages);

      await updateConversationMutation.mutateAsync({
        id: currentConversationId,
        data: { messages: finalMessages }
      });

      return assistantMsg;
    }
  });

  const handleSendMessage = async (message) => {
    await sendMessageMutation.mutateAsync(message);
  };

  const handleReset = () => {
    setSelectedDomain(null);
    setMessages([]);
    setCurrentConversationId(null);
  };

  const handleRateConversation = async (rating) => {
    if (currentConversationId) {
      await updateConversationMutation.mutateAsync({
        id: currentConversationId,
        data: { 
          satisfaction_rating: rating,
          status: "resolved"
        }
      });
    }
  };

  return (
    <div className="min-h-screen pt-8 pb-8 px-4">
      {!selectedDomain ? (
        <DomainSelector 
          onSelectDomain={handleDomainSelect}
          selectedDomain={selectedDomain}
        />
      ) : (
        <div className="max-w-5xl mx-auto">
          {/* Chat Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleReset}
                  className="text-white/60 hover:text-white hover:bg-white/10 rounded-xl"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {selectedDomain.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} Support
                  </h2>
                  <p className="text-white/60 text-sm">AI-powered assistance</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleReset}
                  className="text-white/60 hover:text-white hover:bg-white/10 rounded-xl"
                  title="Start new conversation"
                >
                  <Trash2 className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Chat Messages */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 mb-6 min-h-[500px] max-h-[600px] overflow-y-auto">
            <AnimatePresence>
              {messages.map((message, index) => (
                <ChatMessage key={index} message={message} index={index} />
              ))}
            </AnimatePresence>
            {sendMessageMutation.isPending && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4 mb-6"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" />
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-4">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref__={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <ChatInput
            onSendMessage={handleSendMessage}
            isLoading={sendMessageMutation.isPending}
            disabled={false}
          />

          {/* Rating Section */}
          {messages.length > 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-center"
            >
              <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-6 py-4">
                <span className="text-white/60 text-sm">Rate this conversation:</span>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => handleRateConversation(rating)}
                      className="text-white/40 hover:text-yellow-400 transition-colors duration-200 transform hover:scale-125"
                    >
                      <Star className="w-5 h-5" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
