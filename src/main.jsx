import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Header from './components/Header'
import CardContainer from './components/CardContainer'








const App = ()=>{
 return (
    <div>
    <Header/>
    <CardContainer/>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
