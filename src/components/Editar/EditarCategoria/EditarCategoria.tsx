import './EditarCategoria.css'
import BotaoVerdeEscuro from '../../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro';
import BotaoVermelho from '../../Botões/BotaoVermelho/BotaoVermelho';

interface EditarCategoria {
    categoria: any
    onClickSalvar: (categoriaAtualizada: any) => void
    onClickCancelar: () => void
}

function EditarCategoria(props: EditarCategoria) {
    if (!props.categoria) return null

    function salvar(e: any) {
        e.preventDefault()
        const formData = new FormData(e.target)

        props.onClickSalvar({
            _id: props.categoria._id,
            nome: formData.get('nome'),
            descricao: formData.get('descricao'),
            codigo: formData.get('codigo'),
            status: formData.get('status') === 'true',
        })
    }

    return (
        <div className='telaedicao'>
            <form className='inputs' onSubmit={salvar}>
                <h1>Editar Categoria</h1>
                <label>Nome:</label>
                <input type='text' name='nome' defaultValue={props.categoria.nome} required />
                <label>Descrição:</label>
                <input type='text' name='descricao' defaultValue={props.categoria.descricao} required />
                <label>Codigo:</label>
                <input type='text' name='codigo' defaultValue={props.categoria.codigo} required />

                <label>Status:</label>
                <select name='status' defaultValue={String(props.categoria.status)}>
                    <option value='true'>ATIVO</option>
                    <option value='false'>INDISPONIVEL</option>
                </select>

                <div className='botoes'>
                    <BotaoVerdeEscuro texto='Salvar' type='submit' />
                    <BotaoVermelho texto='Cancelar' type='button' onClick={props.onClickCancelar} />
                </div>
            </form>
        </div>
    )
}
export default EditarCategoria