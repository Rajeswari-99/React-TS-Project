import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import MyComponent from './components/ClassComponent.tsx'
import Datafetch from './components/DataFetchComponent.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {
      <Datafetch/>
    /* <App />
    <MyComponent userId={0}></MyComponent> */
    
    }
    
  </StrictMode>,
)
