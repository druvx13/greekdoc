//Superlative tatos
/*
			<script>
			var text1='GR1'
			var text2='GR2'
			</script><script src='js/super-tatos.js'></script>
 */

var text1;
var text2;
/*
		document.write("<table class='chart'>");
			document.write("<tr><td colspan='4' class='redcen'>Superlative Adjective</td></tr>");
			document.write("<tr><td colspan='4' class='cen'>Singular</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Masculine</th><th class='chart'>Feminine</th><th class='chart'>Neuter</th></tr>");
			document.write("<tr><td class='green'>NOM</td>");
				document.write("<td class='chart'>"+text1+"τατος</td>");
				document.write("<td class='chart'>"+text2+"τάτη</td>");
				document.write("<td class='chart'>"+text1+"τατον</td>");
			document.write("</tr>");

			document.write("<tr><td class='green'>GEN</td>");
				document.write("<td class='chart'>"+text2+"τάτου</td>");
				document.write("<td class='chart'>"+text2+"τάτης</td>");
				document.write("<td class='chart'>"+text2+"τάτου</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>DAT</td>");
				document.write("<td class='chart'>"+text2+"τάτῳ</td>");
				document.write("<td class='chart'>"+text2+"τάτῃ</td>");
				document.write("<td class='chart'>"+text2+"τάτῳ</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>ACC</td>");
				document.write("<td class='chart'>"+text1+"τατον</td>");
				document.write("<td class='chart'>"+text2+"τάτην</td>");
				document.write("<td class='chart'>"+text1+"τατον</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>VOC</td>");
				document.write("<td class='chart'>"+text1+"τατε</td>");
				document.write("<td class='chart'>"+text2+"τάτη</td>");
				document.write("<td class='chart'>"+text1+"τατε</td>");
			document.write("</tr>");

				document.write("<tr><td colspan='4' class='cen'>Plural</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Masculine</th><th class='chart'>Feminine</th><th class='chart'>Neuter</th></tr>");

			document.write("<tr><td class='green'>NOM</td>");
				document.write("<td class='chart'>"+text1+"τατοι</td>");
				document.write("<td class='chart'>"+text1+"ταται</td>");
				document.write("<td class='chart'>"+text1+"τατα</td>");
			document.write("</tr>");

			document.write("<tr><td class='green'>GEN</td>");
				document.write("<td class='chart'>"+text2+"τάτων</td>");
				document.write("<td class='chart'>"+text2+"τάτων</td>");
				document.write("<td class='chart'>"+text2+"τάτων</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>DAT</td>");
				document.write("<td class='chart'>"+text2+"τάτοις</td>");
				document.write("<td class='chart'>"+text2+"τάταις</td>");
				document.write("<td class='chart'>"+text2+"τάτοις</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>ACC</td>");
				document.write("<td class='chart'>"+text2+"τάτους</td>");
				document.write("<td class='chart'>"+text2+"τάτας</td>");
				document.write("<td class='chart'>"+text1+"τατα</td>");
			document.write("</tr>");
 			document.write("<tr><td class='green'>VOC</td>");
				document.write("<td class='chart'>"+text1+"τατος</td>");
				document.write("<td class='chart'>"+text2+"τάτη</td>");
				document.write("<td class='chart'>"+text1+"τατον</td>");
			document.write("</tr>");

			document.write("</table>");
		document.write("<div class='clear'></div>");
*/		
		
		document.write("<table class='chart'>");
		document.write("<tr><td colspan='4' class='redcen'>Superlative Adjective</td></tr>");
		document.write("<tr><td class='y'>&nbsp;</td><td colspan='2' class='cen'>Singular</td><td colspan='2' class='cen'>Plural</td></tr>");
		document.write("<tr><td rowspan='3'class='green'>NOM</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"τατος</td><td class='m'>"+text1+"τατοι</td></tr>");

		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"τάτη</td><td class='f'>"+text1+"ταται</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"τατον</td><td class='chart'>"+text1+"τατα</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>GEN</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text2+"τάτου</td><td class='m'>"+text2+"τάτων</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"τάτης</td><td class='f'>"+text2+"τάτων</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text2+"τάτου</td><td class='chart'>"+text2+"τάτων</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>DAT</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text2+"τάτῳ</td><td class='m'>"+text2+"τάτοις</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"τάτῃ</td><td class='f'>"+text2+"τάταις</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text2+"τάτῳ</td><td class='chart'>"+text2+"τάτοις</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>ACC</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"τατον</td><td class='m'>"+text2+"τάτους</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"τάτην</td><td class='f'>"+text2+"τάτας</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"τατον</td><td class='chart'>"+text1+"τατα</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>VOC</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"τατε</td><td class='m'></td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"τάτη</td><td class='f'></td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"τατε</td><td class='chart'></td></tr>");

	document.write("</table>");
	document.write("<div class='clear'></div>");
		
		
		
