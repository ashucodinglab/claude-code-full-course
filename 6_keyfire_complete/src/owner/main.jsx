import { createRoot } from 'react-dom/client'
import '@fontsource-variable/big-shoulders'
import '@fontsource-variable/instrument-sans'
import '../index.css'
import OwnerApp from './OwnerApp.jsx'

createRoot(document.getElementById('root')).render(<OwnerApp />)
