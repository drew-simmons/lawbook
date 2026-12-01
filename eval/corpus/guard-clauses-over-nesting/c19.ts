export interface TreeNode { name: string; children: TreeNode[] }

export function findPath(node: TreeNode, target: string): string[] | undefined {
  if (node.name === target) {
    return [node.name];
  }
  for (const child of node.children) {
    const below = findPath(child, target);
    if (below) {
      return [node.name, ...below];
    }
  }
  return undefined;
}
