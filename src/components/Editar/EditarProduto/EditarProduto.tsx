import './EditarProduto.css'
import BotaoVerdeEscuro from '../../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro';
import BotaoVermelho from '../../Botões/BotaoVermelho/BotaoVermelho';

interface EditarProduto {
    produto: any
    onClickSalvar: (produtoAtualizado: any) => void
    onClickCancelar: () => void
}

function EditarProduto(props: EditarProduto) {
    if (!props.produto) return null

    function salvar(e: any) {
        e.preventDefault()
        const formData = new FormData(e.target)

        props.onClickSalvar({
            _id: props.produto._id,
            nome: formData.get('nome'),
            descricao: formData.get('descricao'),
            preco: Number(String(formData.get('preco')).replace(',','.')),
            status: formData.get('status') === 'true',
            subCategoria: props.produto.subCategoria?._id,
            imagem: formData.get('imagem'),
            ingredientes: formData.get('ingredientes'),
        })
    }

    return (
        <div className='telaedicao'>
            <form className='inputs' onSubmit={salvar}>
                <h1>Editar Produto</h1>
                <label>Nome:</label>
                <input type='text' name='nome' defaultValue={props.produto.nome} required />
                <label>Descrição:</label>
                <input type='text' name='descricao' defaultValue={props.produto.descricao} required />
                <label>Ingredientes:</label>
                <input type='text' name='ingredientes' defaultValue={props.produto.ingredientes} required />
                <label>Preço:</label>
                <input type='text' name='preco' defaultValue={props.produto.preco} required />
                <label>Url da imagem:</label>
                <input type='text' name='imagem' defaultValue={props.produto.imagem} required/>

                <label>Status:</label>
                <select name='status' defaultValue={String(props.produto.status)}>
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
export default EditarProduto