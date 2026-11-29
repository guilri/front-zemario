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
    const [produtos, setProdutos] = useState([])
    const [subCategorias, setSubCategorias] = useState([])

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


    const [novoProduto, setNovoProduto] = useState<any>(null)
    function abrirCriacao(){
        setNovoProduto({
            nome: '',
            descricao: '',
            preco: '',
            status: true,
            subCategoria: ''
        })
    }

    async function createProduto() {
        await api.post('/produtos',{
            nome: novoProduto.nome,
            descricao: novoProduto.descricao,
            preco: Number(String(novoProduto.preco).replace(',','.')),          // vai converte a string em number
            status: novoProduto.status,
            subCategoria: novoProduto.subCategoria
        })
        setNovoProduto(null)
        getProdutos()
    }




    const [editarProduto, setEditarProduto] = useState<any>(null)       // vai guarda o produto selecionada para edicao

    async function updateProdutos() {
        await api.put(`/produtos/${editarProduto._id}`, {    // aqui usa a crase porque vai precisar passar um parametro, no caso o editarProduto_id
            nome: editarProduto.nome,
            descricao: editarProduto.descricao,
            preco: Number(String(editarProduto.preco).replace(',','.')),                // vao armazena os dados do produto que sera editado
            status: editarProduto.status,
            subCategoria: editarProduto.subCategoria?._id        // aqui tem a subcategoria com interrogacao porque ela nao vai ser editada, se deixar sem quando o produto for atualizado vai sumir com ela do registro do produto e ele vai ficar sem categoria
        })
        setEditarProduto(null)      //vai fecha a tela de edicao qnd termina
        getProdutos()  // vai aqui pra quando termina o update ja recarrega os produtos sozinho e atualizado na tela
    }

    async function deleteProdutos(produto: any) {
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
                        <BotaoVerdeClaro texto='+ ADICIONAR PRODUTO' onClick={abrirCriacao}/>
                    </div>
                </div>
                <div className='cards'>
                    {produtos.map((produto) => (
                        <CardProdutoADM key={produto._id} nome={produto.nome} descricao={produto.descricao} preco={produto.preco} status={produto.status} onClickEditar={()=>setEditarProduto(produto)} onClickApagar={()=>deleteProdutos(produto)}/>
                ))}
                </div>
                <AdicionarProduto abertocriacaoProduto={!!novoProduto} nome={novoProduto?.nome} descricao={novoProduto?.descricao} preco={novoProduto?.preco} status={novoProduto?.status} subCategoria={novoProduto?.subCategoria} listaSubCategoria={subCategorias} setNome={(valor)=> setNovoProduto({ ...novoProduto, nome:valor})} setDescricao={(valor)=> setNovoProduto({ ...novoProduto, descricao:valor})} setPreco={(valor)=> setNovoProduto({ ...novoProduto, preco:valor})} setStatus={(valor)=> setNovoProduto({ ...novoProduto, status:valor})} setSubCategoria={(valor)=> setNovoProduto({ ...novoProduto, subCategoria:valor})} onClickSalvar={createProduto} onClickCancelar={()=> setNovoProduto(null)}/>
                <EditarProduto abertoedicaoProduto={!!editarProduto} nome={editarProduto?.nome} descricao={editarProduto?.descricao} preco={editarProduto?.preco} status={editarProduto?.status} setNome={(valor)=> setEditarProduto({ ...editarProduto, nome:valor})} setDescricao={(valor)=> setEditarProduto({ ...editarProduto, descricao:valor})} setPreco={(valor)=> setEditarProduto({ ...editarProduto, preco:valor})} setStatus={(valor)=> setEditarProduto({ ...editarProduto, status:valor})} onClickSalvar={updateProdutos} onClickCancelar={()=> setEditarProduto(null)}/>
            </div>
        </div>     // o !!editarProduto serve para 
                   // o nome={editarProduto?.nome} vai servi pra enche os campos de input, e ele tem o ? porque o react le a linha mesmo qnd a pagina de edicao ta fechada soq quando ela ta fechada o editarproduto é null  ai a tela fica branca e para de pega, a ? vai servi pra nao da erro
                   // o ...editarProduto serve pra faze uma copia das propiedades antigas do produto e nao perde elas, por exemplo se tiver editando so a descricao se deixa sem os 3 pontinhos o produto vai fica so com a descricao e o resto nome, preco vao se perde
    ) 
}
export default Cardapiodash