import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import ResultDisplay from "./ResultDisplay";

const InputBox = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!input.trim()) {
      toast.error("Please enter input!");
      return;
    }

    try {
      setLoading(true);
      toast.loading("Processing...");

      const inputArray = input.split(",");

      const res = await fetch("https://bfhl-backend-qqhk.onrender.com/bfhl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ data: inputArray })
      });

      const data = await res.json();

      toast.dismiss();
      toast.success("Success!");

      setResult(data);
    } catch (err) {
      toast.dismiss();
      toast.error("Backend error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center mt-16">
      <motion.div
  initial={{ scale: 0.9, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
 className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-xl w-[420px] border border-gray-200"
>
  <textarea
   className="w-full h-28 p-3 rounded-lg bg-white text-gray-800 outline-none border border-gray-400 focus:ring-2 focus:ring-purple-500"
    placeholder="Enter: A->B, B->C"
    onChange={(e) => setInput(e.target.value)}
  />

  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={handleSubmit}
    className="mt-4 w-full py-2 rounded-lg font-semibold text-white 
               bg-gradient-to-r from-purple-500 to-pink-500 
               shadow-lg hover:shadow-purple-400/50 transition-all"
  >
    {loading ? "Processing..." : "Analyze ✨"}
  </motion.button>
</motion.div>

      {result && <ResultDisplay result={result} />}
    </div>
  );
};

export default InputBox;