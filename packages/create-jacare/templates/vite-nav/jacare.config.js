export default {
  title: 'vite-starter',
  port: 3000,
  bake: {
    outDir: 'dist-bake',
    routes: [
      { path: '/', entry: 'src/pages/home.jcr' },
      { path: '/about', entry: 'src/pages/about.jcr' },
    ],
  },
}
