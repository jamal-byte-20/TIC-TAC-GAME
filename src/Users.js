import axios from "axios"
import { useEffect, useState } from "react"

export default function Users(){
    const [users,setUsers] = useState([])
    useEffect(()=>{

        axios.get('https://jsonplaceholder.typicode.com/users')
        .then (res => setUsers(res.data))

    },[])
    return <section className="users">
        <h1>Users</h1>
            <table>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Tel</th>
                    <th>Adress</th>
                </tr>
                {
                    users.map((el)=> <tr key={el.id}>
                        <td>{el.name}</td>
                        <td>{el.email}</td>
                        <td>{el.phone}</td>
                        <td>{el.address.city}</td>
                    </tr>)
                }
            </table>
    </section>
}