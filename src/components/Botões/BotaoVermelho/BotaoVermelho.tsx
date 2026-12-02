import './BotaoVermelho.css'

interface BotaoVermelho{
    texto:string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset'
}

function BotaoVermelho(props: BotaoVermelho){
    return (
    <button className='buttonVermelho' onClick={props.onClick} type={props.type}>{props.texto}</button>
    )
}
export default BotaoVermelho