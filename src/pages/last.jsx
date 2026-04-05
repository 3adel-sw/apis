import { useContext } from "react"
import { UserNameContext } from "../UserNameContext"

const Last = () => {
    const {userName} = useContext(UserNameContext)  
  return (
    <div>
     
            <h1>My USerName IS LAST {userName}</h1>
     
    </div>
  )
}

export default Last