import { useState } from 'react'

function App() {
  const [subscribe, setSubscribe] = useState(false)
  const Sub = () =>{
    setSubscribe(!subscribe)
  }
    let content;
    if(subscribe === false){
      content ="Subscribe";
    }
    else{
      content ="Unsubcribe";
    }
  return (
    <>
    <button onClick={Sub}>{content}</button>
     </>
  )
}
export default App
