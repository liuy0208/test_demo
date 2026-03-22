import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Bell, 
  Stethoscope, 
  MessageSquare, 
  Users, 
  PawPrint, 
  Plus, 
  Camera, 
  MapPin, 
  Brain, 
  Flame, 
  Moon, 
  Syringe, 
  ChevronRight, 
  Sparkles, 
  AudioLines, 
  Mic,
  ArrowLeft,
  MoreVertical,
  CalendarDays,
  Settings
} from 'lucide-react';
import { Tab, Message } from './types';
import { MILESTONES, STORIES, MEETUPS } from './constants';

// --- Shared Components ---

const TopAppBar = () => (
  <header className="fixed top-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-surface dark:bg-stone-900 transition-all duration-300">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden ring-2 ring-primary/10">
        <img 
          alt="Profile" 
          className="w-full h-full object-cover" 
          src="https://picsum.photos/seed/owner/100/100" 
          referrerPolicy="no-referrer"
        />
      </div>
      <h1 className="text-2xl font-extrabold tracking-tight text-primary dark:text-earth-light font-headline">宠友 PawPal</h1>
    </div>
    <button className="w-10 h-10 flex items-center justify-center rounded-full text-primary hover:bg-khaki/20 transition-colors scale-95 active:opacity-80">
      <Bell size={24} />
    </button>
  </header>
);

const BottomNavBar = ({ activeTab, onTabChange }: { activeTab: Tab, onTabChange: (tab: Tab) => void }) => {
  const tabs: { id: Tab, label: string, icon: React.ElementType }[] = [
    { id: 'health', label: '健康', icon: Stethoscope },
    { id: 'communication', label: '沟通', icon: MessageSquare },
    { id: 'community', label: '社区', icon: Users },
    { id: 'companionship', label: '陪伴', icon: PawPrint },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-background/80 dark:bg-stone-950/80 backdrop-blur-xl rounded-t-[3rem] shadow-[0_-4px_24px_rgba(35,26,6,0.06)]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex flex-col items-center justify-center px-5 py-2 rounded-full transition-all duration-300 active:scale-90 ${
            activeTab === tab.id 
              ? 'bg-gradient-to-br from-earth-dark to-earth-light text-white shadow-md' 
              : 'text-on-background dark:text-stone-400'
          }`}
        >
          <tab.icon size={24} fill={activeTab === tab.id ? "currentColor" : "none"} />
          <span className="font-headline text-[11px] font-semibold tracking-wide mt-0.5">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

// --- Pages ---

const HealthPage = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-8"
  >
    <section className="space-y-1">
      <h2 className="text-3xl font-headline font-bold text-on-background tracking-tight">健康</h2>
      <p className="text-on-surface-variant font-body text-sm">今天又是元气满满的一天，来看看小乖的状态吧</p>
    </section>

    <section className="grid grid-cols-2 gap-4">
      <div className="col-span-1 bg-surface-container-lowest p-6 rounded-[2rem] fur-shadow flex flex-col justify-between h-44">
        <div className="flex justify-between items-start">
          <div className="p-3 bg-khaki/20 rounded-2xl text-earth-dark">
            <Stethoscope size={24} />
          </div>
          <span className="text-[10px] font-bold text-earth-dark bg-khaki/10 px-2.5 py-1 rounded-full">+12%</span>
        </div>
        <div>
          <p className="text-on-surface-variant text-xs font-semibold tracking-wide">今日运动</p>
          <p className="text-2xl font-headline font-extrabold mt-1 text-on-background">8,432 <span className="text-xs font-medium text-on-surface-variant">步</span></p>
        </div>
      </div>

      <div className="col-span-1 bg-surface-container-lowest p-6 rounded-[2rem] fur-shadow flex flex-col justify-between h-44 border border-sand">
        <div className="flex justify-between items-start">
          <div className="p-3 bg-secondary/10 rounded-2xl text-earth-medium">
            <Flame size={24} />
          </div>
        </div>
        <div>
          <p className="text-on-surface-variant text-xs font-semibold tracking-wide">消耗热量</p>
          <p className="text-2xl font-headline font-extrabold mt-1 text-on-background">320 <span className="text-xs font-medium text-on-surface-variant">千卡</span></p>
        </div>
      </div>

      <div className="col-span-2 bg-surface-container-lowest p-6 rounded-[2rem] fur-shadow flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-sand rounded-3xl text-earth-dark">
            <Moon size={24} />
          </div>
          <div>
            <p className="text-on-surface-variant text-xs font-semibold tracking-wide">深度睡眠</p>
            <p className="text-xl font-headline font-extrabold text-on-background">10小时 15分</p>
          </div>
        </div>
        <div className="w-16 h-1.5 bg-surface-container rounded-full overflow-hidden">
          <div className="bg-earth-dark h-full w-[85%] rounded-full"></div>
        </div>
      </div>
    </section>

    <section>
      <div className="relative overflow-hidden bg-earth-dark text-on-primary p-8 rounded-lg fur-shadow group active:scale-[0.98] transition-all duration-300">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform"></div>
        <div className="relative z-10 flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <Brain size={20} className="text-khaki" />
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-80">AI 智能助手</span>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-headline font-bold leading-tight">AI 症状自查</h3>
            <p className="text-sm opacity-90 font-body leading-relaxed max-w-[85%]">发现宠物行为异常？上传照片或描述症状，AI 实时为您提供专业分析与建议。</p>
          </div>
          <button className="mt-2 w-max bg-khaki text-earth-dark px-8 py-3.5 rounded-full font-bold text-sm hover:brightness-105 active:scale-95 transition-all">
            立即开始自查
          </button>
        </div>
      </div>
    </section>

    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-headline font-bold flex items-center gap-2 text-on-background">
          <Sparkles size={18} className="text-earth-dark" />
          AI 健康贴士
        </h3>
      </div>
      <div className="glass-warm p-6 rounded-lg border border-khaki/20 space-y-4 fur-shadow">
        <p className="text-sm text-on-background leading-relaxed font-body">
          <span className="font-bold text-earth-dark">小建议：</span>根据小乖最近三天的睡眠曲线，深度睡眠略有下降。建议检查一下睡垫是否过于潮湿，或适当增加傍晚的活动量。
        </p>
        <div className="flex gap-2">
          <span className="text-[10px] bg-white/70 px-3 py-1.5 rounded-full text-on-surface-variant font-semibold">睡眠分析</span>
          <span className="text-[10px] bg-white/70 px-3 py-1.5 rounded-full text-on-surface-variant font-semibold">环境建议</span>
        </div>
      </div>
    </section>

    <section className="space-y-4">
      <h3 className="text-lg font-headline font-bold text-on-background">近期提醒</h3>
      <div className="space-y-3">
        <div className="flex items-center gap-4 p-5 bg-surface-container-low rounded-[1.5rem] border border-sand hover:bg-surface-container transition-colors">
          <div className="w-14 h-14 flex-shrink-0 bg-white rounded-2xl flex items-center justify-center text-earth-dark shadow-sm border border-sand/50">
            <Syringe size={24} />
          </div>
          <div className="flex-grow">
            <h4 className="text-sm font-bold text-on-background">年度狂犬疫苗接种</h4>
            <p className="text-xs text-on-surface-variant font-medium">距离接种还有 3 天</p>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-white bg-earth-dark px-3 py-1 rounded-full">加急</span>
          </div>
        </div>
        <div className="flex items-center gap-4 p-5 bg-surface-container-low rounded-[1.5rem] border border-sand hover:bg-surface-container transition-colors group">
          <div className="w-14 h-14 flex-shrink-0 bg-white rounded-2xl flex items-center justify-center text-earth-medium shadow-sm border border-sand/50">
            <Stethoscope size={24} />
          </div>
          <div className="flex-grow">
            <h4 className="text-sm font-bold text-on-background">宠物诊所常规体检</h4>
            <p className="text-xs text-on-surface-variant font-medium">10月24日 14:30 · 阳光动物医院</p>
          </div>
          <ChevronRight size={20} className="text-outline group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </section>
  </motion.div>
);

const CommunicationPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'pet', text: '汪！汪汪！（我想去公园追那个红色的球）' },
    { id: '2', sender: 'user', text: '好呀可乐，我们等会儿就出发！', time: '14:20' }
  ]);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);

  const toggleRecording = async () => {
    if (isRecording) {
      if (mediaRecorder.current) {
        mediaRecorder.current.stop();
        setIsRecording(false);
      }
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder.current = new MediaRecorder(stream);
        audioChunks.current = [];
        mediaRecorder.current.ondataavailable = (event) => {
          audioChunks.current.push(event.data);
        };
        mediaRecorder.current.onstop = async () => {
          const audioBlob = new Blob(audioChunks.current, { type: 'audio/wav' });
          // In a real app, we would send this to an AI service for transcription
          const newMessage: Message = {
            id: Date.now().toString(),
            sender: 'user',
            text: '（语音消息已发送）',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          setMessages(prev => [...prev, newMessage]);
          
          // Simulate pet response
          setTimeout(() => {
            const petResponse: Message = {
              id: (Date.now() + 1).toString(),
              sender: 'pet',
              text: '嗷呜～（我也爱你，主人！）'
            };
            setMessages(prev => [...prev, petResponse]);
          }, 1500);
        };
        mediaRecorder.current.start();
        setIsRecording(true);
      } catch (err) {
        console.error("Error accessing microphone:", err);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-40"
    >
      <section className="space-y-2">
        <h2 className="text-3xl font-headline font-extrabold tracking-tight text-primary">沟通</h2>
        <p className="text-on-surface-variant font-body">与您的宠物进行实时情感对话</p>
      </section>

      <section className="grid grid-cols-1 gap-6">
        <div className="organic-gradient p-6 rounded-3xl border border-surface-container-highest space-y-4 fur-shadow">
          <div className="flex items-center gap-2">
            <Brain size={20} className="text-earth-medium" fill="currentColor" />
            <h3 className="font-headline font-bold text-earth-medium">AI 情感洞察</h3>
          </div>
          <div className="flex items-start gap-4 bg-white/60 p-5 rounded-[2rem] border border-white/40">
            <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 border-2 border-earth-light/20">
              <img 
                className="w-full h-full object-cover" 
                src="https://picsum.photos/seed/happy-dog/200/200" 
                alt="Happy dog"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-3">
              <p className="font-body text-sm leading-relaxed text-on-background">可乐现在感到非常<strong>放松</strong>且有<strong>好奇心</strong>。它持续的低频摆尾和专注的眼神表明它正期待与您互动。</p>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-earth-light/20 text-earth-medium text-xs font-bold rounded-full">快乐 85%</span>
                <span className="px-3 py-1 bg-primary-container text-primary text-xs font-bold rounded-full">想玩耍</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col space-y-5">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`flex items-end gap-3 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden flex-shrink-0 mb-1 border-2 border-white shadow-sm">
                    <img 
                      className="w-full h-full object-cover" 
                      src={msg.sender === 'pet' ? "https://picsum.photos/seed/pet-icon/100/100" : "https://picsum.photos/seed/owner/100/100"} 
                      alt="Avatar"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className={`p-4 rounded-[1.5rem] shadow-sm ${
                    msg.sender === 'user' 
                      ? 'bg-primary text-on-primary rounded-br-none' 
                      : 'bg-surface-container-low text-on-background border border-surface-container-highest rounded-bl-none'
                  }`}>
                    <p className="font-body text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </div>
                {msg.time && (
                  <span className="text-[10px] text-on-surface-variant px-2 font-medium mt-1">
                    已读 {msg.time}
                  </span>
                )}
              </div>
            ))}
            
            {/* Typing Indicator */}
            <div className="flex items-end gap-3 max-w-[85%]">
              <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden flex-shrink-0 mb-1 border-2 border-white shadow-sm">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://picsum.photos/seed/pet-icon/100/100" 
                  alt="Pet"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="bg-surface-container-low p-4 rounded-[1.5rem] rounded-bl-none text-on-background border border-surface-container-highest shadow-sm">
                <div className="flex gap-1.5 items-center h-4">
                  <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="fixed bottom-32 left-0 w-full flex justify-center px-6 pointer-events-none">
        <div className="relative pointer-events-auto">
          <div className={`absolute inset-0 bg-primary/10 rounded-full blur-3xl ${isRecording ? 'animate-ping' : 'animate-pulse'}`}></div>
          <button 
            onClick={toggleRecording}
            className={`relative w-24 h-24 ${isRecording ? 'bg-earth-dark scale-110' : 'bg-primary'} text-on-primary rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-all duration-300 mic-glow group border-4 border-surface`}
          >
            <Mic size={36} className={`${isRecording ? 'animate-bounce' : 'group-hover:scale-110'} transition-transform`} />
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-earth-light rounded-full border-2 border-background flex items-center justify-center">
              <AudioLines size={16} className={`${isRecording ? 'animate-pulse' : ''} text-white`} />
            </div>
          </button>
        </div>
      </section>
    </motion.div>
  );
};

const CommunityPage = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-12"
  >
    <section className="space-y-6">
      <div className="flex justify-between items-end">
        <h2 className="font-headline text-2xl font-bold tracking-tight px-1 text-on-background">附近聚会</h2>
        <span className="text-primary font-label text-sm font-semibold cursor-pointer hover:underline">查看全部</span>
      </div>
      <div className="flex overflow-x-auto gap-5 hide-scrollbar -mx-6 px-6 pb-2">
        {MEETUPS.map((meetup) => (
          <div key={meetup.id} className="flex-shrink-0 w-72 group cursor-pointer active:scale-[0.98] transition-all">
            <div className="relative h-48 rounded-[2rem] overflow-hidden mb-3 bg-surface-variant">
              <img 
                className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" 
                src={meetup.imageUrl} 
                alt={meetup.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold tracking-wider text-primary shadow-sm">
                {meetup.time}
              </div>
            </div>
            <div className="px-2">
              <h3 className="font-headline font-bold text-lg leading-tight text-on-background">{meetup.title}</h3>
              <p className="text-on-surface-variant text-sm flex items-center gap-1 mt-1 font-medium">
                <MapPin size={14} />
                {meetup.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="relative bg-gradient-to-br from-surface-container-highest to-surface rounded-[2.5rem] p-8 border border-primary/10 shadow-sm">
      <div className="flex items-start gap-5">
        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md text-primary">
          <Brain size={28} fill="currentColor" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-headline font-extrabold text-sm text-primary tracking-wide uppercase">AI 宠物专家咨询</span>
            <div className="px-3 py-1 bg-primary/10 rounded-full text-[10px] font-bold text-primary border border-primary/20">在线答疑</div>
          </div>
          <h3 className="font-headline font-bold text-xl mb-3 text-on-background leading-tight">如何缓解幼犬换牙期的焦虑？</h3>
          <p className="text-on-surface-variant text-sm mb-6 leading-relaxed font-medium">
            “可以尝试冷冻干净的湿毛巾或专门的磨牙玩具。在食物中加入一点泡软的冻干，减少对牙龈的直接刺激...”
          </p>
          <button className="bg-primary text-white px-8 py-3 rounded-full text-sm font-bold active:scale-95 transition-all shadow-lg shadow-primary/30">向专家提问</button>
        </div>
      </div>
    </section>

    <section className="space-y-10">
      <h2 className="font-headline text-2xl font-bold tracking-tight px-1 text-on-background">精选故事</h2>
      {STORIES.map((story) => (
        <article key={story.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-lg transition-all duration-300">
          <div className="flex items-center gap-3 p-6">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-surface-variant">
              <img 
                className="w-full h-full object-cover" 
                src={story.authorAvatar} 
                alt={story.author}
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="font-bold text-base text-on-background">{story.author}</div>
              <div className="text-[11px] text-on-surface-variant/70 font-bold uppercase tracking-wider">{story.time} · {story.location}</div>
            </div>
            <button className="ml-auto text-outline">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="aspect-square w-full px-4">
            <img 
              className="w-full h-full object-cover rounded-[2rem]" 
              src={story.imageUrl} 
              alt={story.title}
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-8 space-y-4">
            <h4 className="font-headline font-bold text-2xl leading-tight text-on-background">{story.title}</h4>
            <p className="text-on-surface-variant text-base leading-relaxed font-medium">
              {story.content}
            </p>
            <div className="flex items-center gap-8 pt-4 border-t border-surface-variant">
              <button className="flex items-center gap-2 text-primary active:scale-110 transition-transform">
                <Heart size={24} fill="currentColor" />
                <span className="text-sm font-bold">{story.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-on-surface-variant active:scale-110 transition-transform">
                <MessageSquare size={24} />
                <span className="text-sm font-bold">{story.comments}</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </section>

    <button className="fixed right-6 bottom-32 w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 active:scale-90 transition-transform z-40 border-4 border-white/50">
      <Plus size={32} />
    </button>
  </motion.div>
);

const CompanionshipPage: React.FC<{ 
  onOpenCalendar: () => void,
  memories: {[key: string]: string}
}> = ({ onOpenCalendar, memories }) => {
  const today = new Date(2026, 2, 12); // Mocking today as March 12, 2026
  const daysInMonth = 31;
  const firstDayOfMonth = 0; // Sunday
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <section className="space-y-4">
        <h1 className="text-3xl font-extrabold headline-font text-earth-dark tracking-tight">陪伴</h1>
        <div className="fur-gradient rounded-xl p-6 border border-khaki/20 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold opacity-70">相伴总时长</p>
            <p className="text-4xl font-bold headline-font text-earth-dark mt-1">1,248 <span className="text-lg font-medium opacity-60">天</span></p>
          </div>
          <div className="w-16 h-16 bg-white/60 backdrop-blur-sm rounded-full flex items-center justify-center shadow-inner text-earth-dark">
            <Heart size={32} fill="currentColor" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold headline-font text-earth-dark">陪伴日历</h2>
          <button onClick={onOpenCalendar} className="flex gap-2 items-center">
            <span className="text-sm font-semibold opacity-60">2026年 3月</span>
            <ChevronRight size={16} className="opacity-60" />
          </button>
        </div>
        <div className="bg-surface rounded-[2rem] p-6 shadow-[0_8px_32px_rgba(120,88,47,0.08)]">
          <div className="grid grid-cols-7 gap-y-4 text-center">
            {['日', '一', '二', '三', '四', '五', '六'].map(day => (
              <div key={day} className="text-[10px] font-bold opacity-40 uppercase tracking-widest">{day}</div>
            ))}
            {[...Array(firstDayOfMonth)].map((_, i) => (
              <div key={`empty-${i}`} className="h-10"></div>
            ))}
            {[...Array(daysInMonth)].map((_, i) => {
              const day = i + 1;
              const dateKey = `2026-03-${day.toString().padStart(2, '0')}`;
              const hasMemory = !!memories[dateKey];
              const isToday = day === 12;
              
              return (
                <div key={day} className={`h-10 flex flex-col items-center justify-center ${isToday ? 'bg-khaki/20 rounded-full text-earth-dark' : ''}`}>
                  <span className="font-semibold text-sm">{day}</span>
                  {hasMemory && (
                    <Heart size={8} fill="currentColor" className="text-earth-dark" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    <section className="flex justify-center -mt-4">
      <button className="bg-gradient-to-r from-earth-dark to-earth-medium text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-earth-dark/20 flex items-center gap-3 scale-95 active:scale-90 transition-all duration-300">
        <Camera size={20} />
        <span>记录新探险</span>
      </button>
    </section>

    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold headline-font text-earth-dark">成长里程碑</h2>
        <button className="text-earth-dark text-sm font-bold">查看全部</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {MILESTONES.map((m) => (
          <div 
            key={m.id} 
            className={`${m.size === 'large' ? 'col-span-2 h-48' : 'col-span-1'} relative rounded-[2rem] overflow-hidden group border border-khaki/10 ${m.size === 'small' ? 'bg-surface p-3 flex items-center gap-3' : ''}`}
          >
            {m.size === 'large' ? (
              <>
                <img className="w-full h-full object-cover" src={m.imageUrl} alt={m.title} referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
                  <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest">{m.date}</span>
                  <p className="text-white font-bold text-lg">{m.title}</p>
                </div>
              </>
            ) : (
              <>
                <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                  <img className="w-full h-full object-cover" src={m.imageUrl} alt={m.title} referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="text-[10px] font-bold opacity-40">{m.date}</p>
                  <p className="text-xs font-bold leading-tight text-earth-dark">{m.title}</p>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>

    <section className="fur-gradient p-6 rounded-[2rem] border border-khaki/20 space-y-3 relative overflow-hidden">
      <div className="flex items-center gap-2">
        <Sparkles size={16} className="text-earth-dark" fill="currentColor" />
        <h3 className="text-[11px] font-bold text-earth-dark uppercase tracking-widest">AI 陪伴观察</h3>
      </div>
      <p className="text-earth-dark/90 leading-relaxed italic text-sm">
        “最近 7 天，你和麦克斯共度了 42 小时的高质量时间。在周三的探险中，麦克斯的活力值达到了巅峰。建议本周末安排一次户外郊游。”
      </p>
      <div className="absolute -right-4 -bottom-4 opacity-[0.03] text-earth-dark">
        <PawPrint size={120} />
      </div>
    </section>
  </motion.div>
);
};

const CalendarView = ({ 
  onClose, 
  memories, 
  onAddMemory 
}: { 
  onClose: () => void, 
  memories: {[key: string]: string},
  onAddMemory: (dateKey: string) => void
}) => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1)); // March 2026
  const [selectedDay, setSelectedDay] = useState<number | null>(12);

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const monthName = currentDate.toLocaleString('zh-CN', { month: 'long', year: 'numeric' });

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const handleAddMemory = (day: number) => {
    const dateKey = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    onAddMemory(dateKey);
    setSelectedDay(day);
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="fixed inset-0 z-[60] bg-background flex flex-col"
    >
      <header className="w-full pt-4 pb-2 bg-transparent sticky top-0 z-40">
        <div className="flex justify-between items-center px-6 w-full max-w-2xl mx-auto">
          <button onClick={onClose} className="hover:opacity-70 transition-opacity active:scale-95 duration-200 text-primary">
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center gap-4">
            <button onClick={prevMonth} className="p-1 hover:bg-surface-container rounded-full transition-colors">
              <ArrowLeft size={20} className="text-primary/60" />
            </button>
            <h1 className="font-headline text-lg font-bold tracking-tight text-primary">{monthName}</h1>
            <button onClick={nextMonth} className="p-1 hover:bg-surface-container rounded-full transition-colors">
              <ChevronRight size={20} className="text-primary/60" />
            </button>
          </div>
          <div className="w-6"></div> {/* Spacer */}
        </div>
      </header>
      <main className="max-w-2xl mx-auto px-6 mt-8 flex-1 overflow-y-auto pb-32">
        <div className="grid grid-cols-7 mb-4 text-center">
          {['日', '一', '二', '三', '四', '五', '六'].map(d => (
            <span key={d} className="text-on-surface-variant font-medium text-xs">{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-3">
          {[...Array(firstDayOfMonth)].map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square"></div>
          ))}
          {[...Array(daysInMonth)].map((_, i) => {
            const day = i + 1;
            const dateKey = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
            const hasMemory = memories[dateKey];
            const isSelected = selectedDay === day;
            
            return (
              <button 
                key={day} 
                onClick={() => setSelectedDay(day)}
                className={`aspect-square relative rounded-xl overflow-hidden group transition-all ${isSelected ? 'ring-4 ring-primary ring-offset-2' : ''}`}
              >
                {hasMemory ? (
                  <>
                    <img 
                      className={`w-full h-full object-cover ${day > 11 ? 'blur-[2px] opacity-90 scale-110' : ''}`} 
                      src={hasMemory} 
                      alt={`Memory ${day}`}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                      <span className="text-white font-bold text-lg drop-shadow-md">{day}</span>
                    </div>
                  </>
                ) : (
                  <div 
                    onClick={(e) => { e.stopPropagation(); handleAddMemory(day); }}
                    className="w-full h-full bg-surface-container-low flex flex-col items-center justify-center group hover:bg-primary/10 transition-colors"
                  >
                    <span className="text-on-surface font-semibold text-lg">{day}</span>
                    <Plus size={12} className="text-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
        <div className="mt-12 glass-warm rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles size={24} className="text-primary" />
            <h3 className="font-headline font-bold text-primary">
              {selectedDay ? `${selectedDay}日 陪伴小结` : '月度小结预览'}
            </h3>
          </div>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            {selectedDay && memories[`${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${selectedDay.toString().padStart(2, '0')}`] 
              ? `在${selectedDay}日，你和小乖一起记录了一个美好的瞬间。看着照片里它开心的样子，这就是陪伴的意义吧！`
              : selectedDay 
                ? `这一天还没有记录喔，快点击日期添加一张照片，记录下你们的探险吧！`
                : `本月你已经和宠物一起创造了 ${Object.keys(memories).filter(k => k.startsWith(`${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}`)).length} 个珍贵瞬间。别忘了记录下每一天的互动喔！`}
          </p>
        </div>
      </main>
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-10 h-24 bg-surface-container/80 backdrop-blur-xl rounded-t-[3rem] shadow-[0_-10px_40px_rgba(46,47,45,0.04)]">
        <button className="flex flex-col items-center justify-center text-primary hover:scale-105 transition-transform active:scale-90 duration-200">
          <CalendarDays size={24} className="mb-1" />
          <span className="font-body text-[11px] font-semibold">月度回顾</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-background opacity-50 hover:scale-105 transition-transform active:scale-90 duration-200">
          <Settings size={24} className="mb-1" />
          <span className="font-body text-[11px] font-semibold">设置</span>
        </button>
      </nav>
    </motion.div>
  );
};

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('companionship');
  const [showCalendar, setShowCalendar] = useState(false);
  const [memories, setMemories] = useState<{[key: string]: string}>({
    '2026-03-01': 'https://picsum.photos/seed/day1/200/200',
    '2026-03-02': 'https://picsum.photos/seed/day2/200/200',
    '2026-03-03': 'https://picsum.photos/seed/day3/200/200',
    '2026-03-04': 'https://picsum.photos/seed/day4/200/200',
    '2026-03-05': 'https://picsum.photos/seed/day5/200/200',
    '2026-03-06': 'https://picsum.photos/seed/day6/200/200',
    '2026-03-07': 'https://picsum.photos/seed/day7/200/200',
    '2026-03-08': 'https://picsum.photos/seed/day8/200/200',
    '2026-03-09': 'https://picsum.photos/seed/day9/200/200',
    '2026-03-10': 'https://picsum.photos/seed/day10/200/200',
    '2026-03-11': 'https://picsum.photos/seed/day11/200/200',
  });

  const handleAddMemory = (dateKey: string) => {
    setMemories(prev => ({
      ...prev,
      [dateKey]: `https://picsum.photos/seed/day${dateKey}-${Date.now()}/200/200`
    }));
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-body pb-32">
      <TopAppBar />
      
      <main className="pt-24 px-6 max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'health' && <HealthPage key="health" />}
          {activeTab === 'communication' && <CommunicationPage key="communication" />}
          {activeTab === 'community' && <CommunityPage key="community" />}
          {activeTab === 'companionship' && (
            <CompanionshipPage 
              key="companionship" 
              onOpenCalendar={() => setShowCalendar(true)} 
              memories={memories}
            />
          )}
        </AnimatePresence>
      </main>

      <BottomNavBar activeTab={activeTab} onTabChange={setActiveTab} />

      <AnimatePresence>
        {showCalendar && (
          <CalendarView 
            onClose={() => setShowCalendar(false)} 
            memories={memories}
            onAddMemory={handleAddMemory}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
