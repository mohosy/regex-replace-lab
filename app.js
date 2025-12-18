const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<input id="re" value="\\bfoo\\b" /><input id="flags" value="gi" style="width:70px" /><input id="rep" value="bar" /><textarea id="text">foo and Foo should change; foobar should not.</textarea><button id="run">Replace</button>';
function run(){try{const re=new RegExp(document.getElementById('re').value,document.getElementById('flags').value);const rep=document.getElementById('rep').value;const txt=document.getElementById('text').value;const next=txt.replace(re,rep);out.textContent=next;}catch(e){out.textContent='Invalid regex: '+e.message;}}
ui.addEventListener('input',run);ui.addEventListener('click',e=>{if(e.target.id==='run')run()});run();
