import { ref } from 'vue'

// Global permissions state
const permissions = ref<string[]>([])

export function usePermission() {
  // Check single permission
  const can = (permission: string): boolean => {
    return permissions.value.includes(permission)
  }

  // Check if has ANY permission from list
  const canAny = (list: string[]): boolean => {
    return list.some(p => permissions.value.includes(p))
  }

  // Check if has ALL permissions from list
  const canAll = (list: string[]): boolean => {
    return list.every(p => permissions.value.includes(p))
  }

  // Set permissions (call this after login)
  const setPermissions = (perms: string[]) => {
    permissions.value = perms
  }

  return {
    can,
    canAny,
    canAll,
    setPermissions
  }
}