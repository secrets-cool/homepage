<script module lang="ts">
  const paths = {
    password: 'M21 7.5a5.5 5.5 0 0 1-7.3 5.2L5.5 21H2v-4l8.2-8.2A5.5 5.5 0 1 1 21 7.5ZM16 7h.1M6 13l3 3',
    hash: 'M10 3 6 21M18 3l-4 18M4 9h17M3 15h17',
    crypto: 'M5 10h14q2 0 2 2v8q0 2-2 2H5q-2 0-2-2v-8q0-2 2-2ZM7 10V7a5 5 0 0 1 10 0v3M12 15v2',
    settings: 'M10 2h4l.7 2.5 2 .9 2.4-1.2 2.7 3-1.4 2.2.6 2 2 1.1-.6 4-2.6.4-1.5 1.7.4 2.5-3.7 1.6-1.6-2h-2.8l-1.6 2-3.7-1.6.4-2.5-1.5-1.7-2.6-.4-.6-4 2-1.1.6-2-1.4-2.2 2.7-3 2.4 1.2 2-.9ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
    show: 'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    hide: 'M3 3l18 18M10 4.3Q17 3 22 12l-3 4M6 6Q4 8 2 12q6 10 14 7M10 10a3 3 0 0 0 4 4',
    copy: 'M10 8h9q2 0 2 2v10q0 2-2 2h-9q-2 0-2-2V10q0-2 2-2ZM15 5V4q0-2-2-2H5Q3 2 3 4v10q0 2 2 2',
    check: 'M4 12l5 5L20 6',
    down: 'M6 9l6 6 6-6',
    shield: 'M12 2 3.5 5.5V10Q3.5 18 12 22q8.5-4 8.5-12V5.5ZM8.6 11.7l2.3 2.3 4.7-4.7',
    plus: 'M5 12h14M12 5v14',
    minus: 'M5 12h14',
    clear: 'M6 6l12 12M6 18 18 6',
    light: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
    dark: 'M21 13A9 9 0 0 1 11 3a9.2 9.2 0 1 0 10 10Z',
    external: 'M6 18 18 6M7 6h11v11',
    github: 'M9 22v-3.5c0-1 .2-1.6.8-2C6 16 3.6 14.9 3.6 10.6c0-1.3.5-2.5 1.4-3.4-.3-1-.4-2.2.1-3.6 1.4 0 2.5.5 3.7 1.4a13 13 0 0 1 6.4 0c1.2-.9 2.3-1.4 3.7-1.4.5 1.4.4 2.6.1 3.6.9.9 1.4 2.1 1.4 3.4 0 4.3-2.4 5.4-6.2 5.9.6.4.8 1 .8 2V22M9 20c-5 1.5-4-3-7-3'
  }
</script>
<script lang="ts">
  let { name, size = 20 }: { name: keyof typeof paths; size?: number } = $props()
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d={paths[name]} />
</svg>
