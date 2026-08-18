import {useState} from 'react';
import {FaUserPlus} from 'react-icons/fa'

function QueueForm ({onAdd}){
  const [name,setName] = useState("")
  const [service ,setService] = useState("")
  
  function handleSubmit(e){
    e.preventDefault();
    {onAdd({name,service})}
    setName("");
    setService("")

  }
  return (
    <>
      <div className="flex items-center justify-center border border-indigo-600">
        <form onSubmit ={handleSubmit} className="flex flex-col gap-5 w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-center">Add to Queue</h2>
            <div>
            <input type ="text" placeholder = "Customer name" value ={name} onChange = {(e) => setName(e.target.value) } className="w-full border border-gray-300 rounded-md p-3"/>
            </div>
            <div>
                <select className="w-full border border-gray-300 rounded-md p-3" onChange ={(e) => setService(e.target.value)} value ={service}>
                    <option value="">Select Service</option>
                    <option value ="consultation">Consultation</option>
                    <option value="payment">Payment</option>
                    <option value ="support">Support</option>
                </select>
            </div>
            <button type="submit" className="flex w-full items-center justify-center gap-2 bg-blue-500 text-white p-3 rounded-md"><FaUserPlus />Add Customer</button>
        </form>
      </div>
    </>
  )
}

export default QueueForm;