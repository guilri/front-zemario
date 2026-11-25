import './BotaoVerdeEscuro.css'

interface BotaoVerdeEscuro{
    texto:string
}

function BotaoVerdeEscuro(props: BotaoVerdeEscuro){
    return (
    <button className='buttonVerdeEscuro'>{props.texto}</button>
    )
}
export default BotaoVerdeEscuro