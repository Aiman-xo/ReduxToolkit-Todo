
import './App.css'
import Ui from './Ui'
import { Provider } from 'react-redux'
import Store from './Store'

function App() {


  return (
    <>
      <Provider store={Store}>
        <Ui />
      </Provider>

    </>
  )
}

export default App
