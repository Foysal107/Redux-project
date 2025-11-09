import './App.css'
import { useGetALLPostsQuery } from './redux/postApi/postApi'

function App() {
const {data:allposts}=useGetALLPostsQuery()
console.log(allposts)
  return (
   <div style={{ padding: '1rem' }}>
      <h2>All Posts</h2>
      {allposts?.slice(0, 10).map((allposts) => (
        <div
          key={allposts.id}
          style={{
            border: '1px solid #ccc',
            borderRadius: '5px',
            margin: '10px 0',
            padding: '10px',
          }}
        >
          <h3>{allposts.title}</h3>
          <p>{allposts.body}</p>
        </div>
      ))}
    </div>
  )
}

export default App
