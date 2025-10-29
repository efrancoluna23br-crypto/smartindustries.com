'use client';

// FIX: Added 'React' default import to make React namespace available for types like React.FormEvent.
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, X, LoaderCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { cn } from '@/lib/utils';
import { logger } from '@/lib/logger';

type Message = {
    id: string;
    text: string;
    sender: 'user' | 'bot';
};

export function AIChatbot({ dict }: { dict: any }) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);
    
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([
                { id: crypto.randomUUID(), text: dict.chatbot_greeting, sender: 'bot' }
            ]);
        }
    }, [isOpen, messages.length, dict.chatbot_greeting]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { id: crypto.randomUUID(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: input }),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            const botMessage: Message = { id: crypto.randomUUID(), text: data.reply, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);

        } catch (error) {
            logger.error('Chatbot API error:', error);
            const errorMessage: Message = { id: crypto.randomUUID(), text: dict.chatbot_error, sender: 'bot' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="fixed bottom-6 right-6 z-50">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <Button
                        onClick={() => setIsOpen(!isOpen)}
                        className="rounded-full w-16 h-16 bg-neon text-neon-foreground shadow-lg hover:bg-neon/90"
                        aria-label="Open Chatbot"
                    >
                        {isOpen ? <X size={32} /> : <Bot size={32} />}
                    </Button>
                </motion.div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="fixed bottom-24 right-6 z-50 w-full max-w-sm bg-card border rounded-lg shadow-xl overflow-hidden"
                    >
                        <div className="p-4 bg-secondary border-b">
                            <h3 className="font-bold text-center">{dict.chatbot_title}</h3>
                        </div>
                        <div className="h-96 overflow-y-auto p-4 flex flex-col gap-4">
                            {messages.map((msg) => (
                                <div key={msg.id} className={cn('flex items-end gap-2', msg.sender === 'user' ? 'justify-end' : 'justify-start')}>
                                    {msg.sender === 'bot' && <Bot className="w-6 h-6 text-neon flex-shrink-0" />}
                                    <div className={cn('max-w-[80%] rounded-lg px-3 py-2 text-sm', msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary')}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                             {isLoading && (
                                <div className="flex items-end gap-2 justify-start">
                                    <Bot className="w-6 h-6 text-neon flex-shrink-0" />
                                    <div className="max-w-[80%] rounded-lg px-3 py-2 text-sm bg-secondary flex items-center gap-2">
                                        <LoaderCircle className="w-4 h-4 animate-spin" />
                                        <span>{dict.chatbot_typing}</span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                        <div className="p-4 border-t">
                            <form onSubmit={handleSend} className="flex items-center gap-2">
                                <Input
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder={dict.chatbot_placeholder}
                                    autoComplete="off"
                                    disabled={isLoading}
                                />
                                <Button type="submit" size="icon" disabled={isLoading}>
                                    <Send className="w-4 h-4" />
                                </Button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
