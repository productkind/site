import { routes } from './App.tsx'
import './styles/global.css'

import { ViteReactSSG } from 'vite-react-ssg'

export const createRoot = ViteReactSSG({ routes })
