import { Container } from 'react-bootstrap'
import Header from './components/Header'
import HomeScreen from './screens/HomeScreen'

function App() {
  return (
    <>
      <Header /> {/* This element is from the components folder */ }
      <main className="py-3">
        <Container>
          <HomeScreen /> {/* This element is from the screens folder */ }
        </Container>
      </main>
    </>
  )
}

export default App