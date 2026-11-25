import './CardProduto.css'
import BotaoFundoBranco from '../Botões/BotaoFundoBranco/BotaoFundoBranco'
import bannerfoto from '../../assets/bannerfoto.jpg'

interface CardProduto{
    nome:string;
    descricao:string;
    preco:number;
}

function CardProduto(props: CardProduto){
    return (
        <div className='card'>
            <img src={bannerfoto}/>     
                <h1>{props.nome}</h1>
                <h2>Descrição: {props.descricao}</h2>
                <span>Preço: {props.preco} </span>
                <BotaoFundoBranco texto='+ Adicionar'/>
        </div>
    )
}
export default CardProduto