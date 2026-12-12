<script lang="ts">
  import Icon from './Icon.svelte'
  import Result from './Result.svelte'
  import { digest, type HashMethod } from './hash.ts'
  import type { Messages } from './i18n.ts'

  let { t }: { t: Messages } = $props()
  let input = $state('')
  let method = $state<HashMethod>('md5')
  let uppercase = $state(false)
</script>

<div>
  <label for="text">{t.text}</label>
  <textarea id="text" rows="4" placeholder={t.textHint} autocomplete="off" spellcheck="false"
    autocapitalize="off" autocorrect="off" bind:value={input}></textarea>
</div>
<div class="grid">
  <div>
    <label for="method">{t.algorithm}</label>
    <div class="select">
      <select id="method" bind:value={method}>
        <option value="md5">MD5</option>
        <option value="sha1">SHA-1</option>
        <option value="sha224">SHA-224</option>
        <option value="sha256">SHA-256</option>
        <option value="sha512">SHA-512</option>
      </select>
      <Icon name="down" size={17} />
    </div>
  </div>
  <div>
    <label for="uppercase">{t.uppercase}</label>
    <div class="toggle">
      <input id="uppercase" role="switch" type="checkbox" bind:checked={uppercase} />
    </div>
  </div>
</div>
<Result {t} label={t.digest} value={digest(input, method, uppercase)} />
