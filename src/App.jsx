
import { useEffect } from "react"

const App = () => {
  useEffect(() => {
  let listener = () => {
    console.log("Hello")
  };
    document.addEventListener("click", listener)
    return () => {
      document.removeEventListener("click", listener)
    }
  }, [])
  
  return (
    <div className=" w-full h-screen">
      
    </div>
  )
}

export default App
