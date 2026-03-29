
import  { useState } from "react";



const Card = () => {


  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Ahmed Ali",
      gmail: "ahmed@gmail.com",
      phone: "01012345678",
      img: "https://i.pravatar.cc/150?img=1",
      active: true,
    },
    {
      id: 2,
      name: "Sara Mohamed",
      gmail: "sara@gmail.com",
      phone: "01123456789",
      img: "https://i.pravatar.cc/150?img=2",
      active: false,
    },
    {
      id: 3,
      name: "Omar Khaled",
      gmail: "omar@gmail.com",
      phone: "01234567891",
      img: "https://i.pravatar.cc/150?img=3",
      active: true,
    },
    {
      id: 4,
      name: "Mona Hassan",
      gmail: "mona@gmail.com",
      phone: "01555555555",
      img: "https://i.pravatar.cc/150?img=4",
      active: false,
    },
    {
      id: 5,
      name: "Youssef Adel",
      gmail: "youssef@gmail.com",
      phone: "01000000000",
      img: "https://i.pravatar.cc/150?img=5",
      active: true,
    },
    {
      id: 6,
      name: "Nour Ibrahim",
      gmail: "nour@gmail.com",
      phone: "01111111111",
      img: "https://i.pravatar.cc/150?img=6",
      active: false,
    },
  ]);

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, active: !user.active } : user
      )
    );
  };

  return (

    <div className="flex w-full flex-wrap gap-6  p-6 justify-center items-center">
      {users.map((user) => (
        <div
          key={user.id}
          className="bg-white shadow-lg border border-gray-500 rounded-2xl p-4 text-center"
        >
          <img
            src={user.img}
            alt={user.name}
            className="w-24 h-24 rounded-full mx-auto mb-3"
          />

          <h2 className="text-lg font-bold">{user.name}</h2>
          <p className="text-gray-500">{user.gmail}</p>
          <p className="text-gray-500">{user.phone}</p>

          <p
            className={`mt-2 font-semibold ${
              user.active ? "text-green-500" : "text-red-500"
            }`}
          >
            {user.active ? "Active" : "Inactive"}
          </p>

          <button
            onClick={() => toggleStatus(user.id)}
            className="mt-3 px-4 cursor-pointer py-2 bg-blue-500 border border-blue-500 text-white rounded-lg"
          >
            Toggle Status
          </button>
        </div>
      ))}
    </div>
  );
};




export default Card
