const TreeNode = ({ node }) => {
  return (
    <ul className="ml-4 border-l-2 border-purple-500 pl-4">
      {Object.entries(node).map(([key, value]) => (
        <li key={key} className="mt-2">
          <span className="text-purple-700 font-semibold">
            {key}
          </span>
          {Object.keys(value).length > 0 && (
            <TreeNode node={value} />
          )}
        </li>
      ))}
    </ul>
  );
};

export default TreeNode;