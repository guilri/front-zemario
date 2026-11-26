import './BotaoVermelho.css'

interface BotaoVermelho{
    texto:string
}

function BotaoVermelho(props: BotaoVermelho){
    return (
    <button className='buttonVermelho'>{props.texto}</button>
    )
}
export default BotaoVermelho