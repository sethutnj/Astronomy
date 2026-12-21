import { defineConfig, minimal2023Preset as preset } from '@vite-pwa/assets-generator/config'

export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: { ...preset, maskable: { ...preset.maskable, resizeOptions: { background: '#05060f' } }, apple: { ...preset.apple, resizeOptions: { background: '#05060f' } } },
  images: ['branding/tasc-icon.png'],
})
