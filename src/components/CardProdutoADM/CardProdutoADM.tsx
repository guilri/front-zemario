import './CardProdutoADM.css'
import BotaoVerdeEscuro from '../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro';
import BotaoVermelho from '../Botões/BotaoVermelho/BotaoVermelho';

interface CardProdutoADM{
    nome:string;
    descricao:string;
    preco:number;
    status:boolean;
    imagem:string;
    subCategoria:string;
    ingredientes:string;
    onClickEditar?: () => void;
    onClickApagar?: () => void;
}

function CardProdutoADM(props: CardProdutoADM){
    return(
        <div className='cardADM'>
            <div className='imagem'>
                <img src={props.imagem} alt={props.nome}/>
            </div>         
            <h3>Nome: {props.nome}</h3>
            <h3>Descrição: {props.descricao}</h3>
            <h3>Preço: R$ {props.preco}</h3>
            <h3>Ingredientes: {props.ingredientes}</h3>
            <h3>SubCategoria: {props.subCategoria}</h3>
            <h3>Status: {props.status ? 'ATIVO' : 'INDISPONIVEL'}</h3>           
            <div className='botao'>
                <div>
                    <BotaoVerdeEscuro texto='Editar' onClick={props.onClickEditar}/>
                </div>
                <div>
                    <BotaoVermelho texto='Excluir' onClick={props.onClickApagar}/>
                </div>  
            </div>
        </div>
    )
}
export default CardProdutoADM