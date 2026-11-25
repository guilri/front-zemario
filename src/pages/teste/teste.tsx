import BotaoFundoBranco from "../../components/Botões/BotaoFundoBranco/BotaoFundoBranco"
import BotaoVerdeClaro from "../../components/Botões/BotaoVerdeClaro/BotaoVerdeClaro"
import { FaTrash } from "react-icons/fa";

function Teste(){
    return (                                      // o texto depois da chamada do botao vem la das props do propio botao
        <div>
            <BotaoFundoBranco texto="Clique Aqui"/>     
            <BotaoVerdeClaro texto="Receba"/>
            <BotaoFundoBranco texto="Siuuu"/>
            <BotaoVerdeClaro texto="Aaaaaaa"/>
            <BotaoFundoBranco texto="AUUUUUU"/>
            <FaTrash />
            <FaTrash />                             
        </div>
    )
} 
export default Teste