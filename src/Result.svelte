<script>
  import Icon from './Icon.svelte'
  let { t, label, value, isPassword = false, error = '' } = $props()
  let status = $derived(value ? 'ready' : 'empty')
  let result = $state()

  $effect(() => {
    if (status !== 'copied') return
    const timer = setTimeout(() => status = 'ready', 1800)
    return () => clearTimeout(timer)
  })

  async function copy() {
    const text = value
    try {
      await navigator.clipboard.writeText(text)
      if (text === value) status = 'copied'
    } catch {
      if (text !== value || !result) return
      const range = document.createRange()
      range.selectNodeContents(result)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      status = 'manual'
    }
  }
</script>

<div class="result" class:password={isPassword}>
  <div>
    <span class="label">{label}</span>
    {#if error}
      <div class="error" role="alert">{error}</div>
    {:else if value}
      <output dir="auto" aria-label={label} bind:this={result}>{value}</output>
    {:else}
      <span class="empty" aria-hidden="true">{isPassword ? '••••••••••' : '—'}</span>
    {/if}
  </div>
  <button class="copy" onclick={copy} disabled={status === 'empty'} aria-live="polite">
    <Icon name={status === 'copied' ? 'check' : 'copy'} size={18} />
    {status === 'copied' ? t.copied : t.copy}
  </button>
</div>
{#if status === 'manual'}<small role="status">{t.manual}</small>{/if}
