import './BotaoVerdeEscuro.css'

interface BotaoVerdeEscuro{
    texto:string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset'
}

function BotaoVerdeEscuro(props: BotaoVerdeEscuro){
    return (
    <button className='buttonVerdeEscuro' onClick={props.onClick} type={props.type}>{props.texto}</button>
    )
}
export default BotaoVerdeEscuro