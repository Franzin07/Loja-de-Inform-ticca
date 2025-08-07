import { Cabecalho } from "./cabecalho";
import Link from "next/link";

export default function Carrinho(){
    let itensCarrinho = "RTX 5060";
   
    return(
        <main>
            <Cabecalho></Cabecalho>
            <div className="CarrinhoText">Seu Carrinho  
            {itensCarrinho}
            </div>
        </main>
    );
}