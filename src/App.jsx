import axios from 'axios'
import { useEffect, useState } from 'react'


const App = () => {
const [userData, setUserData] = useState([])
const [index, setIndex] = useState(1)
  const getData=async()=>{
  const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
  setUserData(response.data)
  }


  useEffect(function(){
    getData()
  },[index])
  let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translte-x-1/2 -translte-y-1/2  '> LOADING.....</h3>
  
  if(userData.length>0){
    printUserData = userData.map(function(elem,idx){
      return <div key={idx}>
      <a href={elem.url} target='_blank'>  <div className="h-40 w-44 overflow-hidden bg-white rounded-xl">
        <img className='h-full w-full object-cover'src={elem.download_url} alt=" " />
      </div>
      <h2 className='font-bold'>{elem.author}</h2>
      </a>
      </div>
    })
  }
  return (
    <div className='overflow-auto bg-black h-screen p-5 text-white'>
      <h1 className=' fixed text-6xl'>{index}</h1>
      <div className="flex h-[80%] flex-wrap gap-5">
      {printUserData}
      </div>
      <div className="flex gap-5 justify-center items-center p-4">
        <button className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
        onClick={()=>{
          if(index>1){
            setIndex(index-1)
            setUserData([])
          }
        }}>Prev</button>
        <h4>Page {index}</h4>
         <button  className='bg-amber-400  text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
         onClick={()=>{
          setUserData([])
          setIndex(index+1)
        }}>Next</button>
      </div>
    </div>
  )
}

export default App
