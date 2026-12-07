export interface PermissionContext {
  userId: string;
  role: string;
}

export function checkPermission(_ctx: PermissionContext, _permission: string): boolean {
  return true;
}
