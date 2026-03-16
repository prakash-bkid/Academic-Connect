import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { MainLayout } from "@/components/layout/main-layout";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Mic, MicOff, Video, VideoOff, MonitorUp, PenTool, 
  Archive, Square, PhoneOff, MessageSquare, HelpCircle, 
  Paperclip, Send, Smile, Download, Upload, Users, Maximize, Clock,
  CheckCircle2
} from "lucide-react";
import { MOCK_CHAT, MOCK_QUESTIONS, MOCK_ATTACHMENTS, ChatMessage, Question } from "@/lib/mock-data";
import { motion, AnimatePresence } from "framer-motion";

export default function MeetingRoom() {
  const { user } = useAuth();
  const [location, setLocation] = useLocation();
  
  // Parse role from URL or default to auth user role
  const searchParams = new URLSearchParams(window.location.search);
  const urlRole = searchParams.get('role');
  const isPresenter = urlRole === 'presenter' || user?.role === 'staff' || user?.role === 'admin' || user?.role === 'super_admin';
  
  const [activeTab, setActiveTab] = useState<'chat' | 'qa' | 'attachments'>('chat');
  const [micOn, setMicOn] = useState(false);
  const [camOn, setCamOn] = useState(true);
  const [isSharing, setIsSharing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [annotating, setAnnotating] = useState(false);
  
  const [chatMsg, setChatMsg] = useState("");
  const [chats, setChats] = useState<ChatMessage[]>(MOCK_CHAT);
  
  const [questions, setQuestions] = useState<Question[]>(MOCK_QUESTIONS);
  const [newQuestion, setNewQuestion] = useState("");

  const [timeLeft, setTimeLeft] = useState(45 * 60); // 45 mins in seconds
  const [endDialogOpen, setEndDialogOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSendChat = () => {
    if (!chatMsg.trim()) return;
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: user?.name || 'You',
      text: chatMsg,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      isHost: isPresenter
    };
    setChats([...chats, newMsg]);
    setChatMsg("");
  };

  const handleSubmitQuestion = () => {
    if (!newQuestion.trim()) return;
    const q: Question = {
      id: Date.now().toString(),
      asker: user?.name || 'Student',
      text: newQuestion,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      isAnswered: false
    };
    setQuestions([...questions, q]);
    setNewQuestion("");
  };

  const markAnswered = (id: string) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, isAnswered: true } : q));
  };

  // Reactions Animation State
  const [reactions, setReactions] = useState<{id: number, emoji: string}[]>([]);
  const triggerReaction = (emoji: string) => {
    const id = Date.now();
    setReactions(prev => [...prev, { id, emoji }]);
    setTimeout(() => {
      setReactions(prev => prev.filter(r => r.id !== id));
    }, 2000);
  };

  const handleEndMeeting = () => {
    if (isPresenter) {
      setEndDialogOpen(true);
    } else {
      // Audience simply leaves
      setLocation('/recordings');
    }
  };

  const confirmEndMeeting = () => {
    setEndDialogOpen(false);
    const dest = user?.role === 'staff' ? '/quick-access' : '/dashboard';
    setLocation(dest);
  };

  return (
    <MainLayout hideSidebar>
      <div className="meeting-dark-theme h-screen w-full flex flex-col bg-background text-foreground overflow-hidden font-sans">
        
        {/* Header */}
        <header className="h-14 border-b border-border flex items-center justify-between px-4 shrink-0 bg-card z-20 shadow-md">
          <div className="flex items-center gap-4">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-semibold leading-tight text-sm">Advanced Mathematics - Calculus</h1>
              <p className="text-xs text-muted-foreground">Host: Dr. Sarah Johnson</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {timeLeft < 300 && (
              <Badge variant="destructive" className="animate-pulse">Time's Up Soon!</Badge>
            )}
            <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded-full border border-border">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="font-mono text-sm font-medium">{formatTime(timeLeft)}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-secondary/50 px-3 py-1.5 rounded-full border border-border">
              <Users className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">45</span>
            </div>
            {isRecording && (
              <div className="flex items-center gap-2 bg-destructive/10 text-destructive px-3 py-1.5 rounded-full border border-destructive/20">
                <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-wider">REC</span>
              </div>
            )}
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden relative">
          
          {/* Floating Reactions */}
          <div className="absolute bottom-24 left-10 pointer-events-none z-50 flex gap-2 h-40 items-end">
            <AnimatePresence>
              {reactions.map(r => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 0, scale: 0.5 }}
                  animate={{ opacity: 1, y: -100, scale: 1.5 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="text-4xl"
                >
                  {r.emoji}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Video / Screen Area */}
          <div className="flex-1 p-4 flex flex-col relative group">
            <div className="w-full h-full bg-black rounded-2xl border border-border/50 overflow-hidden relative shadow-2xl flex items-center justify-center">
              
              {/* Mock Presenter Feed or Screen Share */}
              {isSharing ? (
                <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center">
                  <MonitorUp className="w-24 h-24 text-slate-700 mb-4" />
                  <p className="text-slate-400 font-medium text-xl">Presenter is sharing screen</p>
                </div>
              ) : (
                <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
                  {camOn ? (
                    <div className="w-32 h-32 rounded-full bg-slate-700 flex items-center justify-center border-4 border-slate-600">
                      <span className="text-4xl text-slate-400 font-bold">SJ</span>
                    </div>
                  ) : (
                    <VideoOff className="w-16 h-16 text-slate-600" />
                  )}
                </div>
              )}

              {/* Annotation overlay mockup */}
              {annotating && (
                <div className="absolute inset-0 pointer-events-none border-4 border-yellow-500/50 rounded-2xl z-10" />
              )}

              {/* Presenter specific controls overlay */}
              {isPresenter && (
                <div className="absolute top-4 left-4 z-20">
                  <Button variant="secondary" size="sm" className="bg-black/50 hover:bg-black/70 border-white/10 text-white backdrop-blur-md">
                    Slides as Virtual Background
                  </Button>
                </div>
              )}
              
              <div className="absolute bottom-4 left-4 z-20">
                <Badge variant="secondary" className="bg-black/60 text-white border-none backdrop-blur-md">
                  Dr. Sarah Johnson (Host)
                </Badge>
              </div>

              {!isPresenter && (
                <Button variant="secondary" size="icon" className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/70 text-white backdrop-blur-md rounded-full">
                  <Maximize className="w-4 h-4" />
                </Button>
              )}
            </div>

            {/* Bottom Control Bar */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur-xl border shadow-2xl rounded-full px-6 py-3 flex items-center gap-4 z-30 transform transition-transform group-hover:translate-y-0 translate-y-2">
              
              <div className="flex gap-2 border-r border-border/50 pr-4">
                <Button 
                  variant={micOn ? "secondary" : "destructive"} 
                  size="icon" 
                  className="rounded-full w-12 h-12 hover-elevate"
                  onClick={() => setMicOn(!micOn)}
                >
                  {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </Button>
                <Button 
                  variant={camOn ? "secondary" : "destructive"} 
                  size="icon" 
                  className="rounded-full w-12 h-12 hover-elevate"
                  onClick={() => setCamOn(!camOn)}
                >
                  {camOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </Button>
              </div>

              {isPresenter && (
                <div className="flex gap-2 border-r border-border/50 pr-4">
                  <Button 
                    variant={isSharing ? "default" : "secondary"} 
                    className="rounded-full px-4 h-12 font-medium hover-elevate"
                    onClick={() => setIsSharing(!isSharing)}
                  >
                    <MonitorUp className="w-5 h-5 mr-2" />
                    Share
                  </Button>
                  <Button 
                    variant={annotating ? "default" : "secondary"} 
                    size="icon" 
                    className="rounded-full w-12 h-12 hover-elevate"
                    onClick={() => setAnnotating(!annotating)}
                  >
                    <PenTool className="w-5 h-5" />
                  </Button>
                  <Button 
                    variant={isRecording ? "destructive" : "secondary"} 
                    className="rounded-full px-4 h-12 hover-elevate"
                    onClick={() => setIsRecording(!isRecording)}
                  >
                    {isRecording ? <Square className="w-5 h-5 mr-2 fill-current" /> : <Archive className="w-5 h-5 mr-2 text-red-500" />}
                    {isRecording ? "Stop" : "Archive"}
                  </Button>
                </div>
              )}

              {!isPresenter && (
                <div className="flex gap-2 border-r border-border/50 pr-4">
                  <Button variant="ghost" size="icon" className="text-2xl rounded-full w-10 h-10 hover:bg-secondary" onClick={() => triggerReaction('👍')}>👍</Button>
                  <Button variant="ghost" size="icon" className="text-2xl rounded-full w-10 h-10 hover:bg-secondary" onClick={() => triggerReaction('👏')}>👏</Button>
                  <Button variant="ghost" size="icon" className="text-2xl rounded-full w-10 h-10 hover:bg-secondary" onClick={() => triggerReaction('❤️')}>❤️</Button>
                  <Button variant="ghost" size="icon" className="text-2xl rounded-full w-10 h-10 hover:bg-secondary" onClick={() => triggerReaction('🙋')}>🙋</Button>
                </div>
              )}

              <Button variant="destructive" className="rounded-full px-6 h-12 font-bold shadow-lg shadow-destructive/20 hover-elevate" onClick={handleEndMeeting}>
                <PhoneOff className="w-5 h-5 mr-2" />
                {isPresenter ? 'End Meeting' : 'Leave'}
              </Button>
            </div>

            {/* Annotation Toolbar Mockup */}
            {isPresenter && annotating && (
              <div className="absolute top-20 left-8 bg-card/90 backdrop-blur-md border shadow-xl rounded-xl p-2 flex flex-col gap-2 z-30">
                <Button variant="secondary" size="icon" className="w-8 h-8 rounded-lg"><PenTool className="w-4 h-4" /></Button>
                <div className="w-8 h-8 rounded-lg bg-red-500 cursor-pointer" />
                <div className="w-8 h-8 rounded-lg bg-blue-500 cursor-pointer" />
                <Button variant="ghost" size="sm" className="text-xs mt-2 p-0 h-6">Clear</Button>
              </div>
            )}
          </div>

          {/* Right Panel */}
          <div className="w-80 border-l border-border bg-card flex flex-col shrink-0 z-10 shadow-[-10px_0_15px_-3px_rgba(0,0,0,0.1)]">
            {/* Tabs */}
            <div className="flex border-b border-border p-2 gap-1 bg-muted/20">
              <Button 
                variant={activeTab === 'chat' ? 'secondary' : 'ghost'} 
                className="flex-1 h-9 text-xs"
                onClick={() => setActiveTab('chat')}
              >
                <MessageSquare className="w-4 h-4 mr-1.5" /> Chat
              </Button>
              <Button 
                variant={activeTab === 'qa' ? 'secondary' : 'ghost'} 
                className="flex-1 h-9 text-xs"
                onClick={() => setActiveTab('qa')}
              >
                <HelpCircle className="w-4 h-4 mr-1.5" /> Q&A
              </Button>
              <Button 
                variant={activeTab === 'attachments' ? 'secondary' : 'ghost'} 
                className="flex-1 h-9 text-xs"
                onClick={() => setActiveTab('attachments')}
              >
                <Paperclip className="w-4 h-4 mr-1.5" /> Files
              </Button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-hidden relative">
              {activeTab === 'chat' && (
                <div className="h-full flex flex-col">
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {chats.map(msg => (
                      <div key={msg.id} className={`flex flex-col ${msg.sender === user?.name ? 'items-end' : 'items-start'}`}>
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className="text-xs font-semibold text-muted-foreground">{msg.sender}</span>
                          {msg.isHost && <Badge variant="default" className="text-[9px] px-1 py-0 h-4">HOST</Badge>}
                          <span className="text-[10px] text-muted-foreground/60">{msg.timestamp}</span>
                        </div>
                        <div className={`p-3 rounded-2xl max-w-[85%] text-sm ${
                          msg.sender === user?.name 
                            ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                            : 'bg-muted text-foreground rounded-tl-sm border'
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-border bg-card">
                    <div className="flex items-end gap-2 bg-muted rounded-xl p-1 border focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                      <Button variant="ghost" size="icon" className="shrink-0 rounded-lg text-muted-foreground hover:text-foreground">
                        <Smile className="w-5 h-5" />
                      </Button>
                      <Textarea 
                        value={chatMsg}
                        onChange={e => setChatMsg(e.target.value)}
                        placeholder="Type a message..." 
                        className="min-h-[40px] max-h-[120px] resize-none border-0 bg-transparent focus-visible:ring-0 px-2 py-3 text-sm"
                        onKeyDown={e => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendChat();
                          }
                        }}
                      />
                      <Button size="icon" className="shrink-0 rounded-lg h-10 w-10 mb-0.5 hover-elevate" onClick={handleSendChat}>
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'qa' && (
                <div className="h-full flex flex-col">
                  {!isPresenter && (
                    <div className="p-4 border-b border-border bg-muted/20">
                      <Label className="text-xs font-semibold text-muted-foreground mb-2 block uppercase tracking-wider">Ask a Question</Label>
                      <Textarea 
                        value={newQuestion}
                        onChange={e => setNewQuestion(e.target.value)}
                        placeholder="What would you like to know?"
                        className="mb-2 text-sm bg-card resize-none h-20"
                      />
                      <Button className="w-full text-xs font-medium hover-elevate" onClick={handleSubmitQuestion}>Submit Question</Button>
                    </div>
                  )}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {questions.map(q => (
                      <div key={q.id} className={`p-3 rounded-xl border ${q.isAnswered ? 'bg-green-500/10 border-green-500/20' : 'bg-card'}`}>
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold">{q.asker}</span>
                            <span className="text-[10px] text-muted-foreground">{q.timestamp}</span>
                          </div>
                          {q.isAnswered ? (
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                          ) : (
                            <Badge variant="outline" className="text-[9px] text-amber-500 border-amber-500/30">Pending</Badge>
                          )}
                        </div>
                        <p className="text-sm font-medium leading-snug">{q.text}</p>
                        
                        {q.answer && (
                          <div className="mt-3 pl-3 border-l-2 border-primary/30">
                            <p className="text-xs text-muted-foreground font-semibold mb-1">Answered by Host:</p>
                            <p className="text-sm text-foreground/90">{q.answer}</p>
                          </div>
                        )}

                        {isPresenter && !q.isAnswered && (
                          <div className="mt-3 pt-3 border-t border-border/50">
                            <Textarea placeholder="Type answer..." className="text-xs min-h-[60px] mb-2 bg-muted/50" />
                            <div className="flex justify-end gap-2">
                              <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => markAnswered(q.id)}>Mark Answered</Button>
                              <Button size="sm" className="h-7 text-xs">Send</Button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'attachments' && (
                <div className="h-full flex flex-col p-4">
                  {isPresenter && (
                    <Button variant="outline" className="w-full mb-4 border-dashed border-2 hover:bg-muted hover-elevate">
                      <Upload className="w-4 h-4 mr-2" /> Upload File
                    </Button>
                  )}
                  <div className="space-y-2">
                    {MOCK_ATTACHMENTS.map(file => (
                      <div key={file.id} className="flex items-center justify-between p-3 rounded-xl border bg-card hover:bg-muted/50 transition-colors group">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="bg-primary/10 text-primary p-2 rounded-lg">
                            <Paperclip className="w-4 h-4" />
                          </div>
                          <div className="truncate">
                            <p className="text-sm font-medium truncate">{file.name}</p>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{file.type} • {file.size}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="shrink-0 h-8 w-8 text-muted-foreground group-hover:text-primary">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* End Meeting Confirmation Dialog */}
      <Dialog open={endDialogOpen} onOpenChange={setEndDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <PhoneOff className="w-5 h-5" /> End Meeting for Everyone?
            </DialogTitle>
            <DialogDescription>
              This will end the session for all participants. The recording (if any) will be saved and available for download.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setEndDialogOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={confirmEndMeeting}>
              <PhoneOff className="w-4 h-4 mr-2" /> End Meeting
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
