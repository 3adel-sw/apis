import { UserNameContext } from "../UserNameContext"


const Home = () => {
  return (
    <>
 
         <UserNameContext.Consumer>
                    {(userName) => (
                        <h1>My USerName IS HOME {userName}</h1>
                    )}
          </UserNameContext.Consumer>
        
    </>
  );
};

export default Home;