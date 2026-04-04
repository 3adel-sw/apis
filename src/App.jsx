
import { useEffect ,useRef } from "react"

const App = () => {
  const shouldLog = useRef(true)
  useEffect(() => { 
    if(shouldLog.current){
      shouldLog.current = false
      console.log("Hello World")
    }
  }, [])

  return (
    <div className=" w-full h-screen">
      
    </div>
  )
}

export default App
