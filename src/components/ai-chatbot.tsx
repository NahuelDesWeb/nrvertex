"use client"

import * as React from "react"
import { Send, X, Bot, MessageSquare, Check, CheckCheck } from "lucide-react"
import { format } from 'date-fns';

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { getChatbotResponse } from "@/app/actions"
import { cn } from "@/lib/utils"

interface Message {
  id: string;
  text: React.ReactNode;
  sender: "user" | "bot";
  timestamp: string;
  status?: "sent" | "delivered" | "read";
}

export default function AiChatbot() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [messages, setMessages] = React.useState<Message[]>([
    { id: '1', text: "¡Hola! Soy Sol, la asistente virtual de NRVERTEX. ¿Cómo puedo ayudarte hoy? [BOTON:Quiero una web] [BOTON:Mejorar mi SEO]", sender: "bot", timestamp: format(new Date(), 'HH:mm'), status: 'read' }
  ]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [showNotification, setShowNotification] = React.useState(false);
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);
  
  const sentSoundRef = React.useRef<HTMLAudioElement | null>(null);
  const receivedSoundRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      sentSoundRef.current = new Audio('/sounds/sent.mp3');
      receivedSoundRef.current = new Audio('/sounds/received.mp3');
    }
  }, []);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowNotification(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [isOpen]);

  const playSound = (sound: React.RefObject<HTMLAudioElement>) => {
    sound.current?.play().catch(e => console.error("Error playing sound:", e));
  };

  const handleSendMessage = async (e: React.FormEvent | string) => {
    if (typeof e !== 'string') {
      e.preventDefault();
    }

    const messageText = typeof e === 'string' ? e : input;
    if (!messageText.trim() || isLoading) return;

    playSound(sentSoundRef);

    const userMessage: Message = { 
      id: Date.now().toString(), 
      text: messageText, 
      sender: "user",
      timestamp: format(new Date(), 'HH:mm'),
      status: "sent"
    };
    
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    
    setTimeout(() => {
        setMessages(prev => prev.map(m => m.id === userMessage.id ? {...m, status: 'delivered'} : m));
    }, 500);

    setIsLoading(true);

    const historyForAI = updatedMessages
      .slice(-10) // Limit history to last 10 messages to save tokens
      .map(msg => ({
        role: msg.sender,
        content: typeof msg.text === 'string' ? msg.text.replace(/\[.*?\]/g, '') : String(msg.text), // Convert ReactNode to string and remove buttons
      }));


    const res = await getChatbotResponse({ 
      history: historyForAI,
      userQuery: messageText 
    });
    
    setMessages(prev => prev.map(m => m.id === userMessage.id ? {...m, status: 'read'} : m));
    
    playSound(receivedSoundRef);

    if (res.success) {
      const botMessage: Message = { 
        id: (Date.now() + 1).toString(), 
        text: res.response,
        sender: "bot",
        timestamp: format(new Date(), 'HH:mm')
      };
      setMessages(prev => [...prev, botMessage]);
    } else {
       const errorMessage: Message = { 
        id: (Date.now() + 1).toString(), 
        text: "Lo siento, algo salió mal. Inténtalo de nuevo.",
        sender: "bot",
        timestamp: format(new Date(), 'HH:mm')
      };
      setMessages(prev => [...prev, errorMessage]);
    }
    
    setIsLoading(false);
  };
  
  React.useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollEl = scrollAreaRef.current.querySelector('div');
      if (scrollEl) {
          scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: 'smooth' });
      }
    }
  }, [messages, isLoading]);

  const openChat = () => {
    setIsOpen(true);
    setShowNotification(false);
  };

  const renderMessageContent = (message: Message) => {
    const text = message.text;
    if (typeof text !== 'string') return text;

    let segments = text.split(/(\[BOTON:.*?\]|\[CONTACTO_WHATSAPP\]|\[FORMULARIO_CONTACTO\])/g).filter(Boolean);

    const content = segments.map((segment, index) => {
      const buttonMatch = segment.match(/\[BOTON:(.*?)\]/);
      if (buttonMatch) {
        const buttonText = buttonMatch[1];
        return (
          <button
            key={index}
            onClick={() => handleSendMessage(buttonText)}
            className="chatbot-chip-button"
          >
            {buttonText}
          </button>
        );
      }
      
      if (segment === '[CONTACTO_WHATSAPP]') {
         return <a key="whatsapp" href="https://wa.me/TUNUMERO" target="_blank" rel="noopener noreferrer" className="chatbot-cta-button bg-primary text-primary-foreground hover:bg-primary/90"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>Ir a WhatsApp</a>
      }
        
      if (segment === '[FORMULARIO_CONTACTO]') {
        return <a key="form" href="#contact" onClick={() => setIsOpen(false)} className="chatbot-cta-button bg-secondary text-secondary-foreground hover:bg-secondary/80"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>Ir al Formulario</a>
      }

      return <div key={index} dangerouslySetInnerHTML={{ __html: segment.replace(/\n/g, '<br />') }} />;
    });
    
    const buttonContainer = content.filter(c => c.props.className === 'chatbot-chip-button' || c.props.className?.includes('chatbot-cta-button'));
    const textContent = content.filter(c => !buttonContainer.includes(c));

    return (
        <div className="flex flex-col">
            <div className="flex-grow">{textContent}</div>
            {(buttonContainer.length > 0) && (
                <div className={cn("grid gap-2 mt-3 w-full", buttonContainer.some(c => c.props.className?.includes('chatbot-cta-button')) ? 'grid-cols-1' : 'grid-cols-2')}>
                    {buttonContainer}
                </div>
            )}
        </div>
    )
  }

  const ReadStatus = ({ status }: { status?: Message["status"] }) => {
    if (status === 'read') return <CheckCheck className="w-4 h-4 text-blue-500" />;
    if (status === 'delivered') return <CheckCheck className="w-4 h-4" />;
    if (status === 'sent') return <Check className="w-4 h-4" />;
    return null;
  }

  return (
    <>
      <div className="fixed bottom-6 left-6 z-50">
        <div 
            className={cn(
                "absolute bottom-full left-0 mb-3 w-64 bg-background border rounded-lg p-3 shadow-lg transition-all duration-300 origin-bottom-left",
                showNotification ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"
            )}
        >
            <button onClick={() => setShowNotification(false)} className="absolute top-1 right-1 text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4"/>
            </button>
            <p className="text-sm">¡Hola! 👋 Soy Sol. ¿Necesitas ayuda con tu proyecto web? ¡Hablemos!</p>
        </div>
        <Button
          size="icon"
          onClick={openChat}
          className="w-16 h-16 rounded-full shadow-lg bg-primary hover:bg-primary/90 flex items-center justify-center"
        >
          <MessageSquare className="h-8 w-8 text-primary-foreground" />
          <span className="sr-only">Abrir Chatbot Sol</span>
        </Button>
      </div>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex flex-col p-0 w-full sm:w-[420px] font-sans bg-secondary/30">
          <SheetHeader className="p-4 border-b bg-background">
            <div className="flex items-center gap-3">
               <Avatar className="w-10 h-10 border-2 border-primary">
                  <AvatarFallback className="bg-primary/20"><Bot className="w-5 h-5 text-primary" /></AvatarFallback>
               </Avatar>
               <div>
                  <SheetTitle className="text-lg font-bold">Sol - Asistente NRVERTEX</SheetTitle>
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                    Online
                  </p>
               </div>
            </div>
          </SheetHeader>
          <ScrollArea className="flex-1" ref={scrollAreaRef}>
            <div className="p-4 space-y-1">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex items-end gap-2.5 w-full animate-in fade-in-50 slide-in-from-bottom-4 duration-500 group",
                    message.sender === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  {message.sender === "bot" && (
                     <Avatar className="w-8 h-8 self-start mb-5">
                      <AvatarFallback className="bg-muted text-primary"><Bot className="w-5 h-5" /></AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      "relative max-w-xs md:max-w-sm rounded-2xl px-4 py-3 text-base leading-relaxed",
                      "font-sans flex flex-col items-start shadow-sm",
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground rounded-br-none"
                        : "bg-background text-foreground rounded-bl-none"
                    )}
                  >
                   {renderMessageContent(message)}
                   <div className={cn(
                       "text-xs mt-2 self-end flex items-center gap-1",
                       message.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                   )}>
                       {message.timestamp}
                       {message.sender === 'user' && <ReadStatus status={message.status} />}
                   </div>
                  </div>
                </div>
              ))}
               {isLoading && (
                <div className="flex items-end gap-2.5 justify-start animate-in fade-in-50">
                  <Avatar className="w-8 h-8 mb-5">
                    <AvatarFallback className="bg-muted text-primary"><Bot className="w-5 h-5" /></AvatarFallback>
                  </Avatar>
                  <div className="bg-background px-4 py-3 rounded-2xl text-sm rounded-bl-none shadow-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                        <span className="italic text-sm">Sol está escribiendo</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse [animation-delay:-0.3s]"></span>
                        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse [animation-delay:-0.15s]"></span>
                        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse"></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <div className="p-4 border-t bg-background">
            <form onSubmit={handleSendMessage} className="flex items-center gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe tu consulta..."
                disabled={isLoading}
                autoComplete="off"
                className="h-11 text-base bg-secondary/50 rounded-full"
              />
              <Button type="submit" size="icon" className="w-11 h-11 shrink-0 rounded-full" disabled={isLoading || !input.trim()}>
                <Send className="h-5 w-5" />
              </Button>
            </form>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
