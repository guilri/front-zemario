import './EditarSubCategoria.css'
import BotaoVerdeEscuro from '../../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro';
import BotaoVermelho from '../../Botões/BotaoVermelho/BotaoVermelho';

interface EditarSubCategoria {
    subCategoria: any
    onClickSalvar: (subCategoriaAtualizada: any) => void
    onClickCancelar: () => void
}

function EditarSubCategoria(props: EditarSubCategoria) {
    if (!props.subCategoria) return null

    function salvar(e: any) {
        e.preventDefault()
        const formData = new FormData(e.target)

        props.onClickSalvar({
            _id: props.subCategoria._id,
            nome: formData.get('nome'),
            descricao: formData.get('descricao'),
            codigo: formData.get('codigo'),
            status: formData.get('status') === 'true',
            Categoria: props.subCategoria.categoria?._id
        })
    }

    return (
        <div className='telaedicao'>
            <form className='inputs' onSubmit={salvar}>
                <h1>Editar SubCategoria</h1>
                <label>Nome:</label>
                <input type='text' name='nome' defaultValue={props.subCategoria.nome} required />
                <label>Descrição:</label>
                <input type='text' name='descricao' defaultValue={props.subCategoria.descricao} required />
                <label>Codigo:</label>
                <input type='text' name='codigo' defaultValue={props.subCategoria.codigo} required />

                <label>Status:</label>
                <select name='status' defaultValue={String(props.subCategoria.status)}>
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
export default EditarSubCategoria