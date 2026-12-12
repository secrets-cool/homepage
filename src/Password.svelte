<script lang="ts">
  import Icon from './Icon.svelte'
  import Result from './Result.svelte'
  import Secret from './Secret.svelte'
  import { password, maxLength, type PasswordHash, type Format, type Handling } from './password.ts'
  import type { Messages } from './i18n.ts'

  let { t }: { t: Messages } = $props()
  let phrase = $state('')
  let method = $state<PasswordHash>('md5')
  let format = $state<Format>('base64')
  let process = $state<Handling>('none')
  let length = $state<number | undefined>(10)
  let handling = $derived(format === 'hex' ? 'none' : process)
  let max = $derived(maxLength(method, format, handling))

  function clamp(value: number | undefined) {
    return Math.min(max, Math.max(1, Math.trunc(value || 1)))
  }

  $effect(() => {
    if (length !== undefined && length > max) length = max
  })

  let result = $derived.by(() => {
    if (!length || length !== clamp(length)) return ''
    try {
      return password(phrase, method, format, handling, length)
    } catch {
      return null
    }
  })
</script>

<Secret {t} label={t.phrase} placeholder={t.phraseHint} bind:value={phrase} />
<div class="grid">
  <fieldset>
    <legend>{t.algorithm}</legend>
    <div class="segments">
      <label><input type="radio" bind:group={method} value="md5" />MD5</label>
      <label><input type="radio" bind:group={method} value="sha256" />SHA-256</label>
    </div>
  </fieldset>
  <fieldset>
    <legend>{t.format}</legend>
    <div class="segments">
      <label><input type="radio" bind:group={format} value="base64" />Base64</label>
      <label><input type="radio" bind:group={format} value="hex" />Hex</label>
    </div>
  </fieldset>
  <div>
    <label for="length">{t.length}</label>
    <div class="control stepper">
      <button class="icon" aria-label={t.shorter} disabled={(length ?? 1) <= 1}
        onclick={() => length = clamp((length ?? 1) - 1)}><Icon name="minus" /></button>
      <input id="length" type="number" min="1" {max} inputmode="numeric" bind:value={length}
        onblur={() => length = clamp(length)} />
      <button class="icon" aria-label={t.longer} disabled={(length ?? 0) >= max}
        onclick={() => length = clamp((length || 0) + 1)}><Icon name="plus" /></button>
    </div>
  </div>
  <div>
    <label for="handling">{t.handling}</label>
    <div class="select">
      <select id="handling" disabled={format === 'hex'} value={handling} onchange={e => {
        const value = e.currentTarget.value
        if (value === 'none' || value === 'filter' || value === 'multiround') process = value
      }}>
        <option value="none">{t.none}</option>
        <option value="filter">{t.filter}</option>
        <option value="multiround">{t.multiround}</option>
      </select>
      <Icon name="down" size={17} />
    </div>
  </div>
</div>
<Result {t} label={t.generated} value={result} isPassword error={result === null ? t.retry : ''} />
{#if phrase && handling === 'filter' && result != null && length && result.length < length}
  <small role="status">{t.short}</small>
{/if}
