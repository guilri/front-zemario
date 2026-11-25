import './login.css'
import BotaoVerdeClaro from "../../components/Botões/BotaoVerdeClaro/BotaoVerdeClaro"

function Login(){
    return(
        <div>
            <form>
                <h1>Logue aqui</h1>
                <input placeholder="Digite seu email"></input>
                <input placeholder="Digite sua senha"></input>
                <BotaoVerdeClaro texto="Confirmar"/>
            </form>
        </div>
    )
}
export default Login