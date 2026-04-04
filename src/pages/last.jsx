import { UserNameContext } from "../UserNameContext"

const Last = () => {
  return (
    <div>
        <UserNameContext.Consumer>
            {(userName) => (
                <h1>My USerName IS {userName}</h1>
            )}
        </UserNameContext.Consumer>
    </div>
  )
}

export default Last