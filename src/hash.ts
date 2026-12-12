import md5 from 'crypto-js/md5.js'
import sha1 from 'crypto-js/sha1.js'
import sha224 from 'crypto-js/sha224.js'
import sha256 from 'crypto-js/sha256.js'
import sha512 from 'crypto-js/sha512.js'

const hashes = { md5, sha1, sha224, sha256, sha512 }
export type HashMethod = keyof typeof hashes

export function digest(input: string, method: HashMethod, uppercase: boolean): string {
  if (!input) return ''
  const value = hashes[method](input).toString()
  return '0x' + (uppercase ? value.toUpperCase() : value)
}
