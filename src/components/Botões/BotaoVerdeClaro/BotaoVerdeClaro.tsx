import './BotaoVerdeClaro.css'

interface BotaoVerdeClaro{
    texto:string;
}

function BotaoVerdeClaro(props: BotaoVerdeClaro){
    return (
    <button className='buttonVerdeClaro'>{props.texto}</button>
    )
}
export default BotaoVerdeClaro