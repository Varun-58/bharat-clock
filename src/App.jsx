import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Heading from './components/AppHeader'
import Slogan from './components/AppSlogan'
import CurrentTime from './components/AppTime'

function App() {

  return (
    <>
      <div className="container">
        <Heading></Heading>
        <Slogan></Slogan>
        <CurrentTime></CurrentTime>
      </div>
    </>
  )
}

export default App
