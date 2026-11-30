import './BotaoFundoBranco.css'

interface BotaoFundoBranco{
    texto: string    // da pra deixar sem a interface que vai funcionar tambem o props, mas assim é o jeito certo, quando se usa ela o texto tambem se torna obrigatorio para usar o botao
    onClick?: () => void;  // com a interrogaçao ele nao vai pedir o onclick igual se tivesse sem.
    type?: 'button' | 'submit' | 'reset'
}

function BotaoFundoBranco(props: BotaoFundoBranco){
    return (
    <button className='buttonBranco' onClick={props.onClick} type={props.type}>{props.texto}</button>     // lembrar de sempre colocar a classname diferente para cada botao, que por algum motivo se deixar igual ele escolhe so 1 estilo e usa so 1
)
}
export default BotaoFundoBranco