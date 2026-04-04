import { UserNameContext } from "../UserNameContext"

const Top = () => {
  return (
    <div>
        <UserNameContext.Consumer>
            {(userName) => (
                <h1>My USerName IS TOP {userName}</h1>
            )}
        </UserNameContext.Consumer>
    </div>
  )
}

export default Top