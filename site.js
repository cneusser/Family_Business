/* Header and footer shared by all pages. */
(function(){
  var active = document.body.getAttribute('data-page') || '';
  var nav = [['index.html','Start','start'],['contents.html','Contents','contents'],['polls.html','Polls','polls'],['live-quiz.html','Live quiz','livequiz']];
  var h = document.createElement('header'); h.className = 'sitehead';
  h.innerHTML = '<div class="bar"><a class="brandbox" href="index.html"><img src="brand/uni-siegen.svg" alt="University of Siegen" height="38" style="height:38px;width:auto"><span class="sep"></span><img src="brand/fbeo.png" alt="FBEO" height="38" width="38" style="height:38px;width:auto">' +
    '<span class="brandtext"><b>Family Business &amp;<br>Entrepreneurial Orientation</b></span></a><nav>' +
    nav.map(function(n){ return '<a href="'+n[0]+'"'+(n[2]===active?' class="on"':'')+'>'+n[1]+'</a>'; }).join('') + '</nav></div>';
  document.body.insertBefore(h, document.body.firstChild);
  var f = document.createElement('footer'); f.className = 'sitefoot';
  f.innerHTML = '<div class="bar"><span>University of Siegen · Chair of Family Business &amp; Entrepreneurial Orientation (FBEO) · Foundations of Family Business, winter semester 2026/2027</span>' +
    '<span>Dr. Christian Neusser · <a href="mailto:christian.neusser@uni-siegen.de">christian.neusser@uni-siegen.de</a></span></div>' +
    '<div class="bar small">Teaching material. Verify all figures against the original sources before you cite them. Company logos are shown for teaching purposes only and belong to their owners.</div>';
  document.body.appendChild(f);
})();
