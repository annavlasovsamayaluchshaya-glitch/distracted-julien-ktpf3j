import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Settings,
  X,
  MessageSquare,
  User,
  CreditCard,
  ShoppingBag,
  Zap,
  Terminal,
  Shield,
  Database,
  Activity,
  Lock,
  Sun,
  Moon,
  Wifi,
  Disc,
  Box,
  Scan,
  Skull,
  AlertTriangle,
  Coffee,
  Fingerprint,
  Layers,
  Cloud,
  Radio,
  Keypad,
  QrCode,
  Smartphone,
  Plus,
  Ghost,
  Trash2,
  Send,
  History,
} from "lucide-react";

/* --- 1. ПАЛИТРА --- */
const COLORS = {
  dark: {
    bg: "#0a0a0a",
    text: "#E5E5E5",
    accent: "#FFBF00",
    sec: "#121212",
    border: "rgba(255, 255, 255, 0.1)",
  },
  organic: {
    bg: "#F5ECDA",
    text: "#5C3A21",
    accent: "#C08552",
    sec: "#E6DCC3",
    border: "rgba(92, 58, 33, 0.2)",
  },
};

const SKULL_URL = "https://cdn-icons-png.flaticon.com/512/10461/10461623.png";

/* --- 2. СЛОВАРЬ --- */
const T = {
  EN: {
    loading: "SYSTEM BOOT...",
    gate_sub: "SENTINEL DEFENSE",
    settings_header: "SYSTEM CONFIG",
    theme: "VISUAL LAYER",
    lang: "LANGUAGE",
    chat_new: "NEW SESSION",
    chat_ghost: "GHOST MODE",
    history: "ARCHIVES",
    input_placeholder: "Enter command...",
    tab_chat: "CHAT",
    tab_wallet: "WALLET",
    tab_market: "MARKET",
    tab_nexus: "NEXUS",
  },
  RU: {
    loading: "ЗАГРУЗКА СИСТЕМЫ...",
    gate_sub: "ЗАЩИТА СТРАЖА",
    settings_header: "НАСТРОЙКИ",
    theme: "ВИЗУАЛ",
    lang: "ЯЗЫК",
    chat_new: "НОВЫЙ ЧАТ",
    chat_ghost: "ПРИЗРАК",
    history: "ИСТОРИЯ",
    input_placeholder: "Введите команду...",
    tab_chat: "ЧАТ",
    tab_wallet: "КОШЕЛЕК",
    tab_market: "МАРКЕТ",
    tab_nexus: "НЕКСУС",
  },
};

/* --- 3. КОМПОНЕНТЫ --- */

// АТОМ
const QuantumCoreSVG = ({ size = 60, theme, spinning = true }) => {
  const color = theme === "dark" ? COLORS.dark.accent : COLORS.organic.accent;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={`transition-all duration-1000 ${
        spinning ? "animate-spin-slow" : "grayscale opacity-50"
      }`}
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle
        cx="100"
        cy="100"
        r="15"
        fill={color}
        filter={theme === "dark" ? "url(#glow)" : ""}
      />
      <g stroke={color} strokeWidth="3" fill="none" opacity="0.8">
        <ellipse cx="100" cy="100" rx="90" ry="30" />
        <ellipse
          cx="100"
          cy="100"
          rx="90"
          ry="30"
          transform="rotate(60 100 100)"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="90"
          ry="30"
          transform="rotate(120 100 100)"
        />
      </g>
    </svg>
  );
};

// СТРАЖ (РОБОТ)
const SentinelIcon = ({ size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#EF4444"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]"
  >
    <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z" />
    <line x1="9" y1="12" x2="9" y2="12" />
    <line x1="15" y1="12" x2="15" y2="12" />
  </svg>
);

// 3D КАРТА
const FlipCard = ({ balance, theme }) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className="group w-full max-w-sm h-56 [perspective:1000px] cursor-pointer"
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className={`relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* FRONT */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#1a1a1a] via-black to-[#0a0a0a] border border-white/10 p-6 flex flex-col justify-between [backface-visibility:hidden] shadow-2xl">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <QuantumCoreSVG size={24} theme="dark" spinning={false} />
              <span className="text-[10px] tracking-[0.3em] text-[#FFBF00] font-bold">
                AQ | BLACK
              </span>
            </div>
            <Wifi className="text-white/20 rotate-90" size={24} />
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-9 bg-yellow-600/20 rounded border border-yellow-600/40 flex items-center justify-center">
              <div className="w-8 h-6 border border-yellow-600/20 rounded-[2px]" />
            </div>
            <span className="font-mono text-xl tracking-[0.2em] text-white/90 shadow-black drop-shadow-md">
              •••• 1004
            </span>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <div className="text-[8px] text-white/30 uppercase tracking-widest">
                Architect
              </div>
              <div className="text-sm font-bold text-white">AQ_OWNER</div>
            </div>
            <div>
              <div className="text-[8px] text-white/30 uppercase tracking-widest text-right">
                Balance
              </div>
              <div className="text-xl font-bold text-[#FFBF00]">
                {balance} qP
              </div>
            </div>
          </div>
        </div>
        {/* BACK */}
        <div className="absolute inset-0 rounded-xl bg-[#050505] border border-white/10 p-6 flex flex-col items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden] shadow-2xl">
          <div className="w-full h-8 bg-[#111] mb-4 absolute top-4 left-0" />
          <div className="flex gap-4 items-center mt-4">
            <div className="bg-white p-2 rounded">
              <QrCode color="black" size={64} />
            </div>
            <div className="text-left space-y-1">
              <div className="text-[8px] text-white/30 uppercase">
                CVV / SECURITY
              </div>
              <div className="text-sm font-mono font-bold text-white bg-white/10 px-2 py-1 rounded">
                888
              </div>
              <div className="text-[8px] text-[#FFBF00] uppercase tracking-widest mt-2">
                OFFICIAL MEMBER
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// КРЕСТИКИ-НОЛИКИ
const SentinelGate = ({ onSuccess, theme, lang }) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [winner, setWinner] = useState(null);
  const C = theme === "dark" ? COLORS.dark : COLORS.organic;

  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
        return squares[a];
    }
    return null;
  };

  const handleClick = (i) => {
    if (board[i] || winner) return;
    const newBoard = [...board];
    newBoard[i] = "X";
    setBoard(newBoard);
    const w = checkWinner(newBoard);
    if (w === "X") {
      setWinner("HUMAN");
      setTimeout(onSuccess, 1000);
      return;
    }
    setTimeout(() => {
      const empty = newBoard
        .map((v, idx) => (v === null ? idx : null))
        .filter((v) => v !== null);
      if (empty.length > 0 && !w) {
        const random = empty[Math.floor(Math.random() * empty.length)];
        newBoard[random] = "O";
        setBoard([...newBoard]);
      }
    }, 300);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-8 p-6">
      <div className="text-center space-y-2">
        <Shield
          size={48}
          style={{ color: C.accent }}
          className="mx-auto mb-4 animate-pulse"
        />
        <h2 className="text-2xl font-mono font-bold tracking-widest uppercase text-red-500">
          SENTINEL_V1
        </h2>
        <p className="text-[10px] opacity-50 font-mono tracking-widest uppercase">
          {T[lang].gate_sub}
        </p>
      </div>
      <div
        className="grid grid-cols-3 gap-2 p-4 rounded-2xl border bg-black/5"
        style={{ borderColor: C.border }}
      >
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className="w-16 h-16 flex items-center justify-center rounded bg-white/5 hover:bg-white/10 transition-colors"
          >
            {cell === "X" && <QuantumCoreSVG size={36} theme={theme} />}
            {cell === "O" && <SentinelIcon size={32} />}
          </button>
        ))}
      </div>
    </div>
  );
};

// ПИН-ПАД
const PinModal = ({ isOpen, onClose, type, onUnlock }) => {
  const [pin, setPin] = useState("");
  const targetPin = type === "ADMIN" ? "8888" : "0000";
  const color = type === "ADMIN" ? "text-red-500" : "text-[#FFBF00]";

  useEffect(() => {
    if (isOpen) setPin("");
  }, [isOpen]);

  const handleNum = (n) => {
    if (pin.length < 4) {
      const newPin = pin + n;
      setPin(newPin);
      if (newPin.length === 4) {
        if (newPin === targetPin) {
          if (navigator.vibrate) navigator.vibrate([50, 50]);
          setTimeout(() => onUnlock(), 300);
        } else {
          if (navigator.vibrate) navigator.vibrate(200);
          setTimeout(() => setPin(""), 500);
        }
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-white font-mono">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 bg-white/10 rounded-full"
      >
        <X />
      </button>
      <div className="w-full max-w-xs space-y-8 animate-in zoom-in duration-300">
        <div className="text-center">
          <div className={`mb-6 flex justify-center ${color}`}>
            {type === "ADMIN" ? (
              <AlertTriangle size={64} />
            ) : (
              <Lock size={64} />
            )}
          </div>
          <h2 className={`text-xl font-bold tracking-[0.2em] mb-2 ${color}`}>
            {type === "ADMIN" ? "GOD MODE" : "VAULT ACCESS"}
          </h2>
          <div className="flex justify-center gap-4 mt-8 h-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  pin.length > i ? "bg-white" : "bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <button
              key={n}
              onClick={() => handleNum(n)}
              className="h-16 rounded-2xl bg-white/5 border border-white/10 text-2xl font-bold active:bg-white active:text-black transition-all"
            >
              {n}
            </button>
          ))}
          <div />
          <button
            onClick={() => handleNum(0)}
            className="h-16 rounded-2xl bg-white/5 border border-white/10 text-2xl font-bold active:bg-white active:text-black transition-all"
          >
            0
          </button>
          <button
            onClick={() => setPin(pin.slice(0, -1))}
            className="h-16 rounded-2xl bg-red-900/20 border border-red-500/20 flex items-center justify-center text-red-500"
          >
            <X size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState("LOADING");
  const [tab, setTab] = useState("ID");
  const [theme, setTheme] = useState("dark");
  const [lang, setLang] = useState("RU");

  // Состояния
  const [pinMode, setPinMode] = useState(null);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [leftOpen, setLeftOpen] = useState(false); // Шторка истории чатов

  // Чат
  const [chats, setChats] = useState([
    { id: 1, title: "Session #1004", date: "14.01.26", type: "standard" },
    { id: 2, title: "Project Hydra", date: "13.01.26", type: "standard" },
  ]);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Neural Link Established. Awaiting Input." },
  ]);

  const [balance, setBalance] = useState(1337);
  const timerRef = useRef(null);
  const isLongPress = useRef(false);

  useEffect(() => {
    setTimeout(() => setView("GATE"), 2000);
  }, []);

  const C = theme === "dark" ? COLORS.dark : COLORS.organic;

  // ЛОГИКА ПАСПОРТА
  const handlePressStart = () => {
    isLongPress.current = false;
    timerRef.current = setTimeout(() => {
      isLongPress.current = true;
      if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
      setPinMode("ADMIN");
    }, 1500);
  };
  const handlePressEnd = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (!isLongPress.current) {
      if (navigator.vibrate) navigator.vibrate(50);
      setTab("ID");
      setPinMode("VAULT");
    }
  };

  // ЛОГИКА ЧАТА
  const createChat = (type) => {
    const newChat = {
      id: Date.now(),
      title:
        type === "ghost"
          ? "GHOST SESSION"
          : `Session #${Math.floor(Math.random() * 9000) + 1000}`,
      date: "NOW",
      type: type,
    };
    if (type !== "ghost") {
      setChats([newChat, ...chats]);
    }
    setMessages([
      {
        from: "bot",
        text:
          type === "ghost"
            ? "GHOST PROTOCOL ACTIVE. NO LOGS."
            : "New session started.",
      },
    ]);
    setLeftOpen(false);
    setTab("CHAT");
  };

  return (
    <div
      className="fixed inset-0 font-sans overflow-hidden flex flex-col transition-colors duration-500"
      style={{ backgroundColor: C.bg, color: C.text }}
    >
      {/* 1. ЗАГРУЗКА */}
      {view === "LOADING" && (
        <div className="h-full flex flex-col items-center justify-center bg-black">
          <QuantumCoreSVG size={100} theme="dark" />
          <div className="mt-8 text-[#FFBF00] font-mono text-[10px] tracking-[0.5em] animate-pulse uppercase">
            {T[lang].loading}
          </div>
        </div>
      )}

      {/* 2. GATE */}
      {view === "GATE" && (
        <SentinelGate
          theme={theme}
          lang={lang}
          onSuccess={() => setView("APP")}
        />
      )}

      {/* 3. APP */}
      {view === "APP" && (
        <>
          {/* HEADER */}
          <div
            className="relative z-40 backdrop-blur-md"
            style={{
              backgroundColor:
                theme === "dark"
                  ? "rgba(10,10,10,0.8)"
                  : "rgba(245,236,218,0.8)",
            }}
          >
            <header
              className="h-14 flex items-center justify-between px-4 border-b"
              style={{ borderColor: C.border }}
            >
              <button
                onClick={() => setLeftOpen(true)}
                className="p-2 opacity-70 hover:opacity-100 hover:text-[#FFBF00] transition-colors"
              >
                <History size={22} />
              </button>
              <div className="flex items-center gap-2">
                <QuantumCoreSVG size={22} theme={theme} />
                <span className="font-bold tracking-widest text-sm font-mono uppercase">
                  AQ | Terminal
                </span>
              </div>
              <button
                onClick={() => setSettingsOpen(true)}
                className="p-2 opacity-50 hover:opacity-100 hover:rotate-90 transition-transform"
              >
                <Settings size={22} />
              </button>
            </header>
            {/* TICKER */}
            <div
              className="w-full overflow-hidden whitespace-nowrap border-b bg-black/10 py-1"
              style={{ borderColor: C.border }}
            >
              <div
                className="inline-block animate-marquee text-[8px] font-mono tracking-widest uppercase opacity-70"
                style={{ color: C.accent }}
              >
                AQ_PART: 1.00 USDT • NODES: 8/8 ONLINE • SENTINEL: ACTIVE •
                VAULT: LOCKED • WELCOME ARCHITECT •
              </div>
              <style>{`@keyframes marquee { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } } .animate-marquee { animation: marquee 20s linear infinite; }`}</style>
            </div>
          </div>

          {/* MAIN CONTENT */}
          <main className="flex-1 overflow-y-auto p-4 relative pb-28 flex flex-col items-center w-full">
            <AnimatePresence mode="wait">
              {/* 1. ЧАТ (АКТИВНАЯ СЕССИЯ) */}
              {tab === "CHAT" && (
                <motion.div
                  key="chat"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full h-full flex flex-col"
                >
                  <div className="flex-1 overflow-y-auto space-y-4 pb-4">
                    {messages.map((m, i) => (
                      <div
                        key={i}
                        className={`flex ${
                          m.from === "bot" ? "justify-start" : "justify-end"
                        }`}
                      >
                        <div
                          className={`max-w-[80%] p-3 rounded-xl border font-mono text-xs ${
                            m.from === "bot"
                              ? "bg-white/5 border-white/10"
                              : "bg-[#FFBF00]/10 border-[#FFBF00]/30 text-[#FFBF00]"
                          }`}
                        >
                          {m.text}
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* INPUT AREA */}
                  <div
                    className="flex gap-2 items-center p-2 border rounded-xl bg-black/20"
                    style={{ borderColor: C.border }}
                  >
                    <Terminal size={16} className="opacity-50" />
                    <input
                      type="text"
                      placeholder={T[lang].input_placeholder}
                      className="bg-transparent flex-1 text-xs font-mono outline-none text-white placeholder-white/30"
                    />
                    <button className="p-2 rounded bg-[#FFBF00] text-black">
                      <Send size={14} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* 2. КОШЕЛЕК (3D CARD) */}
              {tab === "BANK" && (
                <motion.div
                  key="bank"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="pt-8 w-full flex justify-center perspective-container"
                >
                  <FlipCard balance={balance} theme={theme} />
                </motion.div>
              )}

              {/* 3. ПАСПОРТ (ID) */}
              {tab === "ID" && (
                <motion.div
                  key="id"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center pt-6 space-y-6 w-full max-w-sm"
                >
                  <div className="relative w-40 h-40">
                    <div className="absolute inset-0 animate-pulse opacity-30">
                      <QuantumCoreSVG size={160} theme={theme} />
                    </div>
                    <div
                      className="absolute inset-3 rounded-full overflow-hidden border-2 z-10 shadow-2xl bg-black"
                      style={{ borderColor: C.accent }}
                    >
                      <img
                        src={SKULL_URL}
                        className="w-full h-full object-cover"
                        alt="avatar"
                      />
                    </div>
                    <div
                      className="absolute -bottom-2 inset-x-6 bg-black border text-[9px] font-bold text-center py-1 z-20 font-mono tracking-widest uppercase rounded-full"
                      style={{ borderColor: C.accent, color: C.accent }}
                    >
                      ARCHITECT
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-2 px-3 py-1 rounded-full border bg-black/5"
                    style={{ borderColor: C.border }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full animate-pulse bg-blue-500" />
                    <span className="text-[8px] font-mono font-bold tracking-[0.2em] text-blue-500">
                      OFFICIAL MEMBER
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 w-full">
                    <div
                      className="p-4 rounded-xl border flex flex-col items-center gap-1 bg-white/5"
                      style={{ borderColor: C.border }}
                    >
                      <span className="text-[8px] opacity-40 uppercase tracking-widest">
                        Joined
                      </span>
                      <span className="font-mono font-bold text-xs">
                        14.01.2026
                      </span>
                    </div>
                    <div
                      className="p-4 rounded-xl border flex flex-col items-center gap-1 bg-white/5"
                      style={{ borderColor: C.border }}
                    >
                      <span className="text-[8px] opacity-40 uppercase tracking-widest">
                        Rank
                      </span>
                      <span
                        className="font-mono font-bold text-xs"
                        style={{ color: C.accent }}
                      >
                        FOUNDER
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* 4. МАРКЕТ */}
              {tab === "MARKET" && (
                <motion.div
                  key="market"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="pt-4 space-y-3 w-full max-w-sm"
                >
                  <h2 className="text-center font-mono text-xs opacity-50 tracking-[0.4em] mb-4">
                    BLACK_MARKET
                  </h2>
                  {[
                    { name: "NEURAL MASK", price: 1500 },
                    { name: "GOLD ATOM", price: 5000 },
                    { name: "VPN KEY (US)", price: 200 },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="p-4 border rounded-xl flex items-center justify-between"
                      style={{ backgroundColor: C.sec, borderColor: C.border }}
                    >
                      <div className="font-bold font-mono text-xs uppercase tracking-widest">
                        {item.name}
                      </div>
                      <button className="px-3 py-1.5 rounded text-[10px] font-bold font-mono bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                        {item.price} qP
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* 5. NEXUS */}
              {tab === "NEXUS" && (
                <motion.div
                  key="nexus"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full max-w-sm pt-4 space-y-4"
                >
                  <h2 className="text-center font-mono font-bold tracking-[0.3em] mb-6 opacity-50">
                    NEXUS_CORE
                  </h2>
                  {[
                    {
                      name: "AQ | TUNNEL",
                      sub: "Secure Connection",
                      icon: Wifi,
                      active: true,
                    },
                    {
                      name: "AQ | MESH",
                      sub: "P2P Network",
                      icon: Radio,
                      active: false,
                    },
                    {
                      name: "AQ | AI",
                      sub: "Neural Agents",
                      icon: Cpu,
                      active: false,
                    },
                  ].map((p, i) => (
                    <div
                      key={i}
                      className="p-4 border rounded-xl flex items-center justify-between"
                      style={{
                        borderColor: C.border,
                        backgroundColor:
                          theme === "dark"
                            ? "rgba(255,255,255,0.03)"
                            : "rgba(0,0,0,0.03)",
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="p-2 rounded-lg"
                          style={{
                            backgroundColor: p.active
                              ? C.accent + "20"
                              : "rgba(128,128,128,0.1)",
                            color: p.active ? C.accent : "gray",
                          }}
                        >
                          <p.icon size={20} />
                        </div>
                        <div>
                          <div className="text-sm font-bold font-mono">
                            {p.name}
                          </div>
                          <div className="text-[8px] opacity-50 uppercase tracking-widest">
                            {p.sub}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`w-2 h-2 rounded-full ${
                          p.active ? "animate-pulse" : ""
                        }`}
                        style={{
                          backgroundColor: p.active ? "#10B981" : "gray",
                        }}
                      />
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* LEFT DRAWER (CHAT HISTORY) */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: leftOpen ? 0 : "-100%" }}
            className="fixed inset-y-0 left-0 w-[85%] z-50 shadow-2xl border-r p-6 flex flex-col"
            style={{ backgroundColor: C.bg, borderColor: C.border }}
          >
            <div
              className="flex justify-between items-center pb-6 border-b"
              style={{ borderColor: C.border }}
            >
              <span className="font-mono tracking-widest font-bold uppercase">
                {T[lang].history}
              </span>
              <button onClick={() => setLeftOpen(false)}>
                <X size={20} />
              </button>
            </div>

            {/* КНОПКИ НОВОГО ЧАТА */}
            <div className="py-6 space-y-3">
              <button
                onClick={() => createChat("standard")}
                className="w-full p-4 border rounded-xl flex items-center gap-3 font-mono text-xs font-bold uppercase hover:bg-white/5 transition-colors"
                style={{ borderColor: C.accent, color: C.accent }}
              >
                <Plus size={18} /> {T[lang].chat_new}
              </button>
              <button
                onClick={() => createChat("ghost")}
                className="w-full p-4 border rounded-xl flex items-center gap-3 font-mono text-xs font-bold uppercase opacity-60 hover:opacity-100 hover:bg-white/5 transition-colors"
                style={{ borderColor: C.border }}
              >
                <Ghost size={18} /> {T[lang].chat_ghost}
              </button>
            </div>

            {/* СПИСОК ЧАТОВ */}
            <div className="flex-1 overflow-y-auto space-y-2 mt-2">
              {chats.map((chat) => (
                <div
                  key={chat.id}
                  className="p-3 rounded-lg border border-transparent hover:border-white/10 hover:bg-white/5 cursor-pointer flex justify-between items-center group"
                >
                  <div>
                    <div className="font-mono text-xs font-bold">
                      {chat.title}
                    </div>
                    <div className="text-[9px] opacity-40">{chat.date}</div>
                  </div>
                  <button className="opacity-0 group-hover:opacity-50 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT DRAWER (SETTINGS) */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: settingsOpen ? 0 : "100%" }}
            className="fixed inset-y-0 right-0 w-[85%] z-50 p-6 shadow-2xl flex flex-col space-y-8 border-l"
            style={{ backgroundColor: C.bg, borderColor: C.border }}
          >
            <div
              className="flex justify-between items-center pb-4 border-b"
              style={{ borderColor: C.border }}
            >
              <span className="font-mono font-bold tracking-widest uppercase">
                {T[lang].settings_header}
              </span>
              <button onClick={() => setSettingsOpen(false)}>
                <X />
              </button>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-[10px] opacity-40 font-mono mb-2 uppercase tracking-widest">
                  {T[lang].theme}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setTheme(theme === "dark" ? "organic" : "dark")
                    }
                    className="flex-1 p-3 rounded-lg border border-white/10 flex justify-center"
                  >
                    <Sun size={16} />
                  </button>
                </div>
              </div>
              <div>
                <p className="text-[10px] opacity-40 font-mono mb-2 uppercase tracking-widest">
                  {T[lang].lang}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setLang("RU")}
                    className={`flex-1 p-2 font-bold text-xs rounded border ${
                      lang === "RU"
                        ? "border-current"
                        : "border-transparent opacity-40"
                    }`}
                  >
                    RU
                  </button>
                  <button
                    onClick={() => setLang("EN")}
                    className={`flex-1 p-2 font-bold text-xs rounded border ${
                      lang === "EN"
                        ? "border-current"
                        : "border-transparent opacity-40"
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
              {/* ACCESS */}
              <div>
                <p className="text-[10px] opacity-40 font-mono mb-2 uppercase tracking-widest">
                  Access
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    className="p-4 border rounded-xl flex flex-col items-center gap-2 font-mono text-[10px] font-bold uppercase hover:bg-white/5"
                    style={{ borderColor: C.accent, color: C.accent }}
                  >
                    <Scan size={24} /> SCAN QR
                  </button>
                  <button
                    className="p-4 border rounded-xl flex flex-col items-center gap-2 font-mono text-[10px] font-bold uppercase hover:bg-white/5"
                    style={{ borderColor: C.border }}
                  >
                    <Smartphone size={24} /> QR LOGIN
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* MODALS */}
          <PinModal
            isOpen={!!pinMode}
            onClose={() => setPinMode(null)}
            type={pinMode}
            theme={theme}
            onUnlock={() => {
              setPinMode(null);
              if (pinMode === "VAULT") setVaultOpen(true);
              if (pinMode === "ADMIN") setAdminOpen(true);
            }}
          />
          {vaultOpen && (
            <div className="fixed inset-0 z-[60] bg-black p-6 font-mono text-white animate-in slide-in-from-bottom">
              <div className="flex justify-between items-center mb-8 border-b border-[#FFBF00] pb-4">
                <span className="text-[#FFBF00] font-bold tracking-widest flex items-center gap-2">
                  <Lock size={16} /> VAULT: UNLOCKED
                </span>
                <button onClick={() => setVaultOpen(false)}>
                  <X />
                </button>
              </div>
              <div className="flex flex-col items-center justify-center h-64 opacity-50 text-center space-y-4">
                <Cloud size={48} className="text-[#FFBF00]" />
                <p className="text-xs tracking-widest">NO ENCRYPTED FILES</p>
              </div>
            </div>
          )}
          {adminOpen && (
            <div className="fixed inset-0 z-[70] bg-[#050000] p-6 font-mono text-red-500 animate-in slide-in-from-bottom border-t-4 border-red-600">
              <div className="flex justify-between items-center mb-8 border-b border-red-900 pb-4">
                <span className="font-bold tracking-widest flex items-center gap-2">
                  <AlertTriangle /> GOD_MODE
                </span>
                <button onClick={() => setAdminOpen(false)}>
                  <X />
                </button>
              </div>
              <div className="space-y-4">
                <button className="w-full p-4 border border-red-900 rounded bg-red-900/10 text-xs font-bold flex justify-between">
                  <span>HYDRA REBOOT</span>
                  <Cpu size={14} />
                </button>
              </div>
            </div>
          )}

          {/* BOTTOM NAVIGATION */}
          <nav
            className="h-20 border-t backdrop-blur-xl grid grid-cols-5 relative z-40 pb-safe px-1"
            style={{
              backgroundColor:
                theme === "dark"
                  ? "rgba(10,10,10,0.95)"
                  : "rgba(245,236,218,0.95)",
              borderColor: C.border,
            }}
          >
            <button
              onClick={() => setTab("CHAT")}
              className={`flex flex-col items-center justify-center gap-1 ${
                tab === "CHAT" ? "opacity-100" : "opacity-40"
              }`}
              style={{ color: tab === "CHAT" ? C.accent : C.text }}
            >
              <MessageSquare size={20} />
              <span className="text-[8px] font-bold font-mono tracking-widest">
                {T[lang].tab_chat}
              </span>
            </button>
            <button
              onClick={() => setTab("BANK")}
              className={`flex flex-col items-center justify-center gap-1 ${
                tab === "BANK" ? "opacity-100" : "opacity-40"
              }`}
              style={{ color: tab === "BANK" ? C.accent : C.text }}
            >
              <CreditCard size={20} />
              <span className="text-[8px] font-bold font-mono tracking-widest">
                {T[lang].tab_wallet}
              </span>
            </button>
            <button
              onMouseDown={handlePressStart}
              onMouseUp={handlePressEnd}
              onTouchStart={handlePressStart}
              onTouchEnd={handlePressEnd}
              onContextMenu={(e) => e.preventDefault()}
              className={`flex flex-col items-center justify-center -mt-8 transition-transform active:scale-95 duration-200`}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center border-4 shadow-xl bg-black relative z-50"
                style={{ borderColor: C.accent }}
              >
                <User size={28} style={{ color: C.accent }} />
              </div>
            </button>
            <button
              onClick={() => setTab("MARKET")}
              className={`flex flex-col items-center justify-center gap-1 ${
                tab === "MARKET" ? "opacity-100" : "opacity-40"
              }`}
              style={{ color: tab === "MARKET" ? C.accent : C.text }}
            >
              <ShoppingBag size={20} />
              <span className="text-[8px] font-bold font-mono tracking-widest">
                {T[lang].tab_market}
              </span>
            </button>
            <button
              onClick={() => setTab("NEXUS")}
              className={`flex flex-col items-center justify-center gap-1 ${
                tab === "NEXUS" ? "opacity-100" : "opacity-40"
              }`}
              style={{ color: tab === "NEXUS" ? C.accent : C.text }}
            >
              <Layers size={20} />
              <span className="text-[8px] font-bold font-mono tracking-widest">
                {T[lang].tab_nexus}
              </span>
            </button>
          </nav>
          {(settingsOpen || adminOpen || vaultOpen || leftOpen) && (
            <div
              onClick={() => {
                setSettingsOpen(false);
                setAdminOpen(false);
                setVaultOpen(false);
                setLeftOpen(false);
              }}
              className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm"
            />
          )}
        </>
      )}
      <style>{`.pb-safe { padding-bottom: env(safe-area-inset-bottom); } .animate-spin-slow { animation: spin 10s linear infinite; } @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } ::-webkit-scrollbar { width: 0px; background: transparent; }`}</style>
    </div>
  );
}
