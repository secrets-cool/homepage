import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { password, maxLength } from '../src/password.ts'
import { digest } from '../src/hash.ts'
import { cipher, keyBytes } from '../src/cipher.ts'
import { systemLanguage } from '../src/i18n.ts'

test('password defaults and special character handling match main', () => {
  assert.equal(password('', 'md5', 'base64', 'none', 10), '')
  assert.equal(password('test', 'md5', 'base64', 'none', 10), 'CY9rzUYh03')
  assert.equal(password('test', 'md5', 'base64', 'none', 24), 'CY9rzUYh03PK3k6DJie09g==')
  assert.equal(password('密语github', 'sha256', 'base64', 'none', 16), 'oD4+bnoho4kA+f9w')
  assert.equal(password('密语github', 'sha256', 'base64', 'filter', 16), 'oD4bnoho4kAf9whw')
  assert.equal(password('密语github', 'sha256', 'base64', 'multiround', 16), 'WpM2yuN8YzaZiosW')
  assert.equal(password('test', 'sha256', 'hex', 'none', 16), '9f86d081884c7d65')
})

test('length limits exclude impossible Base64 rehashes', () => {
  assert.equal(maxLength('md5', 'base64', 'multiround'), 22)
  assert.equal(maxLength('sha256', 'base64', 'multiround'), 43)
  assert.equal(maxLength('sha256', 'hex', 'none'), 64)
  for (const length of [-1, 0, 1.5, 23, NaN]) {
    assert.throws(() => password('secret', 'md5', 'base64', 'multiround', length), RangeError)
  }
})

test('all digests retain the lowercase 0x prefix and exact UTF-8 input', () => {
  const text = '  example\n示例🔑 '
  for (const method of ['md5', 'sha1', 'sha224', 'sha256', 'sha512'] as const) {
    const expected = createHash(method).update(text).digest('hex')
    assert.equal(digest(text, method, false), '0x' + expected)
    assert.equal(digest(text, method, true), '0x' + expected.toUpperCase())
    assert.equal(digest('', method, false), '')
  }
})

test('decrypts the legacy IV-prefixed AES-CBC format', async () => {
  const encoded = 'MTIzNDU2NzgxMjM0NTY3OHiaSqHM3xsrPAcNXF25OjCbepGWh5uq9QeJGuZ3ya0p'
  assert.equal(await cipher('decrypt', encoded, '测试密钥test'), '旧版密文👋')
  assert.deepEqual(keyBytes('123456789012345中'), keyBytes('123456789012345'))
  await assert.rejects(cipher('decrypt', '!!!', 'key'))
  await assert.rejects(cipher('decrypt', encoded, 'wrong key'))
})

test('each encryption uses a fresh IV and preserves whitespace and Unicode', async () => {
  const text = ' 中文\nhello 🔑 '
  const key = '🗝️密钥'
  const encrypted = await cipher('encrypt', text, key)
  assert.notEqual(encrypted, await cipher('encrypt', text, key))
  assert.equal(await cipher('decrypt', encrypted, key), text)
})

test('only Simplified Chinese locales select Chinese', () => {
  for (const locale of ['zh-CN', 'zh-SG', 'zh-Hans', 'zh-Hans-HK']) {
    assert.equal(systemLanguage(locale), 'zh-CN')
  }
  for (const locale of ['en', 'fr-FR', 'zh-TW', 'zh-HK', 'zh-MO', 'zh-Hant-CN', 'invalid_locale']) {
    assert.equal(systemLanguage(locale), 'en')
  }
})
