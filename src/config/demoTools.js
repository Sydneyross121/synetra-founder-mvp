export const demoToolsEnabled =
  import.meta.env.VITE_ENABLE_FOUNDER_DEMO_TOOLS === 'true' ||
  (import.meta.env.DEV &&
    import.meta.env.VITE_ENABLE_FOUNDER_DEMO_TOOLS !== 'false')
