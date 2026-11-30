import './SideBar.css'
import logo from '../../assets/logo.png'
import { useNavigate } from 'react-router-dom'

function SideBar(){
    const navigate = useNavigate()

    return(
        <div className='sidebar'>          
            <img src={logo} onClick={() => navigate("/")}/>          
            <div className='nomes'>
                <a>DashBoard</a>
                <a>Cardápio</a>
                <a>Pedidos</a>
                <a>Financeiro</a>
                <a>Clientes</a>
            </div>
            
        </div>
    )
}
export default SideBar