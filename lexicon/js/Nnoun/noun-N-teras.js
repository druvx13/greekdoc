/*
Neuter Noun
 	Singular	Plural
NOM	τέρας		τέρατα
GEN	τέρατος	τεράτων
DAT	τέρατι	τέρασι(ν)
ACC	τέρας		τέρατα
VOC	τέρας		τέρατα

		<script>
		var text1='penult'
		var text2='GenPlur'
		</script><script src='js/Nnoun/noun-N-teras.js'></script>

		*/

		document.write("<table class='chart'>");
			document.write("<tr><td colspan='3' class='cen'>Neuter Noun</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Singular</th><th class='chart'>Plural</th></tr>");
			document.write("<tr><td class='green'>NOM</td><td class='chart'>"+text1+"ας</td><td class='chart'>"+text1+"ατα</td></tr>");
			document.write("<tr><td class='green'>GEN</td><td class='chart'>"+text1+"ατος</td><td class='chart'>"+text2+"άτων</td></tr>");
			document.write("<tr><td class='green'>DAT</td><td class='chart'>"+text1+"ατι</td><td class='chart'>"+text1+"ασι<br>"+text1+"ασιν</td></tr>");
			document.write("<tr><td class='green'>ACC</td><td class='chart'>"+text1+"ας</td><td class='chart'>"+text1+"ατα</td></tr>");
			document.write("<tr><td class='green'>VOC</td><td class='chart'>"+text1+"ας</td><td class='chart'>"+text1+"ατα</td></tr>");
		document.write("</table>");
		document.write("<div class='clear'></div>");

