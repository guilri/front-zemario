import './BotaoFundoBranco.css'

interface BotaoFundoBranco{
    texto: string    // da pra deixar sem a interface que vai funcionar tambem o props, mas assim é o jeito certo, quando se usa ela o texto tambem se torna obrigatorio para usar o botao
}

function BotaoFundoBranco(props: BotaoFundoBranco){
    return (
    <button className='buttonBranco'>{props.texto}</button>     // lembrar de sempre colocar a classname diferente para cada botao, que por algum motivo se deixar igual ele escolhe so 1 estilo e usa so ele
)
}
export default BotaoFundoBranco