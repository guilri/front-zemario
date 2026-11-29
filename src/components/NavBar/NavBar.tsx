import './NavBar.css'
import logo from '../../assets/logo.png'
import { CiUser } from "react-icons/ci";
import BotaoFundoBranco from '../Botões/BotaoFundoBranco/BotaoFundoBranco';
import { useNavigate } from 'react-router-dom';

function NavBar(){
    const navigate = useNavigate()

    return (
        <div className='navbar'>
            <img src={logo} className='logo' onClick={() => navigate("/")}></img>
            <div className='direita'>
                <a onClick={() => navigate("/cardapio")}>Cardapio</a>
                <a className='aaa' onClick={() => navigate("/login")}><CiUser/> Fazer Login</a>
                <BotaoFundoBranco texto='Carrinho'/>
            </div>
        </div>
    )
}
export default NavBar