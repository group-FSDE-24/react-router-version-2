import { useParams } from "react-router"

type Props = { title: string, author: string, description: string | null, url: string, urlToImage: string | null}

function NewsItem({ title, author, description, url, urlToImage }: Props) {

    let par = useParams()
    console.log(par.id)

    return (
        <li>
            <h2>{title}</h2>
            <h3>{author}</h3>
            <p>{description}</p>
            <a href={url}>{title}</a>
            <img src={urlToImage} alt={title} />
        </li>
    )
}

export default NewsItem
