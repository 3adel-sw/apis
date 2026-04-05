import { useEffect, useState } from "react"










const dummyData = [
    {
      title : "Product 1",
      image : "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      category : "Electronics",
      price : 3900,
      rating : 4.5,
      instanceof: 699

    },
    {
      title : "Product 1",
      image : "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      category : "Electronics",
      price : 3900,
      rating : 4.5,
      instanceof: 699

    },
    {
      title : "Product 1",
      image : "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      category : "Electronics",
      price : 3900,
      rating : 4.5,
      instanceof: 699

    },
    {
      title : "Product 1",
      image : "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      category : "Electronics",
      price : 3900,
      rating : 4.5,
      instanceof: 699

    },
    {
      title : "Product 1",
      image : "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      category : "Electronics",
      price : 3900,
      rating : 4.5,
      instanceof: 699

    },
    
  ]

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    // Call the api
    const getData = async () => {
      setLoading(true);
      await new Promise ((resolve) => 
        setTimeout(() => {
          resolve();
        }, 2000)
    )
      setProducts(dummyData);
      setLoading(false);
    }
    getData();

  }, []);
  return (
    <div className="w-full h-screen gap-4 items-center p-8">
      <div className="flex flex-row gap-4 justify-center items-center">
      {products.map((product, index) => (
        <div key={index} className="border border-gray-200 flex flex-col gap-4 justify-center items-center p-4 w-64 shadow-lg rounded-xl">
          <img src={product.image} alt={product.title} className="w-full h-40 object-cover rounded-md" />
          <h2 className="text-xl font-bold mt-2">{product.title}</h2>
          <p className="text-gray-600">{product.category}</p>
          <p className="text-blue-600 font-semibold">${product.price}</p>
        </div>
      ))}
    </div>
    </div>
  )
}

export default App
