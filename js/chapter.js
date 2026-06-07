var	chap;
document.write("<div class='halfmoon'>");
document.write("<ul>");
document.write(" <li><span class='w'>Chapter: </span></li>");
	for (i = 0; i < chap; i++) { ch=i+1;	
	document.write("<li><a href='#chapter-"+ch+"'>"+ch+"</a></li>");
				if (ch % 10==0)
					{document.write("<br>");}
 	}
 document.write("</ul>");
 document.write("</div>");

//<script>chap=5;</script><script src="../js/chapter.js"></script>

//<script>max=5; book="1jn";</script><script src="../js/chapter.js"></script>