import useDocumentTitle from './hooks/useDocumentTitle'
import './App.css'
//import PostFetcher from './components/PostFetcher'
import Counter from './components/Counter'
import useWindowSize from './hooks/useWindowSize'
function App() {

useDocumentTitle('React Custom Hooks')
useWindowSize()
  return (
    <div>
      <h1>Vanilla Js+React</h1>
       {/* <PostFetcher/>  */}
       <Counter/> 
    </div>
  )
}

export default App
