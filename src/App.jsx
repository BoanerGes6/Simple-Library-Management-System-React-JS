import { useEffect, useState } from 'react'
import './App.css'
import SearchLib from './components/SearchLib'

function App() {

  const [data, setData] = useState({title: "", author: "", edition: "", publication: ""})
  const [lib, setLib] = useState([]);

  const handleText = (event) => {
    setData(prev => ({...prev, [event.target.name]: event.target.value}));
  }

  const handleData = () => {
    if (data.title.trim() === "") {
      alert("You must enter title")
      return;
    }
    setLib(prev => ([...prev, data]));
    setData({title: "", author: "", edition: "", publication: ""})
  }

  useEffect(() => {
    console.log(lib);
  }, [lib])

  return (
      <div className='container'>
        <div className='frame'>
          <h2>Library Management System</h2>
          <div>
            <p>Title:</p>
            <input type='text' value={data.title} onChange={handleText} name="title"></input>
          </div>
          <div>
            <p>Author:</p>
            <input type='text' value={data.author} onChange={handleText} name="author"></input>
          </div>
          <div>
            <p>Edition:</p>
            <input type='text' value={data.edition} onChange={handleText} name="edition"></input>
          </div>
          <div>
            <p>Publication:</p>
            <input type='text' value={data.publication} onChange={handleText} name="publication"></input>
          </div>
          <div>
            <button className='sbmtBtn' onClick={handleData}>Submit</button>
          </div>
        </div>
        <SearchLib lib={lib} />
      </div>
  )
}

export default App
