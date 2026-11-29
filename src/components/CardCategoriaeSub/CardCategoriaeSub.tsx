import './CardCategoriaeSub.css'
import BotaoVerdeEscuro from '../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro'
import BotaoVermelho from '../Botões/BotaoVermelho/BotaoVermelho'

interface CardCategoriaeSub{
    nome: string
    descricao: string
    codigo: string
    status: boolean
    categoria?: string
    onClickEditar?: () => void
    onClickApagar?: () => void
}

function CardCategoriaeSub(props: CardCategoriaeSub) {
    return(
        <div className='cardADM'>
            <h3>Nome: {props.nome}</h3>
            <h3>Codigo: {props.codigo}</h3>
            <h3>Descricao: {props.descricao}</h3>
            {props.categoria ? <h3>Categoria: {props.categoria}</h3> : null}
            <h3>Status: {props.status ? 'ATIVO' : 'INDISPONIVEL'}</h3>
            <div className='botao'>
                <div>
                    <BotaoVerdeEscuro texto='Editar' onClick={props.onClickEditar}/>
                </div>
                <div>
                    <BotaoVermelho texto='Excluir' onClick={props.onClickApagar}/>
                </div>
            </div>
        </div>
    )
}
export default CardCategoriaeSub