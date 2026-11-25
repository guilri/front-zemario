import './NavBar.css'
import logo from '../../assets/logo.png'
import { CiUser } from "react-icons/ci";
import BotaoFundoBranco from '../Botões/BotaoFundoBranco/BotaoFundoBranco';

function NavBar(){
    return (
        <div className='navbar'>
            <img src={logo} className='Logo'></img>
            <div className='direita'>
                <a>Cardapio</a>
                <a className='aaa'><CiUser/> Entrar/Criar Conta</a>
                <BotaoFundoBranco texto='Carrinho'/>
            </div>
        </div>
    )
}
export default NavBar