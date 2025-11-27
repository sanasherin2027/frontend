import Greeting from "./components/greetings"
import Counter from "./components/Counter"
function App(){
  return(
    <>
  <h1 className="changecolor"> this is my first react component</h1>
  <h2 className="changebackground">react components</h2>
<h3 style={{color:"blue",padding:"2px",fontSize:"40px"}}>single page architecture</h3>

<Greeting text = "Good morning"/>
<Greeting text = "Good afternoon"/>
<Greeting text = "Good evening "/>  
<Counter/>  
<h1 class="text-3xl font-bold underline">    Hello world!  </h1>
</>
  )
  
  }
  
  
  export default App