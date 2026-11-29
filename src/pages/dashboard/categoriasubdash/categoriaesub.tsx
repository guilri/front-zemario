import './categoriaesub.css'
import SideBar from '../../../components/SideBar/SideBar'
import NavADM from '../../../components/NavADM/NavADM'
import BotaoVerdeClaro from '../../../components/Botões/BotaoVerdeClaro/BotaoVerdeClaro'
import { useState, useEffect } from 'react'
import { api } from '../../../services/api'
import { useNavigate } from 'react-router-dom'
import AdicionarCategoriaeSub from '../../../components/Adicionar/AdicionarCategoriaeSub/AdicionarCategoriaeSub'
import EditarCategoriaeSub from '../../../components/Editar/EditarCategoriaeSub/EditarCategoriaeSub'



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
        const confirmar = confirm(`Tem certeza que deseja excluir a categoria "&{categoria.nome}"?`)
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
            categoria: novaSubCategoria,
            status: novaSubCategoria.status
        })
        setNovaSubCategoria(null)
        getSubCategorias()
    }

    async function updateSubCategoria() {
        await api.put('/subCategoria', {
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
        const confirmar = confirm(`Tem certeza que deseja excluir a subCategoria "&{subCategoria.nome}"?`)
        if (!confirmar) return
        await api.delete(`/subCategoria/${subCategoria._id}`)
        getSubCategorias()
    }



    return(
        <div>

        </div>
    )
}
export default Categoriaesub