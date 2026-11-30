import './AdicionarSubCategoria.css'
import BotaoVerdeEscuro from '../../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro';
import BotaoVermelho from '../../Botões/BotaoVermelho/BotaoVermelho';


interface AdicionarSubCategoria{
    abertocriacaoSubCategoria: boolean
    listaCategorias: any[]
    onClickSalvar: (novaSubCategoria: any) => void
    onClickCancelar: () => void
} 

function AdicionarSubCategoria(props: AdicionarSubCategoria){
    if(!props.abertocriacaoSubCategoria) return null

    function salvar(e: any){
        e.preventDefault()
        const formData = new FormData(e.target)

        props.onClickSalvar({
            nome: formData.get('nome'),
            descricao: formData.get('descricao'),
            codigo: formData.get('codigo'),
            categoria: formData.get('categoria'),
            status: formData.get('status') === 'true'
        })
    }


    return (
        <div className='telaedicao'>
            <form className='inputs' onSubmit={salvar}>   
                <h1>Adicionar SubCategoria</h1>
                <label>Nome:</label>
                <input type='text' name='nome' required/>
                <label>Descrição:</label>
                <input type='text' name='descricao' required/>
                <label>Codigo:</label>
                <input type='text' name='codigo' required/>

                <label>Categoria:</label>
                <select name='categoria' required>
                    <option value=''>Selecione uma Categoria</option>
                    {props.listaCategorias.map((categoria: any) => (
                        <option key={categoria._id} value={categoria._id}>{categoria.nome}</option>
                    ))}
                </select>

                <label>Status:</label>
                <select name='status' defaultValue='true'>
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
export default AdicionarSubCategoria