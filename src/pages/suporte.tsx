import { Cabecalho } from "./cabecalho";
import Link from "next/link";

export default function Suporte(){
    return(
        <main>
            <Cabecalho></Cabecalho>
            <div className="SuporteDiv">Equipe de suporte</div>
        </main>
    );
}