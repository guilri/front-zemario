import './Cardapio.css'
import NavBar from '../../components/NavBar/NavBar'
import Footer from '../../components/Footer/Footer'
import BarraInformativa from '../../components/BarraInformativa/BarraInformativa'
import CardProduto from '../../components/CardProduto/CardProduto'

function Cardapio(){

    const ListaProdutos = [
        {id:1, nome:'pastel de nada', descricao:'pastel que so tem nada', preco:1000},
        {id:2, nome:'pastel de nada2', descricao:'pastel que so tem nada', preco:1000},
        {id:3, nome:'pastel de nada3', descricao:'pastel que so tem nada', preco:1000},
        {id:4, nome:'pastel de nada4', descricao:'pastel que so tem nada', preco:1000},
        {id:5, nome:'pastel de nada5', descricao:'pastel que so tem nada', preco:1000},
        {id:6, nome:'pastel de nada6', descricao:'pastel que so tem nada', preco:1000},
        {id:7, nome:'pastel de nada7', descricao:'pastel que so tem nada', preco:1000},
        {id:8, nome:'pastel de nada8', descricao:'pastel que so tem nada', preco:1000},
        {id:9, nome:'pastel de nada9', descricao:'pastel que so tem nada', preco:1000},
        {id:10, nome:'pastel de nada10', descricao:'pastel que so tem nada', preco:1000},
        {id:11, nome:'pastel de nada11', descricao:'pastel que so tem nada', preco:1000},
        {id:12, nome:'pastel de nada12', descricao:'pastel que so tem nada', preco:1000},
        {id:13, nome:'pastel de nada13', descricao:'pastel que so tem nada', preco:1000},
        {id:14, nome:'pastel de nada14', descricao:'pastel que so tem nada', preco:1000},
        {id:15, nome:'pastel de nada15', descricao:'pastel que so tem nada', preco:1000},
        {id:16, nome:'pastel de nada16', descricao:'pastel que so tem nada', preco:1000}
    ]

    
    return (
        <div>
            <NavBar/>
            <BarraInformativa/>
            <div className='titulo'>
                <h1>Cardápio</h1>
                <small>Escolha seus favoritos. A gente cuida do resto.</small>
            </div>
            <div className='cards'>
                {ListaProdutos.map((produto) => (
                    <CardProduto key={produto.id} nome={produto.nome} descricao={produto.descricao} preco={produto.preco}/>
                ))}
            </div>                
            <Footer/>
        </div>
    )
}
export default Cardapio