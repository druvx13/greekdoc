/*
			<script>var text='fa'</script><script src='js/noun/Nom.js'></script>
 */

var text;

switch (text) {
 case "f":
 newtext = "Noun: Nom Sing Fem";
 break;
 case "fp":
 newtext = "Noun: Nom Plur Fem";
 break;
 case "fpd":
 newtext = "Noun: Nom Plur Fem; Noun: Dat Sing Fem";
 break;
 case "fa":
 newtext = "Noun: Nom Sing Fem; Acc Plur Fem";
 break;
 case "mf":
 newtext = "Noun: Nom Sing Masc/Fem";
 break;
 case "mfp":
 newtext = "Noun: Nom Plur Masc/Fem";
 break;
 case "m":
 newtext = "Noun: Nom/Voc Sing Masc";
 break;
 case "mp":
 newtext = "Noun: Nom Plur Masc";
 break;
 case "map":
 newtext = "Noun: Nom/Acc Plur Masc";
 break;
 case "n":
 newtext = "Noun: Nom/Acc Sing Neut";
 break;
 case "np":
 newtext = "Noun: Nom/Acc Plur Neut";
 break;

}

document.write("<li><span class='cat'>Parse:</span> <span class='parse'>"+newtext+"</span></li>");

