<script lang="ts">
  import Icon from './Icon.svelte'
  import Password from './Password.svelte'
  import Crypto from './Crypto.svelte'
  import Settings, { themes, languages, type Preference } from './Settings.svelte'
  import { messages, systemLanguage } from './i18n.ts'
  import logo from './logo.svg'
  import illustration from './lock.svg'

  const routes = [
    ['password', '#/'],
    ['hash', '#/hash'],
    ['crypto', '#/crypto'],
    ['settings', '#/settings']
  ] as const
  const currentPage = () => routes.find(([, href]) => href === location.hash)?.[0] ?? 'password'
  const dark = matchMedia('(prefers-color-scheme: dark)')

  function preference<T extends string>(name: Preference[0], options: readonly T[], fallback: T): T {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem('ui.' + name) ?? 'null')
      return options.find(option => option === saved) ?? fallback
    } catch { /* Storage may be blocked. */ }
    return fallback
  }

  let page = $state(currentPage())
  let theme = $state(preference('theme', themes, dark.matches ? 'dark' : 'light'))
  let language = $state(preference('language', languages, systemLanguage(navigator.language)))
  let t = $derived(messages[language])

  function setPreference(...[name, value]: Preference) {
    if (name === 'theme') theme = value
    else language = value
    try {
      localStorage.setItem('ui.' + name, JSON.stringify(value))
    } catch { /* Keep the in-memory choice. */ }
  }

  $effect(() => {
    document.documentElement.lang = language
    document.documentElement.dataset.theme = theme
    document.title = t[page] + ' · secrets.cool'
  })
</script>

<svelte:window onhashchange={() => { page = currentPage(); window.scrollTo(0, 0) }} />

<header>
  <div class="bar">
    <a class="brand" href="#/"><img src={logo} width="32" height="36" alt="" />secrets<span>.cool</span></a>
    <nav aria-label={t.tools}>
      {#each routes as [name, href]}
        <a {href} aria-current={page === name ? 'page' : undefined}>
          <Icon {name} />{t.nav[name]}
        </a>
      {/each}
    </nav>
  </div>
</header>

<main>
  <article>
    <div class="hero">
      <div>
        <h1>{t[page]}</h1>
        <p>{t[`${page}Hint`]}</p>
      </div>
      <img src={illustration} alt="" width="220" height="158" />
    </div>
    <div class="body">
      {#if page === 'password'}
        <Password {t} />
      {:else if page === 'hash'}
        {#await import('./Hash.svelte') then module}
          <module.default {t} />
        {/await}
      {:else if page === 'crypto'}
        <Crypto {t} />
      {:else}
        <Settings {t} {theme} {language} {setPreference} />
      {/if}
    </div>
  </article>
  {#if page !== 'settings'}
    <footer><Icon name="shield" size={17} />{t.local}</footer>
  {/if}
</main>
