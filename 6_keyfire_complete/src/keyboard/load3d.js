/** Resolves after the browser has drawn the page once. */
const pageDrawn = () => new Promise((done) => requestAnimationFrame(() => setTimeout(done)))

/** The 3D code is big, so it is fetched only when the text of the page can be seen. */
export async function load3d() {
  await pageDrawn()
  const [{ createKeyboardScene }, { fontReady }, { measurePage }] = await Promise.all([
    import('./3d/scene.js'),
    import('./3d/legends.js'),
    import('./3d/journey.js'),
  ])
  return { createKeyboardScene, fontReady, measurePage }
}
