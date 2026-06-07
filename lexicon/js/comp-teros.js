//Comparative τερος
/*
		<script>
			var text1="GR1"
			var text2="GR2"
		</script><script src='js/comp-teros.js'></script>
*/

var text1;
var text2;
/*
		document.write("<table class='chart'>");
			document.write("<tr><td colspan='4' class='redcen'>Comparative Adjective</td></tr>");
			document.write("<tr><td colspan='4' class='cen'>Singular</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Masculine</th><th class='chart'>Feminine</th><th class='chart'>Neuter</th></tr>");
			document.write("<tr><td class='green'>NOM</td>");
				document.write("<td class='chart'>"+text1+"τερος</td>");
				document.write("<td class='chart'>"+text2+"τέρα</td>");
				document.write("<td class='chart'>"+text1+"τερον</td>");
			document.write("</tr>");

			document.write("<tr><td class='green'>GEN</td>");
				document.write("<td class='chart'>"+text2+"τέρου</td>");
				document.write("<td class='chart'>"+text2+"τέρας</td>");
				document.write("<td class='chart'>"+text2+"τέρου</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>DAT</td>");
				document.write("<td class='chart'>"+text2+"τέρῳ</td>");
				document.write("<td class='chart'>"+text2+"τέρῃ<br>"+text2+"τέρᾳ</td>");
				document.write("<td class='chart'>"+text2+"τέρῳ</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>ACC</td>");
				document.write("<td class='chart'>"+text1+"τερον</td>");
				document.write("<td class='chart'>"+text2+"τέρην<br>"+text2+"τέραν</td>");
				document.write("<td class='chart'>"+text1+"τερον</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>VOC</td>");
				document.write("<td class='chart'>"+text1+"τερε</td>");
				document.write("<td class='chart'>"+text2+"τέρη<br>"+text2+"τέρα</td>");
				document.write("<td class='chart'>"+text1+"τερε</td>");
			document.write("</tr>");

				document.write("<tr><td colspan='4' class='cen'>Plural</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Masculine</th><th class='chart'>Feminine</th><th class='chart'>Neuter</th></tr>");

			document.write("<tr><td class='green'>NOM</td>");
				document.write("<td class='chart'>"+text1+"τεροι</td>");
				document.write("<td class='chart'>"+text1+"τεραι</td>");
				document.write("<td class='chart'>"+text1+"τερα</td>");
			document.write("</tr>");

			document.write("<tr><td class='green'>GEN</td>");
				document.write("<td class='chart'>"+text2+"τέρων</td>");
				document.write("<td class='chart'>"+text2+"τέρων</td>");
				document.write("<td class='chart'>"+text2+"τέρων</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>DAT</td>");
				document.write("<td class='chart'>"+text2+"τέροις</td>");
				document.write("<td class='chart'>"+text2+"τέραις</td>");
				document.write("<td class='chart'>"+text2+"τέροις</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>ACC</td>");
				document.write("<td class='chart'>"+text2+"τέρους</td>");
				document.write("<td class='chart'>"+text2+"τέρας</td>");
				document.write("<td class='chart'>"+text1+"τερα</td>");
			document.write("</tr>");
 			document.write("<tr><td class='green'>VOC</td>");
				document.write("<td class='chart'>"+text1+"τερος</td>");
				document.write("<td class='chart'>"+text2+"τέρη</td>");
				document.write("<td class='chart'>"+text1+"τερον</td>");
			document.write("</tr>");
 */
 		document.write("</table>");
		document.write("<div class='clear'></div>");
		
		document.write("<table class='chart'>");
		document.write("<tr><td colspan='4' class='redcen'>Comparative Adjective</td></tr>");
		document.write("<tr><td class='y'>&nbsp;</td><td colspan='2' class='cen'>Singular</td><td colspan='2' class='cen'>Plural</td></tr>");
		document.write("<tr><td rowspan='3'class='green'>NOM</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"τερος</td><td class='m'>"+text1+"τεροι</td></tr>");

		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"τέρα</td><td class='f'>"+text1+"τεραι</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"τερον</td><td class='chart'>"+text1+"τερα</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>GEN</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text2+"τέρου</td><td class='m'>"+text2+"τέρων</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"τέρας</td><td class='f'>"+text2+"τέρων</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text2+"τέρου</td><td class='chart'>"+text2+"τέρων</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>DAT</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text2+"τέρῳ</td><td class='m'>"+text2+"τέροις</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"τέρῃ</td><td class='f'>"+text2+"τέραις</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text2+"τέρῳ</td><td class='chart'>"+text2+"τέροις</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>ACC</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"τερον</td><td class='m'>"+text2+"τέρους</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"τέρην<br>"+text2+"τέραν</td><td class='f'>"+text2+"τέρας</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"τερον</td><td class='chart'>"+text1+"τερα</td></tr>");
		
		document.write("<tr><td rowspan='3'class='green'>VOC</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"τερε</td><td class='m'></td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"τέρη</td><td class='f'></td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"τερε</td><td class='chart'></td></tr>");
		
		document.write("<tr><td rowspan='3'class='green'>ADV</td>");
		document.write("<td class='cen2'> </td><td class='adv' colspan='2'>"+text2+"τέρως</td></tr>");

	document.write("</table>");
	document.write("<div class='clear'></div>");

