import './cardapiodash.css'
import SideBar from '../../../components/SideBar/SideBar'
import CardProdutoADM from '../../../components/CardProdutoADM/CardProdutoADM'
import NavADM from '../../../components/NavADM/NavADM'
import BotaoVerdeClaro from '../../../components/Botões/BotaoVerdeClaro/BotaoVerdeClaro'
import { useState, useEffect } from 'react'
import { api } from '../../../services/api'
import { useNavigate } from 'react-router-dom'
import EditarProduto from '../../../components/Editar/EditarProduto/EditarProduto'
import AdicionarProduto from '../../../components/Adicionar/AdicionarProduto/AdicionarProduto'


function Cardapiodash(){

    const navigate = useNavigate()
    const [produtos, setProdutos] = useState<any[]>([])
    const [subCategorias, setSubCategorias] = useState<any[]>([])

    async function getProdutos() {
        const produtosdaApi = await api.get('/produtos')
        setProdutos(produtosdaApi.data)
    }

    async function getSubCategorias() {
        const subCategoriasdaApi = await api.get('/subCategoria')
        setSubCategorias(subCategoriasdaApi.data)
    }

    useEffect(() => {
        getProdutos()
        getSubCategorias()
    }, [])


    const [abrirCriacao, setAbrirCriacao] = useState(false)

    async function createProduto(novoProduto: any) {
        await api.post('/produtos', novoProduto)
        setAbrirCriacao(false)
        getProdutos()
    }


    const [editarProduto, setEditarProduto] = useState<any>(null)

    async function updateProdutos(produtoEditado: any) {
        await api.put(`/produtos/${editarProduto._id}`, produtoEditado)    // aq usa a crase porque tem que passar um parametro no caso o _id
        setEditarProduto(null)      //vai fecha a tela de edicao qnd termina
        getProdutos()  // vai aqui pra quando termina o update ja recarrega os produtos sozinho e atualizado na tela
    }

    async function deleteProdutos(produto: any) {      // o confirm aqui debaixo serve pro navegador pedir a confirmacao e nao apagar direto o produto
        const confirmarapagar = confirm(`tem certeza que deseja excluir o produto "${produto.nome}"? Se quiser apenas torna-lo indisponivel edite o mesmo`)  // aq usa a crase para poder misturar as o texto normal com variaveis, mas se for so texto da pra usar so as aspas duplas normais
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
                    <div className='debaixoNavtexto'>
                        <h1>Cardápio</h1>
                        <small>Gerenciamento de produtos e acesso as Categorias e SubCategorias.</small>
                    </div>
                    <div className='debaixoNavbotoes'>
                        <BotaoVerdeClaro texto='Acessar Categoria e SubCategoria' onClick={()=>navigate("/app/categoriaesub")}/>
                        <BotaoVerdeClaro texto='+ ADICIONAR PRODUTO' onClick={() => setAbrirCriacao(true)}/>
                    </div>
                </div>
                <div className='cards'>
                    {produtos.map((produto) => (
                        <CardProdutoADM key={produto._id} nome={produto.nome} imagem={produto.imagem} descricao={produto.descricao} ingredientes={produto.ingredientes} preco={produto.preco} subCategoria={produto.subCategoria?.nome} status={produto.status} onClickEditar={()=>setEditarProduto(produto)} onClickApagar={()=>deleteProdutos(produto)}/>
                ))}
                </div>
                <AdicionarProduto abertocriacaoProduto={abrirCriacao}  listaSubCategoria={subCategorias}  onClickSalvar={createProduto}  onClickCancelar={() => setAbrirCriacao(false)}/>
                <EditarProduto produto={editarProduto}  onClickSalvar={updateProdutos}  onClickCancelar={() => setEditarProduto(null)}/>
            </div>
        </div>
    ) 
}
export default Cardapiodash