import './login.css'
import BotaoVerdeClaro from "../../components/Botões/BotaoVerdeClaro/BotaoVerdeClaro"
import { SiAdguard } from "react-icons/si";

function Login(){
    return(
        <div className='form'>
            <form>
                <div className='icone'>
                    <SiAdguard />
                    <h1>Acesso restrito</h1>
                </div>
                <h2>ADMINISTRAÇÃO</h2>
                <small>Entre com suas credenciais para gerenciar a Pastelaria ZeMario</small>
                <div className='inputs'>
                    <div>
                        <span>E-Mail de Administrador: </span>
                        <input placeholder="Digite seu email"></input>
                    </div>
                    <div>
                        <span>Senha: </span>
                        <input placeholder="Digite sua senha"></input>
                    </div>
                </div>
                
                <BotaoVerdeClaro texto="Confirmar"/>
            </form>
        </div>
    )
}
export default Login