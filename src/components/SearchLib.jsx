import React, { useEffect, useState } from 'react'
import sStyle from './SearchLib.module.css'

function SearchLib({ lib }) {

    const [title, setTitle] = useState("");
    const [book, setBook] = useState(null);

    const handleText = (event) => {
        setTitle(event.target.value);
    }

    const handleSearch = () => {
        if (title.trim() === "") return;
        const temp = lib.find(element => {
            if (element.title.toLowerCase() === title.toLowerCase()) {
                return element;
            }
        })
        setBook(temp || null);
    }
    useEffect(()=> {
        console.log("book ",book)
    }, [book])

  return (
    <div className={sStyle.frame}>
      <div className={sStyle.searchContainer}>
        <span>Title: </span>
        <input type='text' placeholder='Title' onChange={handleText}></input>
        <button onClick={handleSearch}>Search</button>
      </div>
      <div className={sStyle.details}>
        {book ? (
            <div className={sStyle.bookList}>
                <p>Title: <span>{book.title}</span></p>
                <p>Author: <span>{book.author}</span></p>
                <p>Edition: <span>{book.edition}</span></p>
                <p>Publication: <span>{book.publication}</span></p>
            </div>
        ) : (
            <div className={sStyle.notFound}>
                <p>NO BOOk FOUND</p>
            </div>
        )}
      </div>
    </div>
  )
}

export default SearchLib
