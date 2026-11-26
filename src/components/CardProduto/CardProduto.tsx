import './CardProduto.css'
import BotaoFundoBranco from '../Botões/BotaoFundoBranco/BotaoFundoBranco'
import bannerfoto from '../../assets/bannerfoto.jpg'

interface CardProduto{
    nome:string;
    descricao:string;
    preco:number;
    status: boolean;
}

function CardProduto(props: CardProduto){
    return (
        <div className='card'>
            <img src={bannerfoto}/>     
                <h1>{props.nome}</h1>
                <h2>{props.descricao}</h2>
                <span>Preço: R$ {props.preco} </span>
                {props.status ? (                      // aq é um if ternalio la, que se for true no caso a primeira condicao ele deixa mostrando o botao, e se for false que é o equivalente a indisponivel tira o botao da tela e mostra indisponivel no lugar do botao
                    <BotaoFundoBranco texto='+ Adicionar'/>
                ) : (
                    <span className='indisponivel'>Indisponível</span>
                )}
                
        </div>
    )
}
export default CardProduto