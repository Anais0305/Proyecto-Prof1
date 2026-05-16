import { useEffect, useState } from "react";
import axios from "axios";

function Clients() {

    const [clients, setClients] = useState([]);

    useEffect(() => {

        getClients();

    }, []);

    const getClients = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:3000/api/clients",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setClients(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div>

            <h2>Clientes</h2>

            {
                clients.map((client) => (

                    <div key={client.id}>

                        <p>{client.name}</p>

                    </div>

                ))
            }

        </div>

    );

}

export default Clients;