import './AdicionarProduto.css'
import BotaoVerdeEscuro from '../../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro';
import BotaoVermelho from '../../Botões/BotaoVermelho/BotaoVermelho';


interface AdicionarProduto{
    abertocriacaoProduto: boolean
    listaSubCategoria: any[]
    onClickSalvar: (produto: any) => void
    onClickCancelar: () => void
} 

function AdicionarProduto(props: AdicionarProduto){
    if(!props.abertocriacaoProduto) return null

    function salvar(e: any){
        e.preventDefault()
        const formData = new FormData(e.target)

        props.onClickSalvar({
            nome: formData.get('nome'),
            descricao: formData.get('descricao'),
            preco: Number(String(formData.get('preco')).replace(',','.')),
            subCategoria: formData.get('subCategoria'),
            status: formData.get('status') === 'true',
            imagem: formData.get('imagem'),
            ingredientes: formData.get('ingredientes'),
        })
    }


    return (
        <div className='telaedicao'>
            <form className='inputs' onSubmit={salvar}>   
                <h1>Adicionar Produto</h1>
                <label>Nome:</label>
                <input type='text' name='nome' required/>
                <label>Descrição:</label>
                <input type='text' name='descricao' required/>
                <label>Preco:</label>
                <input type='text' name='preco' required/>
                <label>Ingredientes:</label>
                <input type='text' name='ingredientes' required/>
                <label>Url da imagem:</label>
                <input type='text' name='imagem' required/>

                <label>SubCategoria:</label>
                <select name='subCategoria' required>
                    <option value=''>Selecione uma SubCategoria</option>
                    {props.listaSubCategoria.map((sub: any) => (
                        <option key={sub._id} value={sub._id}>{sub.nome}</option>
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
export default AdicionarProduto