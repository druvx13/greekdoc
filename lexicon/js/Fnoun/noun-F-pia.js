/*0
-α, -ας like πία
πία		πίαι
πίας		πίων
πίᾳ		πίαις
πίαν		πίας
πία		πίαι

"+text1+"=acute on penult
GenPlur = circ

			<script>
				var text1='penult'
				var text1='circ'
			</script><script src='js/Fnoun/noun-F-pia.js'></script>

 */
		document.write("<table class='chart'>");
			document.write("<tr><td colspan='3' class='cen'>Feminine Noun</td></tr>");
			document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Singular</th><th class='chart'>Plural</th></tr>");
			document.write("<tr><td class='green'>NOM</td><td class='chart'>"+text1+"α</td><td class='chart'>"+text1+"αι</td></tr>");
			document.write("<tr><td class='green'>GEN</td><td class='chart'>"+text1+"ας</td><td class='chart'>"+none+"ῶν</td></tr>");
			document.write("<tr><td class='green'>DAT</td><td class='chart'>"+text1+"ᾳ</td><td class='chart'>"+text1+"αις</td></tr>");
			document.write("<tr><td class='green'>ACC</td><td class='chart'>"+text1+"αν</td><td class='chart'>"+text1+"ας</td></tr>");
			document.write("<tr><td class='green'>VOC</td><td class='chart'>"+text1+"α</td><td class='chart'>"+text1+"αι</td></tr>");
		document.write("</table>");
		document.write("<div class='clear'></div>");
