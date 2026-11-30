import './CardProdutoADM.css'
import BotaoVerdeEscuro from '../Botões/BotaoVerdeEscuro/BotaoVerdeEscuro';
import BotaoVermelho from '../Botões/BotaoVermelho/BotaoVermelho';

interface CardProdutoADM{
    nome:string;
    descricao:string;
    preco:number;
    status:boolean;
    imagem:string;
    onClickEditar?: () => void;    // aqui ele vai repetido igual no componente do botao pra funciona, e ele se chama onClickEditar porque tem 2 botoes com o onClick aq e se deixar os dois pegando o mesmo props ele vai bugar e se eu clickar no botao de apagar ele vai la e edita por exemplo
    onClickApagar?: () => void;
}

// na linha 20 o ? 'ATIVO' : 'INDISPONIVEL'   onde era para fechar a chave, serve para indicar o que é oque se o valor for true e false pq é um boolean e ele nao vai mostrar o boolean direto na tela nao sei porque

function CardProdutoADM(props: CardProdutoADM){
    return(
        <div className='cardADM'>
            <div className='imagem'>
                <img src={props.imagem}/>
            </div>         
            <h3>Nome: {props.nome}</h3>
            <h3>Descrição: {props.descricao}</h3>
            <h3>Preço: R$ {props.preco}</h3>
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