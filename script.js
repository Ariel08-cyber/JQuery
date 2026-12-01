let aleatoire = Math.ceil(Math.random()*100);

function verifierEssai(){
const essai = $("#essai").val();
const section1 = $("#section1");
const nombre = $(".nombre")
section1.find("p").fadeOut().remove();
if (essai < aleatoire){
    section1.append("<p>Plus haut !</p>")
    nombre.each(function (){
        if ($(this).attr("id") <= essai){
            $(this).remove()
        }
    })
}
else if (essai > aleatoire){
    section1.append("<p>Plus bas !</p>")
    nombre.each(function (){
        if ($(this).attr("id") >= essai){
            $(this).remove()
        }
    })
}

else{
    section1.append("<p>Bravo !</p>")
}
}

$(" button").on("click", function(){
    verifierEssai();
});