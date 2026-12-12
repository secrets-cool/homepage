<script>
  import Result from './Result.svelte'
  import Secret from './Secret.svelte'
  import Icon from './Icon.svelte'
  import { cipher } from './cipher.js'
  let { t } = $props()
  let mode = $state('encrypt')
  let input = $state('')
  let key = $state('')
  let result = $state('')
  let failed = $state(false)
  const supported = !!window.crypto?.subtle
  const encoder = new TextEncoder()

  function switchMode(next) {
    if (mode === next) return
    if (result) input = result
    mode = next
  }

  $effect(() => {
    result = ''
    failed = false
    if (!supported || !input || !key) return
    let current = true
    cipher(mode, input, key).then(
      value => { if (current) result = value },
      () => { if (current) failed = true }
    )
    return () => current = false
  })
</script>

<div class="segments">
  {#each ['encrypt', 'decrypt'] as action}
    <button aria-pressed={mode === action} onclick={() => switchMode(action)}>
      <Icon name={action === 'encrypt' ? 'crypto' : 'password'} size={17} />{t[action]}
    </button>
  {/each}
</div>
<div>
  <label for="text">{mode === 'encrypt' ? t.plaintext : t.ciphertext}</label>
  <textarea id="text" rows="3" placeholder={mode === 'encrypt' ? t.textHint : t.paste} bind:value={input}
    autocomplete="off" spellcheck="false" autocorrect="off" autocapitalize="off"></textarea>
</div>
<Secret {t} label={t.key} placeholder={t.keyHint} bind:value={key} maxlength={16} />
{#if encoder.encode(key).length > 16}<small>{t.truncated}</small>{/if}
<Result {t} label={mode === 'encrypt' ? t.ciphertext : t.plaintext} value={result}
  error={!supported ? t.insecure : failed ? t.failed : ''} />
