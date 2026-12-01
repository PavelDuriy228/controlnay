import { createRoot } from 'react-dom/client'
import { App } from './App.jsx'
import { defaultVariant } from './settings.js'
import { variants } from './variants.js'
import './styles.css'

const requestedVariant = Number(new URLSearchParams(location.search).get('variant'))
const isValidVariant = (number) => Number.isInteger(number) && number >= 1 && number <= variants.length
const variantNumber = [requestedVariant, defaultVariant].find(isValidVariant) ?? 1
const variant = variants[variantNumber - 1]

document.title = variant.brand
createRoot(document.getElementById('root')).render(
  <App variant={variant} variantNumber={variantNumber} variantCount={variants.length} />,
)
