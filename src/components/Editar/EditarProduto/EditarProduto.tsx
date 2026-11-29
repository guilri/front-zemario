import './EditarProduto.css'
import BotaoVerdeEscuro from '../../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro';
import BotaoVermelho from '../../Botões/BotaoVermelho/BotaoVermelho';

interface EditarProduto{
    abertoedicaoProduto: boolean
    nome:string;
    descricao:string;
    preco:number;
    status:boolean;
    setNome: (valor: string) => void
    setDescricao: (valor: string) => void
    setPreco: (valor: number) => void
    setStatus: (valor: boolean) => void
    onClickSalvar: () => void
    onClickCancelar: () => void
}


function EditarProduto(props: EditarProduto){
    if (!props.abertoedicaoProduto) return null

    function mudarStatus(statusSelecionado: string){      // serve pra pegar a string la do select e transformar em boolean denovo,pq foi transformado em texto pra usar no select
        if (statusSelecionado === 'true'){
            props.setStatus(true)
        } else {
            props.setStatus(false)
        }
    }


    return(            // na parte de status tem o string la antes do props para transformar o bolean em texto para usar no select e saber qual que é pra deixa marcada quando abri ele
        <div className='telaedicao'>
            <div className='inputs'>
                <h1>Editar Produto</h1>
                <label>Nome:</label>
                <input type='text' value={props.nome} onChange={(e) => props.setNome(e.target.value)}/>
                <label>Descrição:</label>
                <input type='text' value={props.descricao} onChange={(e) => props.setDescricao(e.target.value)}/>
                <label>Preço: R$ </label>
                <input type='text' value={props.preco} onChange={(e) => props.setPreco(Number(e.target.value))}/>
                <label>status:</label>
                <select value={String(props.status)} onChange={(e) => mudarStatus(e.target.value)}>
                    <option value='true'>ATIVO</option>
                    <option value='false'>INDISPONIVEL</option>
                </select>
            </div>
            <div className='botoes'>
                <BotaoVerdeEscuro texto='Salvar' onClick={props.onClickSalvar}/>
                <BotaoVermelho texto='Cancelar' onClick={props.onClickCancelar}/>
            </div>
        </div>
    )
}
export default EditarProduto