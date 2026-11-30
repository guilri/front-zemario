import './BotaoVerdeEscuro.css'

interface BotaoVerdeEscuro{
    texto:string;
    onClick?: () => void;  // com a interrogaçao ele nao vai pedir o onclick igual se tivesse sem.
    type?: 'button' | 'submit' | 'reset'
}

function BotaoVerdeEscuro(props: BotaoVerdeEscuro){
    return (
    <button className='buttonVerdeEscuro' onClick={props.onClick} type={props.type}>{props.texto}</button>
    )
}
export default BotaoVerdeEscuro