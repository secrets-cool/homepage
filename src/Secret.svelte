<script lang="ts">
  import Icon from './Icon.svelte'
  import type { Messages } from './i18n.ts'

  interface Props {
    t: Messages
    label: string
    placeholder: string
    value: string
    maxlength?: number
  }

  let { t, label, placeholder, value = $bindable(), maxlength }: Props = $props()
  let visible = $state(false)
  let input: HTMLInputElement
</script>

<div>
  <label for="secret">{label}</label>
  <div class="secret control">
    <Icon name="password" />
    <input id="secret" bind:this={input} type={visible ? 'text' : 'password'} {maxlength}
      bind:value {placeholder} spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" />
    {#if value}
      <button class="icon" aria-label={t.clear} onclick={() => { value = ''; visible = false; input.focus() }}>
        <Icon name="clear" size={17} />
      </button>
    {/if}
    <button class="icon" aria-label={visible ? t.hide : t.show} onclick={() => visible = !visible}>
      <Icon name={visible ? 'hide' : 'show'} size={21} />
    </button>
  </div>
</div>
