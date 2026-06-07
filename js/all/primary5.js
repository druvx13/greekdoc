// primary menu

document.write("<div class='navbar'>");
	document.write("<div class='dropdown'>");
		document.write("<button class='dropbtn'>Home ");
			document.write("<i class='fa fa-caret-down'></i>");
		document.write("</button>");
		document.write("<div class='dropdown-content'>");	
			document.write("<a href='../index.html' title='Main Index'>HOME<img src='../images/home.gif' alt='home'></a>");
		document.write("<a href='../trivia/trivia.html' title='Greek trivia'>Trivia</a>");
		//document.write("<a href='../COMICS/comics2.html' title='comics'>Comics</a>");
		//document.write("<a href='../sermons/sermons.html' title='Sermons'>Sermons</a>");

			document.write("<a href='../literature/books.html' title='Available books for sale'>Literature</a>");
			document.write("<a href='../help/help.html'>Help</a>");
			document.write("<a href='../about/about.html' title='contact information'>About</a>");
		document.write("</div>"); //end home content
	document.write("</div> "); //end home heading
				
	document.write("<div class='dropdown'>");
		document.write("<button class='dropbtn'>NT ");
			document.write("<i class='fa fa-caret-down'></i>");
		document.write("</button>");
		document.write("<div class='dropdown-content'>");
			document.write("<a href='../../nt/mt01.html' title='New Testament'>NT (NAS)</a>");
			document.write("<a href='../DOCUMENTS/nt/mt01.html' title='New Testament'>NT (NAS)</a>");
			document.write("<a href='../DOCUMENTS/nt-tr/mt01.html' title='New Testament'>NT (TexRec)</a>");
			document.write("<a href='../DOCUMENTS/nt-poly/mt01.html' title='New Testament'>NT Greek & English (2 versions)</a>");
			document.write("<a href='../DOCUMENTS/nt-eng/mt01.html' title='New Testament'>NT Greek & English (horz. w/notes)</a>");
			document.write("<a href='../DOCUMENTS/nt-eng-v/mt01.html' title='New Testament'>NT Greek & English (vert. w/notes)</a>");
		document.write("</div>"); // end NT content
	document.write("</div> "); // end NT heading
				
	document.write("<div class='dropdown'>");
		document.write("<button class='dropbtn'>OT");
			document.write("<i class='fa fa-caret-down'></i>");
		document.write("</button>");
		document.write("<div class='dropdown-content'>");
			document.write("<a href='../DOCUMENTS/lxx/genesis01.html' title='LXX'>LXX (Greek)</a>");
			document.write("<a href='../DOCUMENTS/polyglot/genesis01.html' title='polyglot'>OT Polyglot  (Hebrew, Greek, English)</a>");
		document.write("</div>"); //end OT content
	document.write("</div> "); //end OT heading
				
	document.write("<div class='dropdown'>");
		document.write("<button class='dropbtn'>Lexicon ");
			document.write("<i class='fa fa-caret-down'></i>");
		document.write("</button>");
		document.write("<div class='dropdown-content'>");
			document.write("<a href='../lexicon/a.html'>Greek to English</a>");
			document.write("<a href='../english/intro.html'>English to Greek</a>");
		document.write("</div>"); //end Lexicon content
	document.write("</div> "); //end Lexicon heading
	
	document.write("<div class='dropdown'>");
		document.write("<button class='dropbtn'>Apocrypha ");
			document.write("<i class='fa fa-caret-down'></i>");
		document.write("</button>");
		document.write("<div class='dropdown-content'>");
			document.write("<a href='../DOCUMENTS/apocrypha/1esdras01.html' title='1Esdras'>1 Esdras</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/maccabees.html' title='1Macc'>Maccabees</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/baruch1.html' title='Baruch'>Baruch</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/bel-both.html' title='Bel'>Bel</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/jeremy.html' title='Jeremy'>Jeremy</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/judith01.html' title='Judith'>Judith</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/odes01.html' title='Odes'>Odes</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/manassah.html' title='Prayer of Manassah'>Prayer of Manassah</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/pss01.html' title='Psalm Solomon'>Psalms of Solomon</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/sir00.html' title='Sirach'>Sirach</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/susanna-both.html' title='Susanna'>Susanna</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/tobc-01.html' title='Tobit'>Tobit</a>");
			document.write("<a href='../DOCUMENTS/apocrypha/wis01.html' title='Wisdom of Solomon'>Wisdom of Solomon</a>");
		document.write("</div>");
	document.write("</div> ");
	
	document.write("<div class='dropdown'>");
		document.write("<button class='dropbtn'>Early Church<br />Apostolic Writings");
			document.write("<i class='fa fa-caret-down'></i>");
		document.write("</button>");
		document.write("<div class='dropdown-content'>");
			document.write("<a href='../DOCUMENTS/early/barnabas.html' title='Barnabas'>Barnabas</a>");
			document.write("<a href='../DOCUMENTS/early/clement.html' title='Clement'>Clement</a>");
			document.write("<a href='../DOCUMENTS/early/didache.html' title='Didache'>Didache</a>");
			document.write("<a href='../DOCUMENTS/early/diognetus.html' title='Diognetus'>Diognetus</a>");
			document.write("<a href='../DOCUMENTS/early/hermes.html' title='Hermes'>Hermes</a>");
			document.write("<a href='../DOCUMENTS/early/ignatius.html' title='Ignatius'>Ignatius</a>");
			document.write("<a href='../DOCUMENTS/early/irenaeus.html' title='Irenaeus'>Irenaeus</a>");
			document.write("<a href='../DOCUMENTS/early/papias.html' title='Papias'>Papias</a>");
			document.write("<a href='../DOCUMENTS/early/philippians.html' title='polycarp'>Polycarp</a>");
			document.write("<a href='../DOCUMENTS/early/quadratus.html' title='Quadratus'>Quadratus</a>");
		document.write("</div>");
	document.write("</div> ");
			
				// document.write("<a href='apocrypha/baruch1.html'>Apocrypha</a>");
				
				
				// document.write("<a href='early/didache.html' title='Early Christian Documents'>Early Church</a>");
				document.write("<a href='../lessons/lesson01.html' title='How to learn Greek'>Grammar<br>Tutorial</a>");
				
				
document.write("</div>"); //end navbar


