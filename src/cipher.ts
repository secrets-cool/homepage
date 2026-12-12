const encoder = new TextEncoder()
export type CipherMode = 'encrypt' | 'decrypt'

// Preserve main's key encoding, including zero padding and whole UTF-8 characters.
export function keyBytes(key: string) {
  const bytes = new Uint8Array(16)
  encoder.encodeInto(key, bytes)
  return bytes
}

export async function cipher(mode: CipherMode, input: string, key: string): Promise<string> {
  const aes = await crypto.subtle.importKey('raw', keyBytes(key), 'AES-CBC', false, [mode])
  if (mode === 'encrypt') {
    const iv = crypto.getRandomValues(new Uint8Array(16))
    const data = await crypto.subtle.encrypt({ name: 'AES-CBC', iv }, aes, encoder.encode(input))
    const bytes = new Uint8Array(16 + data.byteLength)
    bytes.set(iv)
    bytes.set(new Uint8Array(data), 16)
    let binary = ''
    for (const byte of bytes) binary += String.fromCharCode(byte)
    return btoa(binary)
  }

  const bytes = Uint8Array.from(atob(input), char => char.charCodeAt(0))
  const data = await crypto.subtle.decrypt(
    { name: 'AES-CBC', iv: bytes.subarray(0, 16) }, aes, bytes.subarray(16)
  )
  return new TextDecoder('utf-8', { fatal: true }).decode(data)
}
