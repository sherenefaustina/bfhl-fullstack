import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex justify-between items-center px-10 py-4 bg-purple-100/70 backdrop-blur-lg shadow-md border-b border-purple-200"
    >
      <h1 className="text-2xl font-bold text-purple-700">
        🚀 BFHL Analyzer
      </h1>

      <p className="text-gray-700 font-medium">
        Full Stack Challenge
      </p>
    </motion.div>
  );
};

export default Navbar;