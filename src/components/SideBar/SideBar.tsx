import './SideBar.css'
import logo from '../../assets/logo.png'

function SideBar(){
    return(
        <div className='sidebar'>          
            <img src={logo}/>          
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