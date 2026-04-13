import './App.css'
import AddTask from './components/AddTask'
import ListTask from './components/ListTask'

function App() {
  return (
    <main className="app">
      <h1>Redux ToDo Application</h1>
      <AddTask />
      <ListTask />
    </main>
  )
}

export default App
