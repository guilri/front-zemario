import './BotaoVermelho.css'

interface BotaoVermelho{
    texto:string;
    onClick?: () => void;  // com a interrogaçao ele nao vai pedir o onclick igual se tivesse sem.
}

function BotaoVermelho(props: BotaoVermelho){
    return (
    <button className='buttonVermelho' onClick={props.onClick}>{props.texto}</button>
    )
}
export default BotaoVermelho