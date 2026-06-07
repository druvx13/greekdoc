//list of participles: μενος</a></dt>
//<script src='js/part/part-mp.js'></script>
//accent on text1; no accent on text2
/*
			<script>
			var heading='zzz'
				var text1='zzz'
				var text2='zzz'
			</script><script src='js/part/part-mp.js'></script>
 */
		document.write("<table class='chart'>");
		document.write("<tr><td colspan='4' class='redcen'>"+heading+"</td></tr>");
		document.write("<tr><td class='y'>&nbsp;</td><td colspan='2' class='cen'>Singular</td><td colspan='2' class='cen'>Plural</td></tr>");
		document.write("<tr><td rowspan='3'class='green'>NOM</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"μενος</td><td class='m'>"+text1+"μενοι</td></tr>");

		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"μένη</td><td class='f'>"+text1+"μεναι</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"μενον</td><td class='chart'>"+text1+"μενα</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>GEN</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text2+"μένου</td><td class='m'>"+text2+"μένων</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"μένης</td><td class='f'>"+text2+"μένων</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text2+"μένου</td><td class='chart'>"+text2+"μένων</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>DAT</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text2+"μένῳ</td><td class='m'>"+text2+"μένοις</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"μένῃ</td><td class='f'>"+text2+"μέναις</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text2+"μένῳ</td><td class='chart'>"+text2+"μένοις</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>ACC</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"μενον</td><td class='m'>"+text2+"μένους</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"μένην</td><td class='f'>"+text2+"μένας</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"μενον</td><td class='chart'>"+text1+"μενα</td></tr>");

	document.write("</table>");
	document.write("<div class='clear'></div>");

/*
		document.write("<table class='chart'>");
		document.write("<tr><td colspan='4' class='redcen'>"+heading+"</td></tr>");
		document.write("<tr><td colspan='4' class='cen'>Singular</td></tr>");
		document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Masculine</th><th class='chart'>Feminine</th><th class='chart'>Neuter</th></tr>");

		document.write("<tr><td class='green'>NOM</td><td class='chart'>"+text1+"μενος</td><td class='chart'>"+text2+"μένη</td><td class='chart'>"+text1+"μενον</td></tr>");
		document.write("<tr><td class='green'>GEN</td><td class='chart'>"+text2+"μένου</td><td class='chart'>"+text2+"μένης</td><td class='chart'>"+text2+"μένου</td></tr>");
		document.write("<tr><td class='green'>DAT</td><td class='chart'>"+text2+"μένῳ</td><td class='chart'>"+text2+"μένῃ</td><td class='chart'>"+text2+"μένῳ</td></tr>");
		document.write("<tr><td class='green'>ACC</td><td class='chart'>"+text1+"μενον</td><td class='chart'>"+text2+"μένην</td><td class='chart'>"+text1+"μενον</td></tr>");

		document.write("<tr><td colspan='4' class='cen'>Plural</td></tr>");
		document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Masculine</th><th class='chart'>Feminine</th><th class='chart'>Neuter</th></tr>");
		document.write("<tr><td class='green'>NOM</td><td class='chart'>"+text1+"μενοι</td><td class='chart'>"+text1+"μεναι</td><td class='chart'>"+text1+"μενα</td></tr>");
		document.write("<tr><td class='green'>GEN</td><td class='chart'>"+text2+"μένων</td><td class='chart'>"+text2+"μένων</td><td class='chart'>"+text2+"μένων</td></tr>");
		document.write("<tr><td class='green'>DAT</td><td class='chart'>"+text2+"μένοις</td><td class='chart'>"+text2+"μέναις</td><td class='chart'>"+text2+"μένοις</td></tr>");
		document.write("<tr><td class='green'>ACC</td><td class='chart'>"+text2+"μένους</td><td class='chart'>"+text2+"μένας</td><td class='chart'>"+text1+"μενα</td></tr>");
 */

