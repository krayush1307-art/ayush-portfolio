import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Mic,
  MicOff,
  PhoneOff,
  Volume2,
  VolumeX,
  Video,
  Send,
  Zap,
  Rocket,
  Code2,
  X,
} from "lucide-react";

const VIDEO_BASE = "/videos/";
const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const VIDEO_FILES = {
  greeting: "greeting.mp4",
  listening: "listening.mp4",
  thinking: "thinking.mp4",
  intro: "intro.mp4",
  goodbye: "goodbye.mp4",
  projects: "projects.mp4",
  education: "education.mp4",
  skills: "skills.mp4",
  experience: "experience.mp4",
  contact: "contact.mp4",
};

function getAnswerVideoKey(question) {
  const q = question.toLowerCase();
  if (
    /(introduce|introduction|about you|who are you|tell me about yourself|yourself)/.test(
      q,
    )
  )
    return "intro";
  if (/(project|projects|built|developed|work you|portfolio project)/.test(q))
    return "projects";
  if (/(education|college|degree|nit|b\.?tech|graduat|academic)/.test(q))
    return "education";
  if (
    /(skill|technology|tech stack|programming|language|java|react|node)/.test(q)
  )
    return "skills";
  if (/(experience|internship|job|work experience|achievement)/.test(q))
    return "experience";
  if (/(contact|email|reach|linkedin|github)/.test(q)) return "contact";
  return null;
}

export default function Hero() {
  const [callActive, setCallActive] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [callStatus, setCallStatus] = useState("Ready to connect");
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeVideoLayer, setActiveVideoLayer] = useState(0);
  const [currentVideo, setCurrentVideo] = useState("listening.mp4");
  const [greetingPending, setGreetingPending] = useState(false);

  const recognitionRef = useRef(null);
  const historyRef = useRef([]);
  const callActiveRef = useRef(false);
  const endingRef = useRef(false);
  const videoRefs = [useRef(null), useRef(null)];
  const activeLayerRef = useRef(0);
  const ttsAudioRef = useRef(null);
  const ttsUrlRef = useRef(null);
  const ttsAbortRef = useRef(null);
  const chatAbortRef = useRef(null);
  const speechIdRef = useRef(0);
  const chatIdRef = useRef(0);
  const closeCallRef = useRef(null);

  const [showComingSoon, setShowComingSoon] = useState(false);

  const cleanupTTS = useCallback(() => {
    speechIdRef.current += 1;
    ttsAbortRef.current?.abort();
    ttsAbortRef.current = null;
    const audio = ttsAudioRef.current;
    ttsAudioRef.current = null;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    if (ttsUrlRef.current) {
      URL.revokeObjectURL(ttsUrlRef.current);
      ttsUrlRef.current = null;
    }
    setSpeaking(false);
  }, []);

  const playVideo = useCallback((filename, { loop = false, onEnded } = {}) => {
    const nextLayer = activeLayerRef.current === 0 ? 1 : 0;
    const nextVideo = videoRefs[nextLayer].current;
    const oldVideo = videoRefs[activeLayerRef.current].current;
    if (!nextVideo) return;

    nextVideo.onended = null;
    nextVideo.onerror = null;
    nextVideo.pause();
    nextVideo.loop = loop;
    nextVideo.muted = false;
    nextVideo.src = `${VIDEO_BASE}${filename}`;
    nextVideo.load();

    const reveal = async () => {
      nextVideo.oncanplay = null;
      try {
        await nextVideo.play();
        activeLayerRef.current = nextLayer;
        setActiveVideoLayer(nextLayer);
        setCurrentVideo(filename);
        if (oldVideo && oldVideo !== nextVideo) {
          oldVideo.onended = null;
          oldVideo.pause();
          oldVideo.currentTime = 0;
        }
        nextVideo.onended = () => {
          if (onEnded) onEnded();
        };
      } catch (error) {
        console.error(`[Portfolio video] Could not play ${filename}:`, error);
      }
    };

    nextVideo.oncanplay = reveal;
    if (nextVideo.readyState >= 3) void reveal();
  }, []);

  const closeCall = useCallback(() => {
    endingRef.current = false;
    callActiveRef.current = false;
    videoRefs.forEach((ref) => {
      const video = ref.current;
      if (video) {
        video.onended = null;
        video.oncanplay = null;
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
    });
    setCallActive(false);
    setCallStatus("Call ended");
  }, []);
  closeCallRef.current = closeCall;

  const speak = useCallback(
    async (text) => {
      if (!voiceEnabled || !callActiveRef.current || endingRef.current) return;
      cleanupTTS();
      const id = speechIdRef.current;
      const controller = new AbortController();
      ttsAbortRef.current = controller;
      let localUrl = null;

      try {
        setSpeaking(true);
        setCallStatus("AI is speaking...");
        const response = await fetch(`${API_BASE}/api/tts`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("TTS request failed");
        const blob = await response.blob();
        if (
          id !== speechIdRef.current ||
          !callActiveRef.current ||
          endingRef.current ||
          !voiceEnabled
        )
          return;

        localUrl = URL.createObjectURL(blob);
        ttsUrlRef.current = localUrl;
        const audio = new Audio(localUrl);
        ttsAudioRef.current = audio;
        audio.onended = () => {
          if (id !== speechIdRef.current) return;
          ttsAudioRef.current = null;
          setSpeaking(false);
          if (callActiveRef.current && !endingRef.current) {
            setCallStatus("Call connected");
            playVideo("listening.mp4", { loop: true });
          }
          if (ttsUrlRef.current === localUrl) {
            URL.revokeObjectURL(localUrl);
            ttsUrlRef.current = null;
          }
        };
        audio.onerror = () => {
          if (id !== speechIdRef.current) return;
          ttsAudioRef.current = null;
          setSpeaking(false);
          setCallStatus("Speech unavailable");
        };
        await audio.play();
      } catch (error) {
        if (error.name !== "AbortError" && id === speechIdRef.current) {
          setCallStatus("Speech unavailable");
          setSpeaking(false);
        }
      } finally {
        if (id === speechIdRef.current) ttsAbortRef.current = null;
      }
    },
    [voiceEnabled, cleanupTTS, playVideo],
  );

  const askQuestion = async (question) => {
    const trimmed = question.trim();
    if (!trimmed || loading || !callActiveRef.current || endingRef.current)
      return;

    cleanupTTS();
    setLoading(true);
    setCallStatus("AI is thinking...");
    playVideo("thinking.mp4", { loop: true });

    const answerVideoKey = getAnswerVideoKey(trimmed);
    const answerFilename = answerVideoKey ? VIDEO_FILES[answerVideoKey] : null;

    chatAbortRef.current?.abort();
    const controller = new AbortController();
    chatAbortRef.current = controller;
    const requestId = ++chatIdRef.current;

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history: historyRef.current }),
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || `AI request failed (${response.status})`);
      if (
        requestId !== chatIdRef.current ||
        !callActiveRef.current ||
        endingRef.current
      )
        return;

      const answer = data.reply;
      historyRef.current = [
        ...historyRef.current,
        { role: "user", text: trimmed },
        { role: "model", text: answer },
      ].slice(-20);

      setLoading(false);
      chatAbortRef.current = null;

      if (answerFilename) {
        let clipAvailable = false;
        try {
          const clipCheck = await fetch(`${VIDEO_BASE}${answerFilename}`, {
            method: "HEAD",
          });
          clipAvailable = clipCheck.ok;
        } catch {}

        if (clipAvailable && callActiveRef.current && !endingRef.current) {
          setCallStatus(`Playing ${answerFilename}...`);
          playVideo(answerFilename, {
            loop: false,
            onEnded: () => {
              if (callActiveRef.current && !endingRef.current) {
                setCallStatus("Call connected");
                playVideo("listening.mp4", { loop: true });
              }
            },
          });
        } else {
          playVideo("listening.mp4", { loop: true });
          void speak(answer);
        }
      } else {
        playVideo("listening.mp4", { loop: true });
        void speak(answer);
      }
    } catch (error) {
      if (error.name !== "AbortError" && requestId === chatIdRef.current) {
        setCallStatus("AI temporarily unavailable");
        setLoading(false);
        if (callActiveRef.current && !endingRef.current)
          playVideo("listening.mp4", { loop: true });
      }
    } finally {
      if (requestId === chatIdRef.current) {
        setLoading(false);
        chatAbortRef.current = null;
      }
    }
  };

  const startCall = () => {
    cleanupTTS();
    chatAbortRef.current?.abort();
    chatIdRef.current += 1;
    historyRef.current = [];
    endingRef.current = false;
    callActiveRef.current = true;
    setCallActive(true);
    setListening(false);
    setLoading(false);
    setCallStatus("Connecting...");
    setGreetingPending(true);
  };

  useEffect(() => {
    if (!callActive || !greetingPending) return;
    setGreetingPending(false);
    playVideo("greeting.mp4", {
      loop: false,
      onEnded: () => {
        if (callActiveRef.current && !endingRef.current) {
          setCallStatus("Call connected");
          playVideo("listening.mp4", { loop: true });
        }
      },
    });
  }, [callActive, greetingPending, playVideo]);

  const endCall = () => {
    if (!callActiveRef.current || endingRef.current) return;
    endingRef.current = true;
    callActiveRef.current = false;
    chatIdRef.current += 1;
    chatAbortRef.current?.abort();
    chatAbortRef.current = null;
    cleanupTTS();
    recognitionRef.current?.abort?.();
    recognitionRef.current?.stop?.();
    recognitionRef.current = null;
    historyRef.current = [];
    setListening(false);
    setLoading(false);
    setCallStatus("Goodbye...");
    playVideo("goodbye.mp4", {
      loop: false,
      onEnded: () => closeCallRef.current?.(),
    });
    window.setTimeout(() => closeCallRef.current?.(), 7000);
  };

  const toggleVoice = () => {
    if (voiceEnabled) cleanupTTS();
    setVoiceEnabled((enabled) => !enabled);
  };

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setCallStatus("Voice input unavailable. Please type your question.");
      return;
    }
    if (!callActiveRef.current || endingRef.current || loading) return;
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    cleanupTTS();
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.onstart = () => {
      setListening(true);
      setCallStatus("Listening to your question...");
      playVideo("listening.mp4", { loop: true });
    };
    recognition.onresult = (event) => {
      const question = event.results?.[0]?.[0]?.transcript;
      if (question) void askQuestion(question);
    };
    recognition.onerror = (event) => {
      setListening(false);
      setCallStatus(
        event.error === "not-allowed"
          ? "Microphone permission denied"
          : "Voice input failed. Try again.",
      );
    };
    recognition.onend = () => {
      setListening(false);
      if (callActiveRef.current && !endingRef.current) {
        setCallStatus((current) =>
          current === "Listening to your question..."
            ? "Call connected"
            : current,
        );
      }
    };
    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setListening(false);
      setCallStatus("Please try the microphone again");
    }
  };

  useEffect(
    () => () => {
      callActiveRef.current = false;
      endingRef.current = true;
      chatAbortRef.current?.abort();
      ttsAbortRef.current?.abort();
      recognitionRef.current?.abort?.();
      recognitionRef.current?.stop?.();
      videoRefs.forEach((ref) => {
        const video = ref.current;
        if (video) {
          video.onended = null;
          video.oncanplay = null;
          video.pause();
          video.removeAttribute("src");
          video.load();
        }
      });
      if (ttsUrlRef.current) URL.revokeObjectURL(ttsUrlRef.current);
    },
    [],
  );

  const submitQuestion = (event) => {
    event.preventDefault();
    if (!inputText.trim() || loading || !callActiveRef.current) return;
    const question = inputText;
    setInputText("");
    void askQuestion(question);
  };

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#020712] pt-24 pb-10 sm:pt-28 sm:pb-12 md:pt-32 lg:flex lg:min-h-screen lg:items-center lg:py-20 xl:py-16"
    >
      {/* DEEP BLACK-NAVY BACKGROUND & ELECTRIC BLUE AMBIENT LIGHTS */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(0,162,255,0.22),transparent_42%),radial-gradient(circle_at_18%_78%,rgba(14,116,244,0.18),transparent_40%),radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.12),transparent_35%)]" />

      {/* DIAGONAL FUTURISTIC LIGHT STREAKS (Matches Reference Image) */}
      <div className="pointer-events-none absolute -bottom-24 right-[12%] h-[420px] w-[140px] rotate-[32deg] bg-gradient-to-t from-blue-600/30 via-cyan-400/15 to-transparent blur-2xl" />
      <div className="pointer-events-none absolute -top-20 right-[-4%] h-[460px] w-[180px] rotate-[32deg] bg-gradient-to-b from-blue-500/25 via-cyan-400/10 to-transparent blur-2xl" />

      {/* FLOATING CYAN PARTICLE DOTS */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(#38bdf8 1px, transparent 1px), radial-gradient(#0284c7 1px, transparent 1px)",
          backgroundSize: "90px 90px",
          backgroundPosition: "0 0, 45px 45px",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl min-w-0 grid-cols-1 items-center gap-10 px-5 sm:gap-12 sm:px-8 md:px-10 lg:grid-cols-12 lg:gap-8 lg:px-8 xl:gap-10">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="order-2 min-w-0 w-full lg:order-1 lg:col-span-7"
        >
          {/* Top Pill Badge */}
          <div className="mb-6 hidden items-center gap-2.5 rounded-full border border-cyan-400/30 bg-[#061326]/90 px-4 py-1.5 text-xs font-medium tracking-wide text-slate-200 shadow-[0_0_25px_rgba(34,211,238,0.18)] sm:text-sm lg:inline-flex">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
            B.Tech ECE <span className="text-slate-500">|</span> NIT Patna
          </div>

          {/* Main Heading */}
          <h1 className="text-center text-[2.65rem] leading-[1.08] font-extrabold tracking-tight text-white min-[380px]:text-5xl sm:text-6xl lg:text-left xl:text-[68px] xl:leading-[1.08]">
            Hi, I&apos;m
            <span className="mt-1 flex items-center justify-center lg:justify-start">
              <span>Ayush&nbsp;</span>
              <span className="bg-gradient-to-r from-[#00E5FF] via-[#00B4FF] to-[#0077FF] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(0,180,255,0.28)]">
                Kumar
              </span>
              <span className="ml-2 inline-block h-10 w-[3px] animate-pulse bg-slate-400/80 sm:h-14" />
            </span>
          </h1>

          {/* Subtitle */}
          <h2 className="mt-4 text-lg font-semibold leading-snug text-slate-100 min-[380px]:text-xl sm:text-2xl">
            Tech Enthusiast &amp;{" "}
            <span className="text-[#00C8FF]">Problem Solver</span>
          </h2>

          {/* Description */}
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
            Turning ideas into impactful digital experiences with code,
            creativity, and curiosity. A 2025 NIT Patna graduate building modern
            software solutions.
          </p>

          {/* CTA Pill Buttons */}
          <div className="mt-7 flex w-full flex-col items-stretch gap-3 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center sm:mt-8 sm:gap-4">
            <button
              type="button"
              onClick={() => setShowComingSoon(true)}
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#00B4FF] via-[#0088FF] to-[#0055FF] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_32px_rgba(0,145,255,0.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_45px_rgba(0,180,255,0.75)] min-[420px]:w-auto min-[420px]:px-7 sm:py-3.5"
            >
              <Video size={18} />
              Start Video Call
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

            <a
              href="#contact"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full border border-[#00B4FF]/45 bg-[#051124]/85 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(0,145,255,0.15)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#00E5FF] hover:bg-[#00B4FF]/15 min-[420px]:w-auto min-[420px]:px-7 sm:py-3.5"
            >
              <Mail size={17} className="text-[#00C8FF]" />
              Contact Me
              <ArrowRight
                size={17}
                className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-white"
              />
            </a>
          </div>

          {/* Bottom 3 Feature Highlights */}
          <div className="mt-9 grid max-w-lg grid-cols-1 gap-3 border-t border-white/10 pt-5 min-[420px]:grid-cols-3 min-[420px]:gap-2 sm:mt-12 sm:gap-4 sm:pt-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00B4FF]/15 text-[#00C8FF] shadow-[0_0_12px_rgba(0,180,255,0.25)]">
                <Code2 size={16} />
              </div>
              <span className="text-xs font-medium leading-tight text-slate-300">
                Full-Stack
                <br />
                Development
              </span>
            </div>

            <div className="flex min-w-0 items-center gap-2.5 min-[420px]:border-l min-[420px]:border-white/10 min-[420px]:pl-2 sm:pl-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0088FF]/15 text-[#38BDF8] shadow-[0_0_12px_rgba(0,136,255,0.25)]">
                <Zap size={16} />
              </div>
              <span className="text-xs font-medium leading-tight text-slate-300">
                Problem
                <br />
                Solving
              </span>
            </div>

            <div className="flex min-w-0 items-center gap-2.5 min-[420px]:border-l min-[420px]:border-white/10 min-[420px]:pl-2 sm:pl-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00E5FF]/15 text-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.25)]">
                <Rocket size={16} />
              </div>
              <span className="text-xs font-medium leading-tight text-slate-300">
                Always
                <br />
                Learning
              </span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN - PORTRAIT WITH INTENSE NEON BLUE RIM LIGHT & ARC RING */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="order-1 relative mx-auto flex w-full min-w-0 max-w-[220px] items-center justify-center sm:max-w-[260px] md:max-w-[290px] lg:order-2 lg:col-span-5 lg:max-w-none lg:items-end"
        >
          {/* Top-right decorative dot grid */}
          <div
            className="pointer-events-none absolute -top-4 right-2 z-20 hidden h-28 w-32 opacity-65 lg:block"
            style={{
              backgroundImage:
                "radial-gradient(#38bdf8 1.6px, transparent 1.6px)",
              backgroundSize: "12px 12px",
            }}
          />

          {/* Glowing Electric Blue Arc Ring Behind Portrait */}
          <svg
            viewBox="0 0 420 420"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 min-[380px]:h-[300px] min-[380px]:w-[300px] sm:h-[360px] sm:w-[360px] lg:h-[400px] lg:w-[400px]"
            fill="none"
          >
            <defs>
              <linearGradient
                id="neonArcGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#0080FF" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.1" />
              </linearGradient>
              <filter id="arcGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {/* Outer subtle ring */}
            <circle
              cx="210"
              cy="210"
              r="188"
              stroke="#00A2FF"
              strokeOpacity="0.18"
              strokeWidth="1.5"
            />
            {/* Main glowing neon blue ring */}
            <circle
              cx="210"
              cy="210"
              r="164"
              stroke="url(#neonArcGrad)"
              strokeWidth="3.5"
              strokeDasharray="760 220"
              strokeLinecap="round"
              filter="url(#arcGlow)"
            />
          </svg>

          {/* Intense Electric Blue Radial Backlight */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0095FF]/30 blur-[70px] min-[380px]:h-64 min-[380px]:w-64 sm:h-80 sm:w-80 sm:blur-[85px]" />

          {/* Portrait with Strong Cyan-Blue Rim Glow + Smooth Bottom Fade */}
          {/* Transparent Portrait Image with Intense Electric Blue Rim Glow + Smooth Bottom Fade */}
          <div className="relative z-10 aspect-square w-full overflow-hidden rounded-full border border-cyan-300/50 bg-gradient-to-br from-[#08264a] via-[#061326] to-[#020712] shadow-[0_0_28px_rgba(0,170,255,0.35)] sm:max-w-[260px] md:max-w-[290px] lg:aspect-auto lg:w-full lg:max-w-[500px] lg:translate-y-4 lg:scale-[1.08] lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:shadow-none xl:max-w-[560px]">
            <img
              src="/images/ayush-avatar.png"
              alt="Ayush Kumar"
              className="absolute bottom-0 left-1/2 h-full w-full -translate-x-1/2 object-cover object-top lg:relative lg:left-auto lg:h-auto lg:w-full lg:translate-x-0 lg:object-contain lg:object-bottom"
              style={{
                filter:
                  "drop-shadow(0 0 8px rgba(0, 210, 255, 0.85)) drop-shadow(0 0 24px rgba(0, 120, 255, 0.65))",
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* VIDEO CALL MODAL
       */}

      {/* COMING SOON POPUP */}
      <AnimatePresence>
        {showComingSoon && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowComingSoon(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 25 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-cyan-400/20 bg-[#071426] p-7 text-center shadow-[0_0_60px_rgba(0,145,255,0.2)] sm:p-9"
            >
              {/* Background Glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/15 blur-[70px]" />
              <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-blue-600/15 blur-[70px]" />

              {/* Close Button */}
              <button
                onClick={() => setShowComingSoon(false)}
                className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close popup"
              >
                <X size={20} />
              </button>

              {/* Icon */}
              <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 shadow-[0_0_30px_rgba(0,180,255,0.15)]">
                <Video size={36} className="text-cyan-300" />
                <span className="absolute -right-2 -top-2 h-4 w-4 animate-pulse rounded-full border-2 border-[#071426] bg-emerald-400" />
              </div>

              {/* Content */}
              <div className="relative">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-cyan-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                  CURRENTLY IN DEVELOPMENT
                </span>

                <h2 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Something Exciting
                  <span className="mt-1 block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
                    Is Coming!
                  </span>
                </h2>

                <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-slate-400 sm:text-base">
                  I'm working on an interactive AI-powered video assistant to
                  make my portfolio experience more engaging.
                </p>

                <div className="mt-6 flex items-center justify-center gap-2 text-sm text-emerald-400">
                  <Zap size={16} />
                  <span>Stay tuned for something special!</span>
                </div>

                <button
                  onClick={() => setShowComingSoon(false)}
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-blue-500/40"
                >
                  Back to Portfolio
                  <ArrowRight size={17} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
