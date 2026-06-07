//list of participles
//<script src='js/part/part-1aor-act.js'></script>
/*
		<script>
			var heading='Aorist Active Participle'
			var text1='zzz' //accute on stem
			var text2='zzz' //no accent
			var text3='zzz' //circ on penult
		</script><script src='js/part/part-1aor-act.js'></script>
 */

 		document.write("<table class='chart'>");
		document.write("<tr><td colspan='4' class='redcen'>"+heading+"</td></tr>");
		document.write("<tr><td class='y'>&nbsp;</td><td colspan='2' class='cen'>Singular</td><td colspan='2' class='cen'>Plural</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>NOM</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"σας</td><td class='m'>"+text1+"σαντες</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text1+"σασα</td><td class='f'>"+text1+"σασαι</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text3+"σαν</td><td class='chart'>"+text1+"σαντα</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>GEN</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"σαντος</td><td class='m'>"+text2+"σάντων</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"σάσης</td><td class='f'>"+text2+"σασῶν</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"σαντος</td><td class='chart'>"+text2+"σάντων</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>DAT</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"σαντι</td><td class='m'>"+text1+"σασι<br>"+text1+"σασιν</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text2+"σάσῃ</td><td class='f'>"+text2+"σάσαις</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text1+"σαντι</td><td class='chart'>"+text1+"σασι<br>"+text1+"σασιν</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>ACC</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+text1+"σαντα</td><td class='m'>"+text1+"σαντας</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+text1+"σασαν</td><td class='f'>"+text2+"σάσας</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+text3+"σαν</td><td class='chart'>"+text1+"σαντα</td></tr>");

	document.write("</table>");
	document.write("<div class='clear'></div>");

