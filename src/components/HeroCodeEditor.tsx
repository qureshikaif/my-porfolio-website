"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GLYPHS = [
  { char: "</>", top: "50%", left: "106%" },
  { char: "{ }", top: "94%", left: "-5%" },
  { char: "=>", top: "4%", left: "-3%" },
];

const RESPONSES: [RegExp, string][] = [
  [/^(hi|hello|hey|yo)$/i, "👋 Hey there! Type 'help' to see what I can do."],
  [/^help$/i, "📖 Try: whoami · skills · projects · hire-me"],
  [/^whoami$/i, "🕵️ A visitor with excellent taste in developers."],
  [
    /^skills?$/i,
    "⚡ React · Next.js · TypeScript · React Native — scroll down for the full list!",
  ],
  [/^projects?$/i, "🚀 9+ projects waiting below. Keep scrolling!"],
  [/^sudo (hire[\s-]?me|hire\(\))$/i, "🔓 Root access granted. Welcome aboard, boss!"],
  [/^sudo .+/i, "🚫 Nice try. This incident will be reported 😏"],
  [/^(hire[\s-]?me|hire\(\))$/i, "🎉 Excellent choice! → kaifqureshi.dev@gmail.com"],
  [/^(42|meaning of life)$/i, "🌌 That's the answer. Now try 'hire-me' 😄"],
  [/^(npm|yarn|pnpm|bun)( .*)?$/i, "📦 Installing… done in 0.002s (I'm fast like that)"],
  [/^(exit|quit|:q!?)$/i, "🚪 There's no escape from a good portfolio."],
];

/**
 * Interactive code editor pinned to the right side of the hero. Visitors
 * can type commands at the prompt and get playful popup replies.
 */
const HeroCodeEditor = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const popupTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [active, setActive] = useState(false);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [popup, setPopup] = useState<{ id: number; text: string } | null>(null);

  const showPopup = (text: string) => {
    if (popupTimer.current) clearTimeout(popupTimer.current);
    setPopup({ id: Date.now(), text });
    popupTimer.current = setTimeout(() => setPopup(null), 5000);
  };

  const run = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    if (/^(clear|cls)$/i.test(cmd)) {
      setHistory([]);
      setPopup(null);
      return;
    }

    setHistory((h) => [...h.slice(-1), cmd]);

    const echo = cmd.match(/^console\.log\((.+)\)$/i);
    if (echo) {
      showPopup(`🖨️ ${echo[1].replace(/^["'`]|["'`]$/g, "")}`);
      return;
    }

    const match = RESPONSES.find(([pattern]) => pattern.test(cmd));
    showPopup(
      match ? match[1] : `❌ SyntaxError: '${cmd.slice(0, 24)}' — try 'help'`
    );
  };

  return (
    <div className="floater-scene absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 lg:block xl:right-12">
      {/* idle bobbing — pauses while interacting */}
      <motion.div
        animate={active ? { y: 0 } : { y: [0, -12, 0] }}
        transition={
          active
            ? { duration: 0.4 }
            : { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        {/* holographic tilt — straightens when you interact */}
        <motion.div
          className="holo-layer relative"
          animate={{
            rotateY: active ? 0 : -12,
            rotateX: active ? 0 : 5,
          }}
          transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
          onHoverStart={() => setActive(true)}
          onHoverEnd={() => {
            if (document.activeElement !== inputRef.current) setActive(false);
          }}
        >
          {/* glow */}
          <div
            className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(168,85,247,0.3), rgba(34,211,238,0.12) 60%, transparent 75%)",
            }}
          />

          {/* orbiting glyphs */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ animation: "orbit-spin 18s linear infinite" }}
          >
            {GLYPHS.map((glyph) => (
              <span
                key={glyph.char}
                className="absolute font-mono text-base font-semibold text-cyan-300/80"
                style={{
                  top: glyph.top,
                  left: glyph.left,
                  animation: "orbit-spin-rev 18s linear infinite",
                  textShadow: "0 0 12px rgba(34,211,238,0.6)",
                }}
              >
                {glyph.char}
              </span>
            ))}
          </div>

          {/* popup reply */}
          <div className="absolute -top-5 left-1/2 z-30 -translate-x-1/2 -translate-y-full">
            <AnimatePresence>
              {popup && (
                <motion.div
                  key={popup.id}
                  initial={{ opacity: 0, y: 14, scale: 0.7 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.85 }}
                  transition={{ type: "spring", stiffness: 380, damping: 20 }}
                  className="relative w-max max-w-[300px] rounded-xl border border-cyan-400/40 bg-[#0c1519]/95 px-4 py-3 font-mono text-xs leading-relaxed text-gray-100 shadow-[0_0_30px_rgba(34,211,238,0.25)]"
                >
                  {popup.text}
                  <span className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-cyan-400/40 bg-[#0c1519]" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* the editor */}
          <div
            className="relative w-[22rem] cursor-text overflow-hidden rounded-xl border border-cyan-400/30 bg-[#0c1519]/95 shadow-[inset_0_0_40px_rgba(168,85,247,0.12)]"
            onClick={() => inputRef.current?.focus()}
            data-cursor="pointer"
          >
            {/* title bar */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
              <span className="ml-2 font-mono text-[10px] tracking-wider text-gray-400">
                portfolio.tsx — interactive
              </span>
            </div>

            {/* code body */}
            <div className="space-y-1 px-4 py-4 font-mono text-xs leading-6">
              <p>
                <span className="text-violet-400">const</span>{" "}
                <span className="text-cyan-300">developer</span>{" "}
                <span className="text-gray-500">=</span>{" "}
                <span className="text-gray-500">{"{"}</span>
              </p>
              <p className="pl-4">
                <span className="text-gray-300">name</span>
                <span className="text-gray-500">:</span>{" "}
                <span className="text-pink-400">{`"Kaif Qureshi"`}</span>
                <span className="text-gray-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-gray-300">stack</span>
                <span className="text-gray-500">:</span>{" "}
                <span className="text-gray-500">[</span>
                <span className="text-pink-400">{`"Next.js"`}</span>
                <span className="text-gray-500">,</span>{" "}
                <span className="text-pink-400">{`"React Native"`}</span>
                <span className="text-gray-500">],</span>
              </p>
              <p className="pl-4">
                <span className="text-gray-300">hireable</span>
                <span className="text-gray-500">:</span>{" "}
                <span className="text-cyan-300">true</span>
                <span className="text-gray-500">,</span>
              </p>
              <p>
                <span className="text-gray-500">{"};"}</span>
              </p>

              <p className="pt-2 text-gray-600">
                {`// psst — type 'help' and hit Enter ↓`}
              </p>

              {/* command history */}
              {history.map((cmd, i) => (
                <p key={`${cmd}-${i}`} className="truncate text-gray-500">
                  <span className="text-emerald-400">➜</span> {cmd}
                </p>
              ))}

              {/* prompt */}
              <div className="flex items-center gap-2 pt-1">
                <span className="text-emerald-400">➜</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={value}
                  spellCheck={false}
                  autoComplete="off"
                  aria-label="Playful terminal — type 'help'"
                  className="w-full bg-transparent font-mono text-xs text-cyan-100 caret-cyan-300 outline-none placeholder:text-gray-600"
                  placeholder="type a command…"
                  onChange={(e) => setValue(e.target.value)}
                  onFocus={() => setActive(true)}
                  onBlur={() => setActive(false)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      run(value);
                      setValue("");
                    }
                  }}
                />
              </div>
            </div>

            {/* holographic scan-line sheen */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(34,211,238,0.04) 4px)",
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroCodeEditor;
