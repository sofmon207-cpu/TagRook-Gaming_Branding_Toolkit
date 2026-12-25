const form=document.querySelector('#report');
if(form)form.onsubmit=async e=>{
 e.preventDefault();
 const status=form.querySelector('output'),button=form.querySelector('button');
 button.disabled=true;status.textContent='Sending…';
 try{
 const r=await fetch('/api/report',{method:'POST',redirect:'error',headers:{'Content-Type':'text/plain','X-TagRook':document.documentElement.dataset.space},body:form.querySelector('textarea').value.trim()});
 status.textContent=r.ok?'Report saved. Thank you.':r.status===429?'Please wait a minute before replacing your report.':'Could not save the report. Check your text and sign-in.';
 if(r.ok)form.reset()
 }catch{status.textContent='Unable to reach TagRook. Try again later.'}finally{button.disabled=false}
}
