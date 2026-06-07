//Superlative istos
/*
			<script>
			var text1='GR1'
			var text2='GR2'
			</script><script src='js/super-istos.js'></script>

<a id="greek">greek</a>

 */

var text1;
var text2;
/*
		document.write("<table class='chart'>");
			document.write("<tr><td colspan='4' class='redcen'>Superlative Adjective</td></tr>");
			document.write("<tr><td colspan='4' class='cen'>Singular</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Masculine</th><th class='chart'>Feminine</th><th class='chart'>Neuter</th></tr>");
			document.write("<tr><td class='green'>NOM</td>");
				document.write("<td class='chart'>"+text1+"ιστος</td>");
				document.write("<td class='chart'>"+text2+"ίστη</td>");
				document.write("<td class='chart'>"+text1+"ιστον</td>");
			document.write("</tr>");

			document.write("<tr><td class='green'>GEN</td>");
				document.write("<td class='chart'>"+text2+"ίστου</td>");
				document.write("<td class='chart'>"+text2+"ίστης</td>");
				document.write("<td class='chart'>"+text2+"ίστου</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>DAT</td>");
				document.write("<td class='chart'>"+text2+"ίστῳ</td>");
				document.write("<td class='chart'>"+text2+"ίστῃ</td>");
				document.write("<td class='chart'>"+text2+"ίστῳ</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>ACC</td>");
				document.write("<td class='chart'>"+text1+"ιστον</td>");
				document.write("<td class='chart'>"+text2+"ίστην</td>");
				document.write("<td class='chart'>"+text1+"ιστον</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>VOC</td>");
				document.write("<td class='chart'>"+text1+"ιστε</td>");
				document.write("<td class='chart'>"+text2+"ίστη</td>");
				document.write("<td class='chart'>"+text1+"ιστε</td>");
			document.write("</tr>");

				document.write("<tr><td colspan='4' class='cen'>Plural</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Masculine</th><th class='chart'>Feminine</th><th class='chart'>Neuter</th></tr>");

			document.write("<tr><td class='green'>NOM</td>");
				document.write("<td class='chart'>"+text1+"ιστοι</td>");
				document.write("<td class='chart'>"+text1+"ισται</td>");
				document.write("<td class='chart'>"+text1+"ιστα</td>");
			document.write("</tr>");

			document.write("<tr><td class='green'>GEN</td>");
				document.write("<td class='chart'>"+text2+"ίστων</td>");
				document.write("<td class='chart'>"+text2+"ίστων</td>");
				document.write("<td class='chart'>"+text2+"ίστων</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>DAT</td>");
				document.write("<td class='chart'>"+text2+"ίστοις</td>");
				document.write("<td class='chart'>"+text2+"ίσταις</td>");
				document.write("<td class='chart'>"+text2+"ίστοις</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>ACC</td>");
				document.write("<td class='chart'>"+text2+"ίστους</td>");
				document.write("<td class='chart'>"+text2+"ίστας</td>");
				document.write("<td class='chart'>"+text1+"ιστα</td>");
			document.write("</tr>");
			document.write("<tr><td class='green'>VOC</td>");
				document.write("<td class='chart'>"+text1+"ιστος</td>");
				document.write("<td class='chart'>"+text2+"ίστη</td>");
				document.write("<td class='chart'>"+text1+"ιστον</td>");
			document.write("</tr>");
			document.write("</table>");
		document.write("<div class='clear'></div>");
 */

		
		document.write("<table class='chart'>");
		document.write("<tr><td colspan='4' class='redcen'>Superlative Adjective</td></tr>");
		document.write("<tr><td class='y'>&nbsp;</td><td colspan='2' class='cen'>Singular</td><td colspan='2' class='cen'>Plural</td></tr>");
		document.write("<tr><td rowspan='3'class='green'>NOM</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"ιστος</td><td class='m'>"+text1+"ιστοι</td></tr>");

		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"ίστη</td><td class='f'>"+text1+"ισται</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"ιστον</td><td class='chart'>"+text1+"ιστα</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>GEN</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text2+"ίστου</td><td class='m'>"+text2+"ίστων</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"ίστης</td><td class='f'>"+text2+"ίστων</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text2+"ίστου</td><td class='chart'>"+text2+"ίστων</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>DAT</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text2+"ίστῳ</td><td class='m'>"+text2+"ίστοις</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"ίστῃ</td><td class='f'>"+text2+"ίσταις</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text2+"ίστῳ</td><td class='chart'>"+text2+"ίστοις</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>ACC</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"ιστον</td><td class='m'>"+text2+"ίστους</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"ίστην</td><td class='f'>"+text2+"ίστας</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"ιστον</td><td class='chart'>"+text1+"ιστα</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>VOC</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"ιστε</td><td class='m'></td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"ίστη</td><td class='f'></td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"ιστε</td><td class='chart'></td></tr>");

	document.write("</table>");
	document.write("<div class='clear'></div>");
		

