import './cardapio.css'
import NavBar from '../../components/NavBar/NavBar'
import Footer from '../../components/Footer/Footer'
import BarraInformativa from '../../components/BarraInformativa/BarraInformativa'
import CardProduto from '../../components/CardProduto/CardProduto'

function Cardapio(){



    
    return (
        <div>
            <NavBar/>
            <BarraInformativa/>         
            <CardProduto nome='Pastel de nada' descricao='so tem nada' preco={100}/>
            
            
            <Footer/>
        </div>
    )
}
export default Cardapio