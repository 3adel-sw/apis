import { useState } from "react";

const App = () => {

const [username, setUsername] = useState('')
const [password, setPassword] = useState('')

const handleSubmit = (e) => {
  e.preventDefault();
    if(username === '' && password === ''){
    alert(`من فضلك ادخل اسم المستخدم وكلمة المرور`)
  }else if(username === 'adel' && password === '123456'){
    alert(`اسم المستخدم: ${username}, كلمة المرور: ${password}`)
  }else{
    alert('اسم المستخدم او كلمة المرور غير صحيحة')
  }
  console.log({User: username, Password: password})
}

  return (
    <div className="bg-black w-full h-90">
    <div className="text-white flex flex-col  justify-center items-center ">
      <h1>Adel </h1>
      
      <form action="">
        <div className="flex flex-col">
        <label htmlFor="username">Username</label>
        <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
          className="border border-gray-300 p-2 rounded-md"
        type="text" id="username" name="username" />
        </div>
        <div className="flex flex-col">
        <label htmlFor="password" className="mt-2">Password</label>
        <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-300 p-2 rounded-md"
        type="password" id="password" name="password" />
        </div>
        <br  className=" border border-gray-300"/>
        <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white p-2 rounded-md cursor-pointer" type="submit">Submit</button>
      </form>
    </div>

    </div>
  )
}

export default App
