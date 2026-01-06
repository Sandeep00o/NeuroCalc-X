import { useState, useEffect } from "react";
import { motion, useMotionValue } from "framer-motion";

/* ---------- LOCAL NLP ---------- */
function localCalc(input) {
  input = input.toLowerCase();
  const nums = input.match(/\d+/g)?.map(Number);
  if (!nums) return "Invalid input";

  if (input.includes("add")) return nums.reduce((a, b) => a + b);
  if (input.includes("subtract")) return nums[0] - nums[1];
  if (input.includes("multiply")) return nums.reduce((a, b) => a * b);
  if (input.includes("divide")) return nums[0] / nums[1];
  if (input.includes("square root")) return Math.sqrt(nums[0]);

  return "Cannot parse locally";
}

/* ---------- COMPONENT ---------- */
export default function Calculator() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);

  /* Cursor spotlight */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  /* Hybrid solve */
  const solve = async () => {
    let output;

    if (query.length < 20 && !query.includes("explain")) {
      output = localCalc(query);
    } else {
      const res = await fetch("http://localhost:3001/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, mode: "cloud" }),
      });
      const data = await res.json();
      output = data.result;
    }

    setResult(output);
    setHistory([{ q: query, r: output }, ...history]);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">

      {/* Cursor spotlight */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `radial-gradient(600px at ${mouseX}px ${mouseY}px, rgba(168,85,247,0.22), transparent 80%)`,
        }}
      />

      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]" />

      <div className="relative z-10 flex items-center justify-center min-h-screen gap-10 px-10">

        {/* MAIN GLASS CARD */}
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-[460px] rounded-[32px] bg-white/10 backdrop-blur-2xl border border-white/20
                     shadow-[0_0_120px_rgba(168,85,247,0.45)] p-10"
        >
          <h1 className="text-5xl font-extrabold text-center tracking-wide mb-2">
            NeuroCalc<span className="text-purple-400"> X</span>
          </h1>

          <p className="text-center text-sm text-white/60 mb-8">
            AI-Enhanced Natural Language Calculator
          </p>

          <input
            className="w-full px-6 py-4 rounded-2xl bg-black/50 border border-white/20
                       placeholder-white/40 text-lg outline-none
                       focus:ring-2 focus:ring-purple-500 transition"
            placeholder="Try: explain 25 + 17"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={solve}
            className="w-full mt-6 py-4 rounded-2xl bg-gradient-to-r
                       from-purple-500 via-pink-500 to-purple-600
                       text-lg font-semibold shadow-xl"
          >
            Compute
          </motion.button>

          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="mt-8 text-center"
            >
              <p className="text-sm text-white/60">Result</p>
              <p className="text-4xl font-bold text-purple-300 mt-2">
                {result}
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* HISTORY PANEL */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="hidden md:block w-[340px] h-[480px]
                     rounded-3xl bg-white/5 backdrop-blur-xl
                     border border-white/10 p-6 overflow-y-auto"
        >
          <h2 className="text-lg font-semibold mb-4">History</h2>

          {history.length === 0 && (
            <p className="text-white/40 text-sm">No calculations yet.</p>
          )}

          {history.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-3 p-3 rounded-xl bg-black/40 border border-white/10"
            >
              <p className="text-sm text-white/80">{item.q}</p>
              <p className="text-purple-300 font-semibold">{item.r}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
