import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-xl"
      >
        <h1 className="text-6xl font-extrabold mb-6">
          NeuroCalc X
        </h1>
        <p className="text-white/70 mb-8">
          An AI-powered calculator that understands language, voice, and intent.
        </p>
        <Link
          to="/app"
          className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 font-semibold"
        >
          Launch App
        </Link>
      </motion.div>
    </div>
  );
}
