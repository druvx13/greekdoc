/*
some have the Fem ending in -ας while others are like the Masc -ου
So this script will use both like thrios and bebhlos

<!-- ειρ -->
			<li><span class='cat'>Forms:</span></li>
		</ul>
			<script>
			<!-- -ος, -α, -ον -->
			var text1='antepenult'
			var text1='penult'
			</script><script src='js/adj/adj-double-os.js'></script>
*/
		document.write("<table class='chart'>");
			document.write("<tr><td colspan='4' class='redcen'>ADJECTIVE</td></tr>");
			document.write("<tr><td colspan='4' class='cen'>Singular</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Masculine</th><th class='chart'>Feminine</th><th class='chart'>Neuter</th></tr>");

			document.write("<tr><td class='green'>NOM</td><td class='chart'>"+text1+"ος</td><td class='chart'>"+text2+"α<br>"+text1+"ος</td><td class='chart'>"+text1+"ον</td></tr>");
			document.write("<tr><td class='green'>GEN</td><td class='chart'>"+text2+"ου</td><td class='chart'>"+text2+"ας<br>"+text2+"ου</td><td class='chart'>"+text2+"ου</td></tr>");
			document.write("<tr><td class='green'>DAT</td><td class='chart'>"+text2+"ῳ</td><td class='chart'>"+text2+"ᾳ<br>"+text2+"ῳ</td><td class='chart'>"+text2+"ῳ</td></tr>");
			document.write("<tr><td class='green'>ACC</td><td class='chart'>"+text1+"ον</td><td class='chart'>"+text2+"αν<br>"+text1+"ον</td><td class='chart'>"+text1+"ον</td></tr>");
			document.write("<tr><td class='green'>VOC</td><td class='chart'>"+text1+"ε</td><td class='chart'>"+text2+"α<br>"+text1+"ε</td><td class='chart'>"+text1+"ον</td></tr>");

			document.write("<tr><td colspan='4' class='cen'>Plural</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Masculine</th><th class='chart'>Feminine</th><th class='chart'>Neuter</th></tr>");

			document.write("<tr><td class='green'>NOM</td><td class='chart'>"+text1+"οι</td><td class='chart'>"+text1+"αι<br>"+text1+"οι</td><td class='chart'>"+text1+"α</td></tr>");
			document.write("<tr><td class='green'>GEN</td><td class='chart' colspan='3'>"+text2+"ων</td></tr>");
			document.write("<tr><td class='green'>DAT</td><td class='chart'>"+text2+"οις</td><td class='chart'>"+text2+"αις<br>"+text2+"οις</td><td class='chart'>"+text2+"οις</td></tr>");
			document.write("<tr><td class='green'>ACC</td><td class='chart'>"+text2+"ους</td><td class='chart'>"+text2+"ας<br>"+text2+"ους</td><td class='chart'>"+text1+"α</td></tr>");
			document.write("<tr><td class='green'>VOC</td><td class='chart'>"+text1+"οι</td><td class='chart'>"+text1+"αι<br>"+text1+"οι</td><td class='chart'>"+text1+"α</td></tr>");

		document.write("</table>");
		document.write("<div class='clear'></div>");
