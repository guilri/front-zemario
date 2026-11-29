import './AdicionarCategoriaeSub.css'
import BotaoVerdeEscuro from "../../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro";
import BotaoVermelho from "../../Botões/BotaoVermelho/BotaoVermelho";

interface AdicionarCategoriaeSub {
    adicionaraberto: boolean
    titulo: string
    nome: string
    descricao: string
    codigo: string
    status: boolean
    categoria?: string
    listaCategorias?: any[]
    setNome: (valor: string) => void
    setDescricao: (valor: string) => void
    setCodigo:(valor: string) => void
    setStatus:(valor: boolean) => void
    setCategoria?:(valor: string) => void
    onClickSalvar: () => void
    onClickCancelar: () => void
}

function AdicionarCategoriaeSub(props: AdicionarCategoriaeSub){
    if (!props.adicionaraberto) return null
    function mudarStatus(statusSelecionado: string) {
        if (statusSelecionado === 'true'){
            props.setStatus(true)
        } else {
            props.setStatus(false)
        }
    }

    return (
        <div className="telaedicao">
            <div className="inputs">
                <h1>{props.titulo}</h1>
                <label>Nome:</label>
                <input type="text" value={props.nome} onChange={(e) => props.setNome(e.target.value)}/>
                <label>Descricao:</label>
                <input type="text" value={props.descricao} onChange={(e) => props.setDescricao(e.target.value)}/>
                <label>Codigo:</label>
                <input type="text" value={props.codigo} onChange={(e) => props.setCodigo(e.target.value)}/>
                <label>Status:</label>
                <select value={String(props.status)} onChange={(e) => mudarStatus(e.target.value)}>
                    <option value='true'>ATIVO</option>
                    <option value='false'>INDISPONIVEL</option>
                </select>
                {props.listaCategorias ? (
                    <>
                        <label>Categoria:</label>
                        <select value={props.categoria} onChange={(e) => props.setCategoria?.(e.target.value)}>
                            <option value=''>Selecione uma Categoria</option>
                            {props.listaCategorias.map((categoria:any) =>(
                                <option key={categoria._id} value={categoria._id}>{categoria.nome}</option>
                            ))}
                        </select>    
                    
                    </>
                ) : null }
            </div>
            <div className="botoes">
                    <BotaoVerdeEscuro texto="Salvar" onClick={props.onClickSalvar}/>
                    <BotaoVermelho texto="Cancelar" onClick={props.onClickCancelar}/>
                </div>
        </div>
    )
}
export default AdicionarCategoriaeSub