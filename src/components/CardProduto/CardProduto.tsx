import './CardProduto.css'
import BotaoFundoBranco from '../Botões/BotaoFundoBranco/BotaoFundoBranco'

interface CardProduto{
    nome:string;
    descricao:string;
    preco:number;
    status: boolean;
    imagem: string;
}

function CardProduto(props: CardProduto){
    return (
        <div className='card'>
            <img src={props.imagem}/>     
                <h1>{props.nome}</h1>
                <h2>{props.descricao}</h2>
                <span>Preço: R$ {props.preco} </span>
                {props.status ? (
                    <BotaoFundoBranco texto='+ Adicionar'/>
                ) : (
                    <span className='indisponivel'>Indisponível</span>
                )}
                
        </div>
    )
}
export default CardProduto