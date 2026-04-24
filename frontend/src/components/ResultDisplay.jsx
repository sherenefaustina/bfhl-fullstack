import { motion } from "framer-motion";
import TreeNode from "./TreeNode";

const ResultDisplay = ({ result }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="mt-12 w-[720px] bg-white/95 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-gray-300"
    >
      {/* Title */}
      <h2 className="text-2xl font-bold mb-6 text-purple-700 flex items-center gap-2">
        📊 Analysis Result
      </h2>

      {/* Hierarchies */}
      <div className="space-y-5">
        {result.hierarchies.map((h, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-white shadow-lg border border-gray-300 hover:shadow-xl transition-all"
          >
            {/* Root */}
            <p className="flex items-center gap-2 font-semibold text-lg text-pink-600 mb-2">
              🌿 <span>Root: {h.root}</span>
            </p>

            {/* Tree / Cycle */}
            {h.has_cycle ? (
              <p className="text-red-500 font-medium">
                🔁 Cycle Detected
              </p>
            ) : (
              <div className="mt-2">
                <TreeNode node={h.tree} />
              </div>
            )}

            {/* Depth */}
            {h.depth && (
              <p className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                📏 <span>Depth: {h.depth}</span>
              </p>
            )}
          </motion.div>
        ))}
      </div>

      {/* Summary Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 p-4 rounded-xl bg-gradient-to-r from-purple-200 to-pink-200 border border-purple-300"
      >
        <h3 className="font-semibold text-purple-700 mb-3 flex items-center gap-2">
          📌 Summary
        </h3>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-white rounded-lg p-3 shadow border border-gray-200">
            <p className="text-sm text-gray-500">Trees</p>
            <p className="font-bold text-purple-600 text-lg">
              {result.summary.total_trees}
            </p>
          </div>

          <div className="bg-white rounded-lg p-3 shadow border border-gray-200">
            <p className="text-sm text-gray-500">Cycles</p>
            <p className="font-bold text-red-500 text-lg">
              {result.summary.total_cycles}
            </p>
          </div>

          <div className="bg-white rounded-lg p-3 shadow border border-gray-200">
            <p className="text-sm text-gray-500">Largest Root</p>
            <p className="font-bold text-pink-500 text-lg">
              {result.summary.largest_tree_root || "-"}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ResultDisplay;