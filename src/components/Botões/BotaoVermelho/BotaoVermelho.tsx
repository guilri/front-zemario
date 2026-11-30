import './BotaoVermelho.css'

interface BotaoVermelho{
    texto:string;
    onClick?: () => void;  // com a interrogaçao ele nao vai pedir o onclick igual se tivesse sem.
    type?: 'button' | 'submit' | 'reset'
}

function BotaoVermelho(props: BotaoVermelho){
    return (
    <button className='buttonVermelho' onClick={props.onClick} type={props.type}>{props.texto}</button>
    )
}
export default BotaoVermelho