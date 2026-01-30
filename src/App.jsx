
import './App.css'
import AppRouter, { Navigation } from './router'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <main className='container mx-auto'>
      <Navigation />
      <AppRouter />
    </main>
  )
}

export default App
