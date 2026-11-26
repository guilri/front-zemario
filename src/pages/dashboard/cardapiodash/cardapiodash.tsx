import './cardapiodash.css'
import SideBar from '../../../components/SideBar/SideBar'
import CardProdutoADM from '../../../components/CardProdutoADM/CardProdutoADM'
import NavADM from '../../../components/NavADM/NavADM'
import BotaoVerdeClaro from '../../../components/Botões/BotaoVerdeClaro/BotaoVerdeClaro'
import { useState, useEffect } from 'react'
import { api } from '../../../services/api'


function Cardapiodash(){

    const [produtos, setProdutos] = useState([])

    async function getProdutos() {
        const produtosdaApi = await api.get('/produtos')
        setProdutos(produtosdaApi.data)
    }

    useEffect(() => {
        getProdutos()
    }, [])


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
                    {produtos.map((produto) => (
                        <CardProdutoADM key={produto.id} nome={produto.nome} descricao={produto.descricao} preco={produto.preco} status={produto.status}/>
                ))}
                </div>
            </div>
        </div>
    )
}
export default Cardapiodash