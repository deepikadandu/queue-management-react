import "./App.css"
import {useState} from "react";
import QueueForm from './components/QueueForm.jsx'
import QueueDisplay from "./components/QueueDisplay.jsx";
function App() {
  const [queue,setQueue] = useState([])
  const addToqueue = (customer) =>{
     setQueue([...queue,
      {
        ...customer,
        id: Date.now(),
        status: "waiting"
      }
    ]);
  }
  const updateQueue = (id, newStatus) => {
    setQueue(
      queue.map((customer) =>
        customer.id === id
          ? { ...customer, status: newStatus }
          : customer
      )
    );
  };

  const deleteQueue = (id) => {
    setQueue(queue.filter((customer) => customer.id !== id));
  };
  return (
    <>
    <div className="text-center mt-2 pt-40">
          <h2 className="text-l font-bold">
            Queue management application
          </h2>

          <p className="mt-2 text-gray-600">
            Manage your customers efficiently.
          </p>
    </div>
     <div className="flex items-start justify-center gap-14 mt-8">

        <QueueForm onAdd = {addToqueue}/>
        <QueueDisplay queue ={queue} onUpdateStatus = {updateQueue} onRemove = {deleteQueue}/>
     </div>
      
    </>
  )
}

export default App
