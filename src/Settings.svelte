<script module lang="ts">
  import type { Language, Messages } from './i18n.ts'

  export const themes = ['light', 'dark'] as const
  export const languages = ['zh-CN', 'en'] as const satisfies readonly Language[]
  type Theme = typeof themes[number]
  export type Preference = ['theme', Theme] | ['language', Language]
</script>

<script lang="ts">
  import Icon from './Icon.svelte'

  interface Props {
    t: Messages
    theme: Theme
    language: Language
    setPreference: (...args: Preference) => void
  }

  let { t, theme, language, setPreference }: Props = $props()
</script>

<fieldset>
  <legend>{t.theme}</legend>
  <div class="segments">
    {#each themes as option}
      <button aria-pressed={theme === option} onclick={() => setPreference('theme', option)}>
        <Icon name={option} size={18} />{t[option]}
      </button>
    {/each}
  </div>
</fieldset>
<fieldset>
  <legend>{t.language}</legend>
  <div class="segments">
    {#each languages as option}
      <button lang={option} aria-pressed={language === option} onclick={() => setPreference('language', option)}>
        {option === 'en' ? 'English' : '简体中文'}
      </button>
    {/each}
  </div>
</fieldset>
<section class="about">
  <h2><Icon name="shield" />{t.about}</h2>
  <p>{t.privacy}</p>
  <p>{t.tip}</p>
</section>
<a class="github" href="https://github.com/secrets-cool/homepage" target="_blank" rel="noopener noreferrer">
  <Icon name="github" />{t.github}<Icon name="external" size={18} />
</a>
