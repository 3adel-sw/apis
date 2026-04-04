
import Home from "./pages/Home"
import { UserNameContext } from "./UserNameContext"
import Main from "./pages/main"
import Top from "./pages/Top"
import Last from "./pages/last"

const App = () => {
  const userName = "Adel"
  return (
    <div className=" w-full h-screen">
      <UserNameContext.Provider value={userName}>
        <Home />
        <Main />
        <Top />
        <Last />
      </UserNameContext.Provider>
    </div>
  )
}

export default App
