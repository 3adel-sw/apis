
import { useEffect, useState } from "react"

const App = () => {
  
  // ES 7
 
const [fetchedData, setFetchedData] = useState([]);
const [isLoading,setIsLoading ] = useState (false)
const [errorMas,setErrorMas ] = useState ("")

  useEffect(() => {
 const getData = async () => {

    try {
      setIsLoading(true)
      const res = await fetch("https://jsonplaceholder.typicode.com/photos")
      const data = await res.json()
      if (res.status === 200) {
        setFetchedData(data);
        setIsLoading(false)
      } else {
        setErrorMas("Something went wrong")
      }

    } catch (error) {
      setErrorMas(JSON.stringify(error))
      setIsLoading(false)
      console.log(error)
    }
  };

    getData();
  }, [] );
  console.log(fetchedData)
  return (
    <div className=" w-full h-screen">
      {isLoading && <p>Loadig... </p>}
      {isLoading && errorMas &&  <p>{errorMas}</p>}

      {!isLoading && fetchedData && (
      <ul>
           {
        fetchedData.slice(0, 10).map((item) => (
          <div className="flex flex-col items-center justify-center" >
            <h1 key={item.id} className="text-black "> {item.id}</h1>
            <img src={item.url} alt={item.title} width={100} height={100} className="rounded-full my-4 bg-amber-500"/>
            <p className="text-black">{item.title}</p>
            <button className="bg-blue-500 my-4 text-white px-4 py-3 rounded-full">Click Me</button>
          </div>
        ))
      }
        </ul>
    )} 
    </div>
  )
}

export default App
