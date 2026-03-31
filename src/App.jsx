import React, { useEffect, useRef, useState } from 'react'
import ProviderCard from './Components/ProviderCard/ProviderCard';


const App = () => {
  const [provider, setProvider] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null)
  const [refresh, setRefresh] = useState(0)
  const seachRef = useRef()
  useEffect(() => {
    const fetchdata=async()=>{
      try{
        const res=await fetch('https://jsonplaceholder.typicode.com/users');
        const data=await res.json();
        setProvider(data);
        console.log(data);
      }
      catch (err){
        setError("Failed to fetch data"+err)
      }
      finally{
        setLoading(false);
      }
    }
    fetchdata();
  },[refresh])
   const filterdProviders=provider.filter((item)=>item.name.toLowerCase().includes(search.toLowerCase()))
  useEffect(() => {
    document.title=`TifStay - ${filterdProviders.length} Providers Found`
  },[filterdProviders])

  useEffect(()=> {
    if(!loading){
      seachRef.current.focus();
    }
  },[loading])

  if(loading) return <div className='Loader'>Loading...</div>
  if(error) return
  <div className='errorBox'>
    <p>error</p>
    <button className='retryBtn' onClick={()=>setRefresh((prev)=>prev+1)}>Retry</button>
  </div>

  return (
    <div className='container'>
      <input ref={seachRef} type="text" placeholder='Search Provider'className='searchinput' value={search} onChange={(e)=>setSearch(e.target.value)} />

      <div className='cardcontainer'>
        {filterdProviders.map((item)=>
        <ProviderCard key={item.id} provider={item}/>
        )}
      </div>

      
    </div>
  )
}

export default App
