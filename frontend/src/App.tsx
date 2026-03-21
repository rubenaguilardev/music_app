import Display from "./components/Display"
import Player from "./components/Player"
import Sidebar from "./components/Sidebar"

const App = () => {
  return (
    <main className="h-screen bg-neutral-950">
      <div className="h-[90%] flex">
        <Sidebar />
        <Display />
      </div>
      <Player />
    </main>
  )
}

export default App