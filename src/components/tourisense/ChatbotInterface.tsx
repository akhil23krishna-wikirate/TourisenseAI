'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Send, 
  Bot, 
  User, 
  X,
  Clock, 
  Users,
  Sparkles,
  Loader2,
  Bus,
  Navigation,
  Lightbulb
} from 'lucide-react';
import type { PointOfInterest } from '@/types/tourisense';
import { bambergPOIs, busRoutes, currentContext } from '@/lib/data/bambergData';
import { crowdLevelColors, categoryIcons } from '@/types/tourisense';

interface ChatbotInterfaceProps {
  onPOISelect: (poi: PointOfInterest) => void;
  onClose?: () => void;
}

const quickActions = [
  { icon: Users, label: 'Least crowded now', query: 'Show me the least crowded attractions right now' },
  { icon: Clock, label: 'Best time to visit', query: "What's the best time to visit Bamberg Cathedral today?" },
  { icon: Bus, label: 'Bus routes', query: 'What bus routes are available near the Old Town Hall?' },
  { icon: Navigation, label: 'Plan route', query: 'Plan a 3-hour tour of Bamberg starting from the Cathedral' },
];

export function ChatbotInterface({ onPOISelect, onClose }: ChatbotInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hello! I'm the **TouriSense.AI** assistant. I can help you explore Bamberg with:

• **Real-time crowd information** at attractions
• **Predictions** for the best visiting times  
• **Activity recommendations** (cycling, hiking, sightseeing)
• **Bus routes** and transportation
• **Personalized itineraries** based on your preferences

What would you like to discover?`,
      timestamp: new Date(),
      suggestions: ['Show least crowded POIs', 'Cycling routes', 'What events are happening?'],
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
useEffect(() => {
  scrollRef.current?.scrollTo({
    top: scrollRef.current.scrollHeight,
    behavior: "smooth",
  });
}, [messages]);

  const generateResponse = async (query: string): Promise<ChatMessage> => {

  const res = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: query,
    }),
  });

  const data = await res.json();

  return {
    id: `msg-${Date.now()}`,
    role: "assistant",
    content: data.reply,
    timestamp: new Date(),
  };
};

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await generateResponse(input.trim());
      setMessages(prev => [...prev, response]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: 'I apologize, but I encountered an error. Please try again.',
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (query: string) => {
    setInput(query);
    inputRef.current?.focus();
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
    handleSend();
  };

  return (
    <Card className="h-full flex flex-col border-0 shadow-none">
      <CardHeader className="pb-3 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-base">TouriSense Assistant</CardTitle>
              <p className="text-xs text-muted-foreground">AI for Bamberg tourism</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              Online
            </Badge>
            {onClose && (
              <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
        {/* Messages */}
<div
  ref={scrollRef}
  className="flex-1 overflow-y-auto p-4"
>
            <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === 'user' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-gradient-to-br from-blue-500 to-purple-500 text-white'
                  }`}>
                    {message.role === 'user' ? (
                      <User className="h-4 w-4" />
                    ) : (
                      <Bot className="h-4 w-4" />
                    )}
                  </div>
                  
                  <div className={`flex-1 max-w-[80%] ${message.role === 'user' ? 'text-right' : ''}`}>
                    <div className={`inline-block p-3 rounded-2xl text-sm ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-sm'
                        : 'bg-muted rounded-bl-sm'
                    }`}>
                      <div className="prose prose-sm dark:prose-invert max-w-none">
                        {message.content.split('\n').map((line, i) => (
                          <p key={i} className="mb-1 last:mb-0">
                            {line.split('**').map((part, j) => 
                              j % 2 === 1 ? <strong key={j}>{part}</strong> : part
                            )}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Related POIs */}
                    {message.relatedPOIs && message.relatedPOIs.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {message.relatedPOIs.slice(0, 3).map(poiId => {
                          const poi = bambergPOIs.find(p => p.id === poiId);
                          if (!poi) return null;
                          return (
                            <button
                              key={poiId}
                              onClick={() => onPOISelect(poi)}
                              className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-background border text-xs hover:bg-muted transition-colors"
                            >
                              <span>{categoryIcons[poi.category as keyof typeof categoryIcons]}</span>
                              <span className="max-w-[100px] truncate">{poi.name}</span>
                              <Badge 
                                variant="outline" 
                                className={`${crowdLevelColors[poi.currentCrowd.level].bg} ${crowdLevelColors[poi.currentCrowd.level].text} text-[10px]`}
                              >
                                {poi.currentCrowd.percentage}%
                              </Badge>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Suggestions */}
                    {message.suggestions && message.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {message.suggestions.slice(0, 3).map((suggestion, i) => (
                          <button
                            key={i}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-background border text-xs hover:bg-muted transition-colors"
                          >
                            <Lightbulb className="h-3 w-3" />
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}

                    <p className="text-[10px] text-muted-foreground mt-1">
                      {message.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <div className="bg-muted rounded-2xl rounded-bl-sm p-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Thinking...
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-3 border-t bg-muted/30">
          <p className="text-xs text-muted-foreground mb-2">Quick Actions</p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Button
                  key={action.label}
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs gap-1"
                  onClick={() => handleQuickAction(action.query)}
                >
                  <Icon className="h-3 w-3" />
                  {action.label}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Input */}
        <div className="p-3 border-t">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-2"
          >
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about places, activities, or crowds..."
              className="flex-1"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  relatedPOIs?: string[];
  suggestions?: string[];
}
