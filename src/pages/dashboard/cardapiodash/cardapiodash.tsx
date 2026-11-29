import './cardapiodash.css'
import SideBar from '../../../components/SideBar/SideBar'
import CardProdutoADM from '../../../components/CardProdutoADM/CardProdutoADM'
import NavADM from '../../../components/NavADM/NavADM'
import BotaoVerdeClaro from '../../../components/Botões/BotaoVerdeClaro/BotaoVerdeClaro'
import { useState, useEffect } from 'react'
import { api } from '../../../services/api'
import { useNavigate } from 'react-router-dom'


function Cardapiodash(){

    const navigate = useNavigate()
    const [produtos, setProdutos] = useState([])

    async function getProdutos() {
        const produtosdaApi = await api.get('/produtos')
        setProdutos(produtosdaApi.data)
    }

    useEffect(() => {
        getProdutos()
    }, [])

    async function updateProdutos(produto) {
        const nome = prompt('Novo nome:', produto.nome)
        const descricao = prompt('Nova descrição:', produto.descricao)
        const preco = prompt('Novo preço:', produto.preco)
        const status = prompt('Novo status:  Digite true para ativo e false para indisponivel', produto.status)

        if (nome === null || descricao === null || preco === null || status === null) return

        await api.put(`/produtos/${produto._id}`, {    // aqui usa a crase porque vai precisar passar um parametro, no caso o produto_id
            nome,
            descricao,
            preco: Number(preco),
            status,
            subCategoria: produto.subCategoria?._id        // aqui tem a subcategoria com interrogacao porque ela nao vai ser editada, se deixar sem quando o produto for atualizado vai sumir com ela do registro do produto e ele vai ficar sem categoria
        })
        getProdutos()  // vai aqui pra quando termina o update ja recarrega os produtos sozinho e atualizado na tela
    }

    async function deleteProdutos(produto) {
        const confirmarapagar = confirm(`tem certeza que deseja excluir o produto "${produto.nome}"? Se quiser apenas torna-lo indisponivel edite o mesmo`)  // aq usa a crase para poder misturar as o texto normal com variaveis como o nome do produto por exemplo, mas se for so texto da pra usar so as aspas duplas normais
        if (!confirmarapagar) return     // a ! serve para a negacao, ou seja se a reposta for negativa ela retorna é nada com o return
        await api.delete(`/produtos/${produto._id}`)
        getProdutos()
    }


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
                        <BotaoVerdeClaro texto='Acessar Categoria e SubCategoria' onClick={()=>navigate("/app/categoriaesub")}/>
                        <BotaoVerdeClaro texto='+ ADICIONAR PRODUTO'/>
                    </div>
                </div>
                <div className='cards'>
                    {produtos.map((produto) => (
                        <CardProdutoADM key={produto._id} nome={produto.nome} descricao={produto.descricao} preco={produto.preco} status={produto.status} onClickEditar={()=>updateProdutos(produto)} onClickApagar={()=>deleteProdutos(produto)}/>
                ))}
                </div>
            </div>
        </div>
    )
}
export default Cardapiodash