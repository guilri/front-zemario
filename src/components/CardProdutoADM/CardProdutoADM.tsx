import './CardProdutoADM.css'
import BotaoVerdeEscuro from '../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro';
import BotaoVermelho from '../Botões/BotaoVermelho/BotaoVermelho';

interface CardProdutoADM{
    nome:string;
    descricao:string;
    preco:number;
    status:boolean;
}

// na linha 20 o ? 'ATIVO' : 'INDISPONIVEL'   onde era para fechar a chave, serve para indicar o que é oque se o valor for true e false pq é um boolean e ele nao vai mostrar o boolean direto na tela nao sei porque

function CardProdutoADM(props: CardProdutoADM){
    return(
        <div className='cardADM'>
            <h3>Nome: {props.nome}</h3>
            <h3>Descrição: {props.descricao}</h3>
            <h3>Preço: R$ {props.preco}</h3>
            <h3>Status: {props.status ? 'ATIVO' : 'INDISPONIVEL'}</h3>           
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