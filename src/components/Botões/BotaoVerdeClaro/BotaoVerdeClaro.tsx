import './BotaoVerdeClaro.css'

interface BotaoVerdeClaro{
    texto:string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset'
}

function BotaoVerdeClaro(props: BotaoVerdeClaro){
    return (
    <button className='buttonVerdeClaro' onClick={props.onClick} type={props.type}>{props.texto}</button>
    )
}
export default BotaoVerdeClaro