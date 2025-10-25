function rechercher()
{
    let valeur= document.frm.rechercher.value;
    let Tab_ordinateurs_bureau = new Array("pc bureau MSI i5 7th","pc bureau gamer vento","pc bureau gamer","pc bureau dell i5","pc bureau asus i5 8th","pc bureau asus i5");
    let a= document.getElementsByClassName("classe1")[0];
    for(let i=0; i<Tab_ordinateurs_bureau.length; i++)
    {
        if(valeur==Tab_ordinateurs_bureau[i])
        {
            a.setAttribute("href","PC Bureau/"+Tab_ordinateurs_bureau[i]+".html");
        }
    }
}