/* Turns the "Curely" work card into a link to the case study page. */
(function(){
  var st=document.createElement("style");st.textContent="a.card{text-decoration:none}";document.head.appendChild(st);
  document.querySelectorAll("#cards .card").forEach(function(b){
    var h=b.querySelector("h3");
    if(h&&h.textContent.trim()==="Curely"){
      var a=document.createElement("a");a.className=b.className;a.href="curely.html";
      a.innerHTML='<span class="tag">Case study</span><h3>Curely</h3><p>Healthcare, with clarity. Read the case study →</p>';
      b.replaceWith(a);
    }
  });
})();
