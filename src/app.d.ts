import 'svelte/elements'

// Preserve exact text on mobile keyboards, including in multiline inputs.
declare module 'svelte/elements' {
  interface HTMLTextareaAttributes {
    autocorrect?: 'on' | 'off'
  }
}
