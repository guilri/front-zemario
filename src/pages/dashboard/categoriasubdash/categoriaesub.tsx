import './categoriaesub.css'
import SideBar from '../../../components/SideBar/SideBar'
import NavADM from '../../../components/NavADM/NavADM'
import BotaoVerdeClaro from '../../../components/Botões/BotaoVerdeClaro/BotaoVerdeClaro'
import { useState, useEffect } from 'react'
import { api } from '../../../services/api'
import { useNavigate } from 'react-router-dom'
import AdicionarCategoriaeSub from '../../../components/Adicionar/AdicionarCategoriaeSub/AdicionarCategoriaeSub'
import EditarCategoriaeSub from '../../../components/Editar/EditarCategoriaeSub/EditarCategoriaeSub'
import CardCategoriaeSub from '../../../components/CardCategoriaeSub/CardCategoriaeSub'



function Categoriaesub(){

    const navigate = useNavigate()
    const[categorias, setCategorias] = useState([])
    const[subCategorias, setSubCategorias] = useState([])

    async function getCategorias() {
        const categoriasDaApi = await api.get('/categoria')
        setCategorias(categoriasDaApi.data)
    }
    async function getSubCategorias() {
        const subCategoriasDaApi = await api.get('/subCategoria')
        setSubCategorias(subCategoriasDaApi.data)
    }

    useEffect(() => {
        getCategorias()
        getSubCategorias()
    }, [])


    const [novaCategoria, setNovaCategoria] = useState<any>(null)
    const [editarCategoria, setEditarCategoria] = useState<any>(null)

    function abrirCriacaoCategoria() {
        setNovaCategoria({
            nome: '',
            descricao: '',
            codigo: '',
            status: true
        })
    }

    async function createCategoria() {
        await api.post('/categoria',{
            nome: novaCategoria.nome,
            descricao: novaCategoria.descricao,
            codigo: novaCategoria.codigo,
            status: novaCategoria.status
        })
        setNovaCategoria(null)
        getCategorias()
    }

    async function updateCategoria() {
        await api.put(`/categoria/${editarCategoria._id}`, {
            nome: editarCategoria.nome,
            descricao: editarCategoria.descricao,
            codigo: editarCategoria.codigo,
            status: editarCategoria.status
        })
        setEditarCategoria(null)
        getCategorias()
    }

    async function deleteCategoria(categoria: any){
        const confirmar = confirm(`Tem certeza que deseja excluir a categoria "${categoria.nome}"?`)
        if (!confirmar) return
        await api.delete(`/categoria/${categoria._id}`)
        getCategorias()
    }



    const [novaSubCategoria, setNovaSubCategoria] = useState<any>(null)
    const [editarSubCategoria, setEditarSubCategoria] = useState<any>(null)

    function abrirCriacaoSubCategoria() {
        setNovaSubCategoria({
            nome: '',
            descricao: '',
            codigo: '',
            categoria: '',
            status: true
        })
    }

    async function createSubCategoria() {
        await api.post('/subCategoria', {
            nome: novaSubCategoria.nome,
            descricao: novaSubCategoria.descricao,
            codigo: novaSubCategoria.codigo,
            categoria: novaSubCategoria.categoria,
            status: novaSubCategoria.status
        })
        setNovaSubCategoria(null)
        getSubCategorias()
    }

    async function updateSubCategoria() {
        await api.put(`/subCategoria/${editarSubCategoria._id}`, {
            nome: editarSubCategoria.nome,
            descricao: editarSubCategoria.descricao,
            codigo: editarSubCategoria.codigo,
            categoria: editarSubCategoria.categoria?._id,
            status: editarSubCategoria.status
        })
        setEditarSubCategoria(null)
        getSubCategorias()
    }

    async function deleteSubCategoria(subCategoria: any){
        const confirmar = confirm(`Tem certeza que deseja excluir a subCategoria "${subCategoria.nome}"?`)
        if (!confirmar) return
        await api.delete(`/subCategoria/${subCategoria._id}`)
        getSubCategorias()
    }



    return(
        <div>
            <div>
                <SideBar />
            </div>
            <div className='main'>
                <NavADM/>
                <div className='debaixoNav'>
                    <div className='debaixoNAVtexto'>
                        <h1>Categorias e SubCategoria</h1>
                        <small>Gerenciamento das categorias e subcategorias</small>
                    </div>
                    <div className='debaixoNAVbotoes'>
                        <BotaoVerdeClaro texto='Voltar para Cardapio' onClick={() => navigate("/app/cardapiodash")}/>
                        <BotaoVerdeClaro texto='+ ADICIONAR CATEGORIA' onClick={abrirCriacaoCategoria}/>
                        <BotaoVerdeClaro texto='+ ADICIONAR SUBCATEGORIA' onClick={abrirCriacaoSubCategoria}/>
                    </div>
                </div>
                <div className='CategoriaeSub'>
                    <h2>Categorias :</h2>
                    <div className='cards'>
                        {categorias.map((categoria:any) => (
                            <CardCategoriaeSub key={categoria._id} nome={categoria.nome} codigo={categoria.codigo} descricao={categoria.descricao} status={categoria.status} onClickEditar={() => setEditarCategoria(categoria)} onClickApagar={()=>deleteCategoria(categoria)}/>                           
                        ))}
                    </div>

                    <h2>SubCategorias :</h2>
                    <div className='cards'>
                        {subCategorias.map((subCategoria:any) =>(
                            <CardCategoriaeSub key={subCategoria._id} nome={subCategoria.nome} codigo={subCategoria.codigo} descricao={subCategoria.descricao} categoria={subCategoria.categoria?.nome} status={subCategoria.status} onClickEditar={() => setEditarSubCategoria(subCategoria)} onClickApagar={() => deleteSubCategoria(subCategoria)}/>
                        ))}
                    </div>
                </div>
                <AdicionarCategoriaeSub adicionaraberto={!!novaCategoria} titulo='Adicionar Categoria' nome={novaCategoria?.nome} descricao={novaCategoria?.descricao} codigo={novaCategoria?.codigo} status={novaCategoria?.status} setNome={(valor) => setNovaCategoria({ ...novaCategoria, nome: valor})} setDescricao={(valor) => setNovaCategoria({ ...novaCategoria, descricao: valor})} setCodigo={(valor) => setNovaCategoria({ ...novaCategoria, codigo: valor})} setStatus={(valor) => setNovaCategoria({ ...novaCategoria, status: valor})} onClickSalvar={createCategoria} onClickCancelar={()=> setNovaCategoria(null)}/>

                <AdicionarCategoriaeSub adicionaraberto={!!novaSubCategoria} titulo='Adicionar SubCategoria' nome={novaSubCategoria?.nome} descricao={novaSubCategoria?.descricao} codigo={novaSubCategoria?.codigo} status={novaSubCategoria?.status} categoria={novaSubCategoria?.categoria} listaCategorias={categorias} setNome={(valor) => setNovaSubCategoria({ ...novaSubCategoria, nome: valor})} setDescricao={(valor) => setNovaSubCategoria({ ...novaSubCategoria, descricao: valor})} setCodigo={(valor) => setNovaSubCategoria({ ...novaSubCategoria, codigo: valor})} setStatus={(valor) => setNovaSubCategoria({ ...novaSubCategoria, status: valor})} setCategoria={(valor) => setNovaSubCategoria({ ...novaSubCategoria, categoria: valor})} onClickSalvar={createSubCategoria} onClickCancelar={()=> setNovaSubCategoria(null)}/>

                <EditarCategoriaeSub editaraberto={!!editarCategoria} titulo='Editar Categoria' nome={editarCategoria?.nome} descricao={editarCategoria?.descricao} codigo={editarCategoria?.codigo} status={editarCategoria?.status} setNome={(valor)=> setEditarCategoria({ ...editarCategoria, nome: valor})} setDescricao={(valor)=> setEditarCategoria({ ...editarCategoria, descricao: valor})} setCodigo={(valor)=> setEditarCategoria({ ...editarCategoria, codigo: valor})} setStatus={(valor)=> setEditarCategoria({ ...editarCategoria, status: valor})} onClickSalvar={updateCategoria} onClickCancelar={()=> setEditarCategoria(null)}/>

                <EditarCategoriaeSub editaraberto={!!editarSubCategoria} titulo='Editar SubCategoria' nome={editarSubCategoria?.nome} descricao={editarSubCategoria?.descricao} codigo={editarSubCategoria?.codigo} status={editarSubCategoria?.status} setNome={(valor)=> setEditarSubCategoria({ ...editarSubCategoria, nome: valor})} setDescricao={(valor)=> setEditarSubCategoria({ ...editarSubCategoria, descricao: valor})} setCodigo={(valor)=> setEditarSubCategoria({ ...editarSubCategoria, codigo: valor})} setStatus={(valor)=> setEditarSubCategoria({ ...editarSubCategoria, status: valor})} onClickSalvar={updateSubCategoria} onClickCancelar={()=> setEditarSubCategoria(null)}/>
            </div>
        </div>
    )
}
export default Categoriaesub