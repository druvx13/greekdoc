var max;
var book;
var chap;
 document.write("<div class='halfmoon'>");
	document.write("<ul>");
		document.write(" <li><span class='w b'>Chapter: </span></li>");
			for (i = -1; i < max; i++) { ch=i+1 ;	
				if (ch<10) 
					{chap="0"+ch}
				else {chap=ch}
				if (ch<1){ch="Prologue"}
								document.write("<li><a href='"+book+chap+".html'>"+ch+"</a></li>"); 
				if (ch % 11==0)
					{document.write("<br>");}
				}
	 document.write("</ul>");
 document.write("</div>");





/* 

document.write("<div class='halfmoon'>");
document.write("<ul>");
document.write(" <li><span class='w'>Chapter:</span> </li>");
document.write(" <li><a href='sir00.html'>Prologue</a></li>");
document.write(" <li><a href='sir01.html'>1</a></li>");
document.write(" <li><a href='sir02.html'>2</a></li>");
document.write(" <li><a href='sir03.html'>3</a></li>");
document.write(" <li><a href='sir04.html'>4</a></li>");
document.write(" <li><a href='sir05.html'>5</a></li>");
document.write(" <li><a href='sir06.html'>6</a></li>");
document.write("<br>");
document.write(" <li><a href='sir07.html'>7</a></li>");
document.write(" <li><a href='sir08.html'>8</a></li>");
document.write(" <li><a href='sir09.html'>9</a></li>");
document.write(" <li><a href='sir10.html'>10</a></li>");
document.write(" <li><a href='sir11.html'>11</a></li>");
document.write(" <li><a href='sir12.html'>12</a></li>");
document.write(" <li><a href='sir13.html'>13</a></li>");
document.write(" <li><a href='sir14.html'>14</a></li>");
document.write(" <li><a href='sir15.html'>15</a></li>");
document.write(" <li><a href='sir16.html'>16</a></li>");
document.write("<br>");
document.write(" <li><a href='sir17.html'>17</a></li>");
document.write(" <li><a href='sir18.html'>18</a></li>");
document.write(" <li><a href='sir19.html'>19</a></li>");
document.write(" <li><a href='sir20.html'>20</a></li>");
document.write(" <li><a href='sir21.html'>21</a></li>");
document.write(" <li><a href='sir22.html'>22</a></li>");
document.write(" <li><a href='sir23.html'>23</a></li>");
document.write(" <li><a href='sir24.html'>24</a></li>");
document.write(" <li><a href='sir25.html'>25</a></li>");
document.write("<br>");
document.write(" <li><a href='sir26.html'>26</a></li>");
document.write(" <li><a href='sir27.html'>27</a></li>");
document.write(" <li><a href='sir28.html'>28</a></li>");
document.write(" <li><a href='sir29.html'>29</a></li>");
document.write(" <li><a href='sir30.html'>30</a></li>");
document.write(" <li><a href='sir31.html'>31</a></li>");
document.write(" <li><a href='sir32.html'>32</a></li>");
document.write(" <li><a href='sir33.html'>33</a></li>");
document.write(" <li><a href='sir34.html'>34</a></li>");
document.write("<br>");
document.write(" <li><a href='sir35.html'>35</a></li>");
document.write(" <li><a href='sir36.html'>36</a></li>");
document.write(" <li><a href='sir37.html'>37</a></li>");
document.write(" <li><a href='sir38.html'>38</a></li>");
document.write(" <li><a href='sir39.html'>39</a></li>");
document.write(" <li><a href='sir40.html'>40</a></li>");
document.write(" <li><a href='sir41.html'>41</a></li>");
document.write(" <li><a href='sir42.html'>42</a></li>");
document.write(" <li><a href='sir43.html'>43</a></li>");
document.write("<br>");
document.write(" <li><a href='sir44.html'>44</a></li>");
document.write(" <li><a href='sir45.html'>45</a></li>");
document.write(" <li><a href='sir46.html'>46</a></li>");
document.write(" <li><a href='sir47.html'>47</a></li>");
document.write(" <li><a href='sir48.html'>48</a></li>");
document.write(" <li><a href='sir49.html'>49</a></li>");
document.write(" <li><a href='sir50.html'>50</a></li>");
document.write(" <li><a href='sir51.html'>51</a></li>");
document.write("</ul>");
document.write("</div>");
 */