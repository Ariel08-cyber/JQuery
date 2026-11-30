let aleatoire = Math.ceil(Math.random()*100);

function verifierEssai(){
const essai = $("#essai").val();
const section1 = $("#section1");
section1.find("p").fadeOut().remove();
if (essai < aleatoire){
    section1.append("<p>Plus haut !</p>")
}
else if (essai > aleatoire){
    section1.append("<p>Plus bas !</p>")
}

else{
    section1.append("<p>Bravo !</p>")
}
}

$(" button").on("click", function(){
    verifierEssai();
});