import './categoriaesub.css'
import SideBar from '../../../components/SideBar/SideBar'
import NavADM from '../../../components/NavADM/NavADM'
import BotaoVerdeClaro from '../../../components/Botões/BotaoVerdeClaro/BotaoVerdeClaro'
import { useState, useEffect } from 'react'
import { api } from '../../../services/api'
import { useNavigate } from 'react-router-dom'
import AdicionarCategoria from '../../../components/Adicionar/AdicionarCategoria/AdicionarCategoria'
import AdicionarSubCategoria from '../../../components/Adicionar/AdicionarSubCategoria/AdicionarSubCategoria'
import EditarCategoria from '../../../components/Editar/EditarCategoria/EditarCategoria'
import EditarSubCategoria from '../../../components/Editar/EditarSubCategoria/EditarSubCategoria'
import CardCategoriaeSub from '../../../components/CardCategoriaeSub/CardCategoriaeSub'



function Categoriaesub(){

    const navigate = useNavigate()
    const[categorias, setCategorias] = useState<any[]>([])
    const[subCategorias, setSubCategorias] = useState<any[]>([])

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



    const [abrirCriacaoCategoria, setAbrirCriacaoCategoria] = useState(false)
    const [editarCategoria, setEditarCategoria] = useState<any>(null)

    async function createCategoria(novaCategoria: any) {
        await api.post('/categoria', novaCategoria)
        setAbrirCriacaoCategoria(false)
        getCategorias()
    }

    async function updateCategoria(categoriaEditada: any) {
        await api.put(`/categoria/${editarCategoria._id}`, categoriaEditada)
        setEditarCategoria(null)
        getCategorias()
    }

    async function deleteCategoria(categoria: any){
        const confirmar = confirm(`Tem certeza que deseja excluir a categoria "${categoria.nome}"?`)
        if (!confirmar) return
        await api.delete(`/categoria/${categoria._id}`)
        getCategorias()
    }



    const [abrirCriacaoSubCategoria, setAbrirCriacaoSubCategoria] = useState(false)
    const [editarSubCategoria, setEditarSubCategoria] = useState<any>(null)

    async function createSubCategoria(novaSubCategoria: any) {
        await api.post('/subCategoria', novaSubCategoria)
        setAbrirCriacaoSubCategoria(false)
        getSubCategorias()
    }

    async function updateSubCategoria(subCategoriaEditada: any) {
        await api.put(`/subCategoria/${editarSubCategoria._id}`, subCategoriaEditada)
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
                    <div className='debaixoNavtexto'>
                        <h1>Categorias e SubCategoria</h1>
                        <small>Gerenciamento das categorias e subcategorias</small>
                    </div>
                    <div className='debaixoNavbotoes'>
                        <BotaoVerdeClaro texto='Voltar para Cardapio' onClick={() => navigate("/app/cardapiodash")}/>
                        <BotaoVerdeClaro texto='+ ADICIONAR CATEGORIA' onClick={() => setAbrirCriacaoCategoria(true)}/>
                        <BotaoVerdeClaro texto='+ ADICIONAR SUBCATEGORIA' onClick={() => setAbrirCriacaoSubCategoria(true)}/>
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
                <AdicionarCategoria abertocriacaoCategoria={abrirCriacaoCategoria}  onClickSalvar={createCategoria}  onClickCancelar={() => setAbrirCriacaoCategoria(false)} />
                <AdicionarSubCategoria abertocriacaoSubCategoria={abrirCriacaoSubCategoria}  listaCategorias={categorias}  onClickSalvar={createSubCategoria}  onClickCancelar={() => setAbrirCriacaoSubCategoria(false)} />
                <EditarCategoria categoria={editarCategoria}  onClickSalvar={updateCategoria}  onClickCancelar={() => setEditarCategoria(null)} />
                <EditarSubCategoria subCategoria={editarSubCategoria}  onClickSalvar={updateSubCategoria}  onClickCancelar={() => setEditarSubCategoria(null)} />
            </div>
        </div>
    )
}
export default Categoriaesub