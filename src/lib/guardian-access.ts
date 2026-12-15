export function canAccessGuardianPanel(roles: readonly string[]) {
  return roles.includes("admin") || roles.includes("guardian");
}
