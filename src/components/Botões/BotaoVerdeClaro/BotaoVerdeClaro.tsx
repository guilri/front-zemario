import './BotaoVerdeClaro.css'

interface BotaoVerdeClaro{
    texto:string;
    onClick?: () => void;  // com a interrogaçao ele nao vai pedir o onclick igual se tivesse sem.
    type?: 'button' | 'submit' | 'reset'
}

function BotaoVerdeClaro(props: BotaoVerdeClaro){
    return (
    <button className='buttonVerdeClaro' onClick={props.onClick} type={props.type}>{props.texto}</button>
    )
}
export default BotaoVerdeClaro