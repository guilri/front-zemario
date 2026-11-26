import './NavADM.css'
import { FaRegUserCircle } from "react-icons/fa";

function NavADM(){
    return(
        <div className='navbar'>
            <h1>ADMINISTRAÇÃO - CARDÁPIO</h1>
            <div className='direita'>
                <div className='icone'>
                    <FaRegUserCircle />
                </div> 
                <div className='textos'>
                    <h1>Mario Oliveira</h1>
                    <small>Adminstrador</small>
                </div>

            </div>
        </div>
    )
}
export default NavADM