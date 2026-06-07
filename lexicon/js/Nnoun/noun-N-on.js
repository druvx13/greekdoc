/* 3-syllables
'+text1+'=acute on antepenult
'+text2+'=acute on penult

Neuter Noun
 	Singular	Plural
NOM	ἔνεδρον	ἐνέδρα
GEN	ἐνέδρου	ἐνεδρῶν
DAT	ἐνέδρῳ	ἐνέδροις
ACC	ἔνεδρον	ἐνέδρα
VOC	ἔνεδρον	ἐνέδρα

			<script>
			var text1='antipenult'
			var text2='penult'
			var text3='ultima'
			</script><script src='js/Nnoun/noun-N-on.js'></script>
 */
		document.write("<table class='chart'>");
			document.write("<tr><td colspan='3' class='cen'>Neuter Noun</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Singular</th><th class='chart'>Plural</th></tr>");
			document.write("<tr><td class='green'>NOM</td><td class='chart'>"+text1+"ον</td><td class='chart'>"+text2+"α</td></tr>");
			document.write("<tr><td class='green'>GEN</td><td class='chart'>"+text2+"ου</td><td class='chart'>"+text3+"ῶν</td></tr>");
			document.write("<tr><td class='green'>DAT</td><td class='chart'>"+text2+"ῳ</td><td class='chart'>"+text2+"οις</td></tr>");
			document.write("<tr><td class='green'>ACC</td><td class='chart'>"+text1+"ον</td><td class='chart'>"+text2+"α</td></tr>");
			document.write("<tr><td class='green'>VOC</td><td class='chart'>"+text1+"ον</td><td class='chart'>"+text2+"α</td></tr>");
		document.write("</table>");
		document.write("<div class='clear'></div>");
