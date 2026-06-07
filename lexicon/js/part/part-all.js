/*
		<script>
			var text1='title'
			var mns='mns'
			var mgs='mgs'
			var mds='mds'
			var mas='mas'
			var mnp='mnp'
			var mgp='mgp'
			var mdp='mdp'
			var map='map'

			var fns='fns'
			var fgs='fgs'
			var fds='fds'
			var fas='fas'
			var fnp='fnp'
			var fgp='fgp'
			var fdp='fdp'
			var fap='fap'

			var nns='nns'
			var ngs='ngs'
			var nds='nds'
			var nas='nas'
			var nnp='nnp'
			var ngp='ngp'
			var ndp='ndp'
			var nap='nap'

		</script><script src='js/part/part-all.js'></script>

*/
		document.write("<table class='chart'>");
		document.write("<tr><td colspan='4' class='redcen'>"+text1+"</td></tr>");
		document.write("<tr><td class='y'>&nbsp;</td><td colspan='2' class='cen'>Singular</td><td colspan='2' class='cen'>Plural</td></tr>");
		document.write("<tr><td rowspan='3'class='green'>NOM</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+mns+"</td><td class='m'>"+mnp+"</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+fns+"</td><td class='f'>"+fnp+"</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+nns+"</td><td class='chart'>"+nnp+"</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>GEN</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+mgs+"</td><td class='m'>"+mgp+"</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+fgs+"</td><td class='f'>"+fgp+"</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+ngs+"</td><td class='chart'>"+ngp+"</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>DAT</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+mds+"</td><td class='m'>"+mdp+"<br>"+mdp2+"</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+fds+"</td><td class='f'>"+fdp+"</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+nds+"</td><td class='chart'>"+ndp+"<br>"+ndp2+"</td></tr>");

		document.write("<tr><td rowspan='3'class='green'>ACC</td>");
		document.write("<td class='cen2'>M</td><td class='m'>"+mas+"</td><td class='m'>"+map+"</td></tr>");
		document.write("<tr><td class='cen2'>F</td><td class='f'>"+fas+"</td><td class='f'>"+fap+"</td></tr>");
		document.write("<tr><td class='cen2'>N</td><td class='chart'>"+nas+"</td><td class='chart'>"+nap+"</td></tr>");

		document.write("</table>");
		document.write("<div class='clear'></div>");
