import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Upload from './Folder/Upload.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Upload />
    {/* <App /> */}
  </StrictMode>,
)
