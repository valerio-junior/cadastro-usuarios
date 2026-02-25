import { Background } from "./styles";
import UsersImage from "../../assets/users.jpg"

function TopBackground(){

    return(
        <Background>
            <img src={UsersImage} alt="imagem-usuarios" />
        </Background>
    )
}

export default TopBackground