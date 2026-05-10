import React from 'react'
import { useEffect, useState } from "react"
import axios from "axios"
import "./userList.css";

function UserList() {

    const [listOfUser, setListOfUser] = useState([])

     useEffect(() => {

        const getUsers = async () => {

            try {

                const response = await axios.get(
                    "https://jsonplaceholder.typicode.com/users"
                )

                console.log(response.data)

                setListOfUser(response.data)

            } catch(error) {

                console.log(error)

            }

        }

        getUsers()

    }, [])


 return (

        <div className="container">

            <h1>Liste des utilisateurs</h1>

            <div className=".cardsContainer">

                {listOfUser.map((user) => (

                    <div key={user.id} className="card">

                        <h2>{user.name}</h2>

                        <p>
                            <strong>Email :</strong> {user.email}
                        </p>

                        <p>
                            <strong>Téléphone :</strong> {user.phone}
                        </p>

                        <p>
                            <strong>Ville :</strong> {user.address.city}
                        </p>

                        <p>
                            <strong>Entreprise :</strong> {user.company.name}
                        </p>

                    </div>

                ))}

            </div>

        </div>

    )

}

export default UserList
