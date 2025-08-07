

export function Produto(){
    let NomeProduto = "RTX 3090";
    let PrecoProduto = 0;
    let Desconto = 0;
    let PrecoFinal = 0;

    return(
        <section className="CardProduto">
            <img src="" alt=""/>
            <span>{NomeProduto}</span>
            <span>{PrecoProduto}</span>
            <span>{Desconto}</span>
            <span>{PrecoFinal}</span>
        </section>
    );
}