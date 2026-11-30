import './Cardapio.css'
import NavBar from '../../components/NavBar/NavBar'
import Footer from '../../components/Footer/Footer'
import BarraInformativa from '../../components/BarraInformativa/BarraInformativa'
import CardProduto from '../../components/CardProduto/CardProduto'
import { api } from '../../services/api'
import { useState, useEffect } from 'react'

function Cardapio(){

    useEffect(() => {
        getProdutos()     /* nao sei pra que serve, mas precisa dele pra pegar os produtos da api  */
    }, [])

    const [produtos, setProdutos] = useState([])

    async function getProdutos() {
    const produtosdaApi = await api.get('/produtos')
    setProdutos(produtosdaApi.data)
    }
    
    return (
        <div>
            <NavBar/>
            <BarraInformativa/>
            <div className='titulo'>
                <h1>Cardápio</h1>
                <small>Escolha seus favoritos. A gente cuida do resto.</small>
            </div>
            <div className='cards'>
                {produtos.map((produto) => (
                    <CardProduto key={produto.id} nome={produto.nome} descricao={produto.descricao} preco={produto.preco} status={produto.status} imagem={produto.imagem}/>
                ))}
            </div>                
            <Footer/>
        </div>
    )
}
export default Cardapio