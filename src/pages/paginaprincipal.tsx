import { Rodape } from "./rodape";
import { Produto } from "./produto";
import { Cabecalho } from "./cabecalho";

export  function  Paginaprincipal(){
    return(
        <div className="paginaprincipal">
            <Cabecalho></Cabecalho>
            Produtos
            <Produto></Produto>
            <Produto></Produto>
            <Produto></Produto>
            <Rodape></Rodape>
        </div>
        
    );
}