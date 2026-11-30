import React from 'react'
import ReactDOM from 'react-dom/client'
import { ChakraProvider, createSystem, defaultConfig } from '@chakra-ui/react'
import App from './App'
import './index.css'

// Apply Chakra's CSS reset only inside elements with the "chakra-scope" class,
// so the existing hand-written styles elsewhere on the page are not affected.
const system = createSystem(defaultConfig, {
  preflight: { scope: '.chakra-scope' },
  globalCss: {
    html: { lineHeight: 'normal' },
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ChakraProvider value={system}>
      <App />
    </ChakraProvider>
  </React.StrictMode>,
)
