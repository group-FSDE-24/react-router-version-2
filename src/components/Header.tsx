import { Link, useNavigate } from "react-router"

function Header() {
    const navigate = useNavigate()

    return (
      <header>
        <h1>Header</h1>
        <ul>
            <li>
            <Link to="/">
             HOME
            </Link>
            </li>
            <li>
            <Link to="/about">
             ABOUT
            </Link> 
            </li>
            <li>
            <Link to="/contacts">
             CONTACTS
            </Link>
            </li>
            <li>
            <Link to="/news">
             NEWS
            </Link>
            </li>
        </ul>
      </header>
    )
  }
  
  export default Header
  