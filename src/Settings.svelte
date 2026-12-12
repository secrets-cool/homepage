<script>
  import Icon from './Icon.svelte'
  let { t, theme, language, setPreference } = $props()
</script>

<fieldset>
  <legend>{t.theme}</legend>
  <div class="segments">
    {#each ['light', 'dark'] as option}
      <button aria-pressed={theme === option} onclick={() => setPreference('theme', option)}>
        <Icon name={option} size={18} />{t[option]}
      </button>
    {/each}
  </div>
</fieldset>
<fieldset>
  <legend>{t.language}</legend>
  <div class="segments">
    {#each ['zh-CN', 'en'] as option}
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
