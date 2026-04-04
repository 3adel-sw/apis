import { UserNameContext } from "../UserNameContext"

const main = () => {
  return (
    <div>
        <UserNameContext.Consumer>
            {(userName) => (
                <h1>My USerName IS MAIN {userName}</h1>
            )}
        </UserNameContext.Consumer>
    </div>
  )
}

export default main