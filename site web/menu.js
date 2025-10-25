function activer()
{
    let valeur= document.getElementById("select").options[select.selectedIndex].value;
    document.frm.rechercher.disabled=false;
}

function rechercher()
{
    let valeur_sélectionnée = document.getElementById("select").options[select.selectedIndex].value;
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

    let Tab_PCs= new Array("huawei d15","hp i7","hp i5","hp i3","dell i7","dell i5","dell core 4","asus i7","asus i5 10th","acer i7","acer i5","acer i3");
    for(let i=0; i<Tab_PCs.length; i++)
    {
        if(valeur==Tab_PCs[i])
        {
            a.setAttribute("href","PC Portable/"+Tab_PCs[i]+".html");
        }
    }

    let Tab_Peripheriques= new Array("souris","micro","manette","imprimante","clavier","casque");
    for(let i=0; i<Tab_Peripheriques.length; i++)
    {
        if(valeur==Tab_Peripheriques[i])
        {
            a.setAttribute("href","Accessoires ordinateur/"+Tab_Peripheriques[i]+".html");
        }
    }

    let Tab_Smartphones= new Array("samsung","honor","apple");
    for(let i=0; i<Tab_Smartphones.length; i++)
    {
        if(valeur==Tab_Smartphones[i])
        {
            a.setAttribute("href","smartphone/"+Tab_Smartphones[i]+".html");
        }
    }

    let Tab_Stockage= new Array("usb","processeur","disqueDur","carteMemoire");
    for(let i=0; i<Tab_Stockage.length; i++)
    {
        if(valeur==Tab_Stockage[i])
        {
            a.setAttribute("href","stockage/"+Tab_Stockage[i]+".html");
        }
    }
}
