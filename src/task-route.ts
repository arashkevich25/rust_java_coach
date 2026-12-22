const taskRoutePattern = /^\/tasks?\/([^/]+)\/?$/

export function getTaskIdFromPath(pathname: string): string | null {
  const encodedId = taskRoutePattern.exec(pathname)?.[1]
  if (!encodedId) return null

  try {
    return decodeURIComponent(encodedId)
  } catch {
    return null
  }
}

export function getTaskPath(taskId: string): string {
  return `/task/${encodeURIComponent(taskId)}`
}
