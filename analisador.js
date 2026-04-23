function fBRL(n){
  return n.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
}

function atualizar(){
  let tot=0;
  document.querySelectorAll("#tbl tbody tr").forEach(tr=>{
    let c=tr.querySelector(".chk");
    if(c && c.checked){
      let v=parseFloat(tr.dataset.valor||"0");
      if(!isNaN(v)) tot+=v;
    }
  });
  document.getElementById("celTotal").innerText=fBRL(tot);
}

document.querySelectorAll("#tbl tbody tr").forEach(tr=>{
  let chk=tr.querySelector(".chk");
  let venc=tr.dataset.venc==="1";
  if(venc){
    chk.checked=true;
    tr.classList.add("marcada");
  }
  chk.addEventListener("change",()=>{
    if(chk.checked) tr.classList.add("marcada");
    else tr.classList.remove("marcada");
    atualizar();
  });
});

let chkAll=document.getElementById("chkAll");
chkAll.addEventListener("change",()=>{
  let marcar=chkAll.checked;
  document.querySelectorAll(".chk").forEach(c=>{
    c.checked=marcar;
    c.dispatchEvent(new Event("change"));
  });
});

document.getElementById("btnPrint").addEventListener("click",()=>window.print());

document.getElementById("btnCSV").addEventListener("click",()=>{
  let linhas=[];
  document.querySelectorAll("#tbl tr").forEach(tr=>{
    let cols=[...tr.querySelectorAll("th,td")].map(td=>'"'+td.innerText.replace(/"/g,'""')+'"');
    linhas.push(cols.join(";"));
  });
  let blob=new Blob([linhas.join("\n")],{type:"text/csv;charset=utf-8;"});
  let url=URL.createObjectURL(blob);
  let a=document.createElement("a");
  a.href=url;
  a.download="rubricas.csv";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("btnCopy").addEventListener("click",()=>{
  let linhas=[];
  document.querySelectorAll("#tbl tr").forEach(tr=>{
    let cols=[...tr.querySelectorAll("th,td")].map(td=>td.innerText);
    linhas.push(cols.join("\t"));
  });
  navigator.clipboard.writeText(linhas.join("\n")).then(()=>{
    alert("Copiado! Agora é só colar no Excel.");
  });
});

atualizar();
