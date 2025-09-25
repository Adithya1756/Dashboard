export function createSecretHash(payload: string, secret: string) {
  const data = new TextEncoder().encode(payload + '::' + secret)
  // Lightweight non-crypto fallback: not secure, for demo only.
  let sum = 0
  for (let i = 0; i < data.length; i++) sum = (sum + data[i]) % 65536
  return `h${sum.toString(16).padStart(4,'0')}`
}


