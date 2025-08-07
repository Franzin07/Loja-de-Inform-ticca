import { Cabecalho } from "./cabecalho";
import { Produto } from "./produto";
import Link from "next/link";

export default function Produtopage(){
    return(
        <main>
            <Cabecalho></Cabecalho>

            <div className="ProdutoDiv">
            <Produto></Produto>
            <Produto></Produto>
            <Produto></Produto>
            </div>
        </main>
    );
}