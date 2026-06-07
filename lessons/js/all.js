/*
all.js

		<script>
			var text1='title'
			var text2='zzz'; var text5='zzz'
			var text3='zzz'; var text6='zzz' 
			var text4='zzz'; var text7='zzz'
			var text8='zzz'
		</script><script src='js/all.js'></script>

 */

document.write("<table class='chart'>");

document.write("<tr><td colspan='3' class='cen'>"+text1+"</td>");
document.write("</tr>");
document.write("<tr><th class='green'>&nbsp;</th><th class='chart'>Singular</th><th class='chart'>Plural</th>");
document.write("</tr>");
document.write("<tr><td class='green'>1st</td>");
document.write("<td class='chart'>"+text2+"</td>");
document.write("<td class='chart'>"+text5+"</td>");
document.write("</tr>");

document.write("<tr><td class='green'>2nd</td>");
document.write("<td class='chart'>"+text3+"</td>");
document.write("<td class='chart'>"+text6+"</td>");
document.write("</tr>");
document.write("<tr><td class='green'>3rd</td>");
document.write("<td class='chart'>"+text4+"</td>");
document.write("<td class='chart'>"+text7+"</td>");
document.write("</tr>");

document.write("<tr><td class='green'>Inf</td>");
document.write("<td class='chart' colspan='2'>"+text8+"</td>");
document.write("</tr>");

document.write("</table>");
document.write("<div class='clear'></div>");
