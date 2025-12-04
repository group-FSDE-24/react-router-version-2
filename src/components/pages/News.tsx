import { useState } from "react"
import { Link, Route, Routes } from "react-router"
import { data } from "../../data"
import NewsItem from "./NewsItem"

function News() {
    const [news, setNews] = useState(data)
    

    return (
      <main>
        <h1>NEWS</h1>
        <ul>
            {news.map((item, index) => <li key={index}><Link to={`/news/news${index}/${index}`}>news{index}</Link></li>)}
        </ul>

        <Routes>
            {news.map((item,index) => <Route key={index} path={`/news${index}/:id`} element={<NewsItem {...item}/>}/>)}
        </Routes>
      </main>
    )
  }
  
  export default News
  