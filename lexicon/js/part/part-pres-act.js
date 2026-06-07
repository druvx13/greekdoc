//list of participles
//<script src='js/part/part-pres-act.js'></script>
/*
			<script>
			var heading='zzz'
			var text1='zzz' //accute on stem
			var text2='zzz' //no accent
			var text3='zzz' //circ on penult
			</script><script src='js/part/part-pres-act.js'></script>
 */

 		document.write("<table class='chart'>");
		document.write("<tr><td colspan='4' class='redcen'>"+heading+"</td></tr>");
		document.write("<tr><td class='y'>&nbsp;</td><td colspan='2' class='cen'>Singular</td><td colspan='2' class='cen'>Plural</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>NOM</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"ων</td><td class='m'>"+text1+"οντες</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text1+"ουσα</td><td class='f'>"+text1+"ουσαι</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text3+"ον</td><td class='chart'>"+text1+"οντα</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>GEN</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"οντος</td><td class='m'>"+text2+"όντων</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"ούσης</td><td class='f'>"+text2+"ουσῶν</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"οντος</td><td class='chart'>"+text2+"όντων</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>DAT</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"οντι</td><td class='m'>"+text1+"ουσι<br>"+text1+"ουσιν</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"ούσῃ</td><td class='f'>"+text2+"ούσαις</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"οντι</td><td class='chart'>"+text1+"ουσι<br>"+text1+"ουσιν</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>ACC</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"οντα</td><td class='m'>"+text1+"οντας</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text1+"ουσαν</td><td class='f'>"+text2+"ούσας</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text3+"ον</td><td class='chart'>"+text1+"οντα</td></tr>");

	document.write("</table>");
	document.write("<div class='clear'></div>");

