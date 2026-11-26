import './cardapiodash.css'
import SideBar from '../../../components/SideBar/SideBar'
import CardProdutoADM from '../../../components/CardProdutoADM/CardProdutoADM'
import NavADM from '../../../components/NavADM/NavADM'
import BotaoVerdeClaro from '../../../components/Botões/BotaoVerdeClaro/BotaoVerdeClaro'

function Cardapiodash(){

    const ListaProdutos = [
        {id:1, nome:'pastel de nada', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:2, nome:'pastel de nada2', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:3, nome:'pastel de nada3', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:4, nome:'pastel de nada4', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:5, nome:'pastel de nada5', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:6, nome:'pastel de nada6', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:7, nome:'pastel de nada7', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:8, nome:'pastel de nada8', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:9, nome:'pastel de nada9', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:10, nome:'pastel de nada10', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:11, nome:'pastel de nada11', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:12, nome:'pastel de nada12', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:13, nome:'pastel de nada13', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:14, nome:'pastel de nada14', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:15, nome:'pastel de nada15', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'},
        {id:16, nome:'pastel de nada16', descricao:'pastel que so tem nada', preco:1000, categoria:'tem categoria nao', subcategoria:'tem tambem nao'}
    ]



    return (
        <div>
            <SideBar/>
            <div className='main'>
                <NavADM/>
                <div className='debaixoNav'>
                    <div className='debaixoNAVtexto'>
                        <h1>Cardápio</h1>
                        <small>Gerenciamento de produtos e acesso as Categorias e SubCategorias.</small>
                    </div>
                    <div className='debaixoNAVbotoes'>
                        <BotaoVerdeClaro texto='Acessar Categoria e SubCategoria'/>
                        <BotaoVerdeClaro texto='+ ADICIONAR PRODUTO'/>
                    </div>
                </div>
                <div className='cards'>
                    {ListaProdutos.map((produto) => (
                        <CardProdutoADM key={produto.id} nome={produto.nome} descricao={produto.descricao} preco={produto.preco} categoria={produto.categoria} subcategoria={produto.subcategoria}/>
                ))}
                </div>
            </div>
        </div>
    )
}
export default Cardapiodash