export function buildGraph(data) {
  const valid = [];
  const invalid_entries = [];
  const duplicate_edges = [];

  const seen = new Set();

  // ✅ VALIDATION
  data.forEach((item) => {
    const str = item.trim();

    if (!/^[A-Z]->[A-Z]$/.test(str) || str[0] === str[3]) {
      invalid_entries.push(item);
      return;
    }

    if (seen.has(str)) {
      if (!duplicate_edges.includes(str)) {
        duplicate_edges.push(str);
      }
      return;
    }

    seen.add(str);
    valid.push(str);
  });

  // ✅ BUILD GRAPH
  const graph = {};
  const childSet = new Set();

  valid.forEach((edge) => {
    const [parent, child] = edge.split("->");

    if (!graph[parent]) graph[parent] = [];
    graph[parent].push(child);

    childSet.add(child);
  });

  const nodes = new Set([...Object.keys(graph), ...childSet]);

  const roots = [...nodes].filter((n) => !childSet.has(n));

  const hierarchies = [];
  let total_trees = 0;
  let total_cycles = 0;
  let maxDepth = 0;
  let largest_tree_root = "";

  // ✅ DFS (for tree + cycle detection)
  function dfs(node, stack) {
    if (stack.has(node)) return { cycle: true };

    stack.add(node);

    const children = graph[node] || [];
    let subtree = {};
    let maxChildDepth = 0;

    for (let child of children) {
      const res = dfs(child, stack);

      if (res.cycle) return { cycle: true };

      subtree[child] = res.tree;
      maxChildDepth = Math.max(maxChildDepth, res.depth);
    }

    stack.delete(node);

    return {
      tree: subtree,
      depth: maxChildDepth + 1
    };
  }

  // ✅ FIND FULL COMPONENT (important for grouping)
  function getComponent(start) {
    const comp = new Set();

    function traverse(node) {
      if (comp.has(node)) return;
      comp.add(node);

      const children = graph[node] || [];
      children.forEach(traverse);

      // also check reverse edges
      Object.keys(graph).forEach((parent) => {
        if (graph[parent].includes(node)) {
          traverse(parent);
        }
      });
    }

    traverse(start);
    return comp;
  }

  const visitedGlobal = new Set();

  // ✅ PROCESS ROOT TREES
  roots.forEach((root) => {
    if (visitedGlobal.has(root)) return;

    const result = dfs(root, new Set());
    const component = getComponent(root);

    if (result.cycle) {
      total_cycles++;
      const smallest = [...component].sort()[0];

      hierarchies.push({
        root: smallest,
        tree: {},
        has_cycle: true
      });
    } else {
      total_trees++;

      if (
        result.depth > maxDepth ||
        (result.depth === maxDepth && root < largest_tree_root)
      ) {
        maxDepth = result.depth;
        largest_tree_root = root;
      }

      hierarchies.push({
        root,
        tree: { [root]: result.tree },
        depth: result.depth
      });
    }

    component.forEach((n) => visitedGlobal.add(n));
  });

  // ✅ PROCESS REMAINING COMPONENTS (cycles / disconnected)
  nodes.forEach((node) => {
    if (visitedGlobal.has(node)) return;

    const component = getComponent(node);
    const smallest = [...component].sort()[0];

    const result = dfs(smallest, new Set());

    if (result.cycle) {
      total_cycles++;

      hierarchies.push({
        root: smallest,
        tree: {},
        has_cycle: true
      });
    } else {
      total_trees++;

      if (
        result.depth > maxDepth ||
        (result.depth === maxDepth && smallest < largest_tree_root)
      ) {
        maxDepth = result.depth;
        largest_tree_root = smallest;
      }

      hierarchies.push({
        root: smallest,
        tree: { [smallest]: result.tree },
        depth: result.depth
      });
    }

    component.forEach((n) => visitedGlobal.add(n));
  });

  return {
    hierarchies,
    invalid_entries,
    duplicate_edges,
    summary: {
      total_trees,
      total_cycles,
      largest_tree_root
    }
  };
}