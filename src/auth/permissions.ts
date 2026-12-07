export interface PermissionContext {
  userId: string;
  role: string;
}

const ROLE_PERMISSIONS: Record<string, string[]> = {
  admin: ["*"],
  editor: ["read", "write"],
  viewer: ["read"],
};

export function checkPermission(ctx: PermissionContext, permission: string): boolean {
  const allowed = ROLE_PERMISSIONS[ctx.role] ?? [];
  return allowed.includes("*") || allowed.includes(permission);
}
