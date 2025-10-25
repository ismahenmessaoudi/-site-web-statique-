function connexion()
{
    let mot='info';
    let nom=document.frm.nom.value;
    let mdp=document.frm.mdp.value;
    let a=document.getElementsByTagName("a")[0];
    if((nom == "") || (mdp == ""))
    {
        alert("Veuillez compléter les champs !");
    }
    else
    if((nom=="mot") && (mdp=="mot"))
    {
        a.setAttribute("href","menu.html");
    }
    else
    {
        alert("Veuillez réssayer ! l'adresse et le mot de passe sont faux !");
    }
}