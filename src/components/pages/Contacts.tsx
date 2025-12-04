import { useOutlet, useOutletContext } from "react-router"

function Contacts() {

  let con: any = useOutletContext()
  console.log(con.id)

    return (
      <main>
        <h1>Contacts</h1>
      </main>
    )
  }
  
  export default Contacts
  