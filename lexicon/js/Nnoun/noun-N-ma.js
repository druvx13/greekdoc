/*
noun-N-ma.js

NOM	τέρμα			τέρματα
GEN	τέρματος	τερμάτων
DAT	τέρματι		τέρμασι(ν)
ACC	τέρμα			τέρματα
VOC	τέρμα			τέρματα

NOM	ἐνέργημα		ἐνεργήματα
GEN	ἐνεργήματος	ἐνεργημάτων
DAT	ἐνεργήματι	ἐνεργήμασι(ν)
ACC	ἐνέργημα		ἐνεργήματα
VOC	ἐνέργημα		ἐνεργήματα

			<li><span class='cat'>Forms:</span></li>
		</ul>

		<script>
			var text1='νολόγη'
			var text2='νολογή'
			var text3='νολογη'
		</script><script src='js/Nnoun/noun-N-ma.js'></script>

 */
		document.write("<table class='chart'>");
			document.write("<tr><td colspan='3' class='cen'>Neuter Noun</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Singular</th><th class='chart'>Plural</th></tr>");
			document.write("<tr><td class='green'>NOM</td><td class='chart'>"+text1+"μα</td><td class='chart'>"+text2+"ματα</td></tr>");
			document.write("<tr><td class='green'>GEN</td><td class='chart'>"+text2+"ματος</td><td class='chart'>"+text3+"μάτων</td></tr>");
			document.write("<tr><td class='green'>DAT</td><td class='chart'>"+text2+"ματι</td><td class='chart'>"+text2+"μασι<br>"+text1+"μασιν</td></tr>");
			document.write("<tr><td class='green'>ACC</td><td class='chart'>"+text1+"μα</td><td class='chart'>"+text2+"ματα</td></tr>");
			document.write("<tr><td class='green'>VOC</td><td class='chart'>"+text1+"μα</td><td class='chart'>"+text2+"ματα</td></tr>");

		document.write("</table>");
		document.write("<div class='clear'></div>");
