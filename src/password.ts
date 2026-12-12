import md5 from 'crypto-js/md5.js'
import sha256 from 'crypto-js/sha256.js'
import base64 from 'crypto-js/enc-base64.js'
import hex from 'crypto-js/enc-hex.js'

const hashes = { md5, sha256 }
const encodings = { base64, hex }
export type PasswordHash = keyof typeof hashes
export type Format = keyof typeof encodings
export type Handling = 'none' | 'filter' | 'multiround'

export function maxLength(hash: PasswordHash, format: Format, process: Handling): number {
  const bytes = hash === 'md5' ? 16 : 32
  if (format === 'hex') return bytes * 2
  // Base64 padding can never pass the alphanumeric check.
  return process === 'none' ? 4 * Math.ceil(bytes / 3) : Math.ceil(bytes * 8 / 6)
}

export function password(
  input: string, hash: PasswordHash, format: Format, process: Handling, length: number
): string {
  if (!input) return ''
  if (!Number.isInteger(length) || length < 1 || length > maxLength(hash, format, process)) {
    throw new RangeError('Invalid length')
  }
  let value = input
  // As on main, each subsequent round hashes the truncated, encoded string.
  for (let round = 0; round < 256; round++) {
    value = hashes[hash](value).toString(encodings[format])
    if (process === 'filter') value = value.replace(/[+/=]/g, '')
    value = value.slice(0, length)
    if (process !== 'multiround' || /^[0-9A-Za-z]+$/.test(value)) return value
  }
  throw new Error('Cannot produce an alphanumeric password')
}
