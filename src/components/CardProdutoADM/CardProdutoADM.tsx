import './CardProdutoADM.css'
import BotaoVerdeEscuro from '../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro';
import BotaoVermelho from '../Botões/BotaoVermelho/BotaoVermelho';

interface CardProdutoADM{
    nome:string;
    descricao:string;
    preco:number;
    categoria:string;
    subcategoria:string;
}

function CardProdutoADM(props: CardProdutoADM){
    return(
        <div className='cardADM'>
            <h3>Nome: {props.nome}</h3>
            <h3>Descrição: {props.descricao}</h3>
            <h3>Preço: R$ {props.preco}</h3>
            <h3>Categoria: {props.categoria}</h3>
            <h3>SubCategoria: {props.subcategoria}</h3>
            <div className='botao'>
                <div>
                    <BotaoVerdeEscuro texto='Editar' />
                </div>
                <div>
                    <BotaoVermelho texto='Excluir'/>
                </div>  
            </div>
            
        </div>
    )
}
export default CardProdutoADM