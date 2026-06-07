/*
all.js

		<script>
			var text1='title'
			var text2='sing-1'; var text5='plur-1'
			var text3='sing-2'; var text6='plur-2' 
			var text4='sing-3'; var text7='plur-3'
			var text8='inf'
		</script><script src='js/verb/all.js'></script>

 */

document.write("<table class='chart'>");

document.write("<tr><td colspan='3' class='cen'>"+text1+"</td>");
document.write("</tr>");
document.write("<tr><th class='chart'>&nbsp;</th><th class='chart'>Singular</th><th class='chart'>Plural</th>");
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
