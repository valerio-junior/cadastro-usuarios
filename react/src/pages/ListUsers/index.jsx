import { useState ,useEffect } from "react"
import api from "../../services/Api"
import  Button  from "../../components/Button"
import  TopBackground  from "../../components/TopBackground"
import { useNavigate } from "react-router-dom"
import  Title  from "../../components/Titles/"
import { AvatarUser, CardUsers, Container, ContainerUsers, TrashIcon } from "./styles"
import Trash from "../../assets/trash.svg"


function ListUsers() {

    const navigate = useNavigate()
    const [users, setUsers] = useState([])

    useEffect(() => {
        async function getUsers() {
            const { data } = await api.get("usuarios")

            console.log(data);
            setUsers(data)

            
        }
        getUsers()
  }, []);

  async function deleteUsers(id) {
    await api.delete(`/usuarios/${id}`)
    const updatedUsers = users.filter(user => user.id !== id)

    setUsers(updatedUsers)
    
  }


    return(
        <Container>
            <TopBackground />
            <Title>Lista de Usuários</Title>

            <ContainerUsers>
                {users.map( (user) => (
                    <CardUsers key={user.id}>
                        <AvatarUser src={`https://i.pravatar.cc/300?u=${user.id}`} />
                        <div >
                            <h3>{user.name}</h3>
                            <p>{user.email}</p>
                            <p>{user.age}</p>
                        </div>
                        <TrashIcon src={Trash} alt="icone-lixo" onClick={ () => deleteUsers(user.id)} />
                    </CardUsers>
            ))}
            </ContainerUsers>

            <Button type="button" theme="primary" onClick={ () => navigate("/")}>Voltar</Button>
        </Container>
    )
    
}

export default ListUsers