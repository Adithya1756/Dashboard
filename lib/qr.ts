export function createHashedQRPayload(classId: string): string {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substr(2, 9)
  return `valid_${classId}_${timestamp}_${random}`
}

export function generateFakePayload(): string {
  return `fake_${Math.random().toString(36).substr(2, 9)}`
}