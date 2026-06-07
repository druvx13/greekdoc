	max=29
document.write("<div class='halfmoon'>");
document.write("<ul>");
document.write(" <li><span class='w'>Chapter:</span> </li>");
for (i=1; i<10;i++) { chap=i+1 ;
document.write("<li><a href='mt0"+i+".html'>"+i+"</a></li>"); }
document.write("<br>");
for (i=10; i<20;i++) { chap=i+1 ;
document.write("<li><a href='mt"+i+".html'>"+i+"</a></li>"); }
document.write("<br>");
for (i=20; i<max;i++) { chap=i+1 ;
document.write("<li><a href='mt"+i+".html'>"+i+"</a></li>"); }
document.write("</ul>");
document.write("</div>");
