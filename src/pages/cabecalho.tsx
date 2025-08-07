import { Menulateral } from "./manula";
import Link from "next/link";

export function Cabecalho(){
    return(
        <header className="menu">
            <div className="Paginaprincipal">
                <a href=""><button><img src="logo.png" alt="" /></button></a>
                <ul>
                    <Link href="/"><button className="homebutton">Home</button></Link>
                    <Link href="produtopage"><button className="homebutton">Produtos</button></Link>
                    <Menulateral></Menulateral>
                    <Link href="carrinho"><button className="homebutton">Carrinho</button></Link>
                    <Link href="suporte"><button className="homebutton">Suporte</button></Link>
                </ul>
            </div>
        </header>
    );
}