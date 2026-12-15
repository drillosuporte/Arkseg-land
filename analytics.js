// Para ativar, insira apenas o ID de medição público do GA4 entre as aspas.
const ARKSEG_GA4 = "";
(() => {
 const id=ARKSEG_GA4.trim();
 if(!/^G-[A-Z0-9]+$/.test(id)||location.protocol!=='https:')return;
 const box=document.querySelector('#metricas'),key='arkseg:ga4:v1';
 const button=document.createElement('button');
 button.textContent='Preferências de privacidade';button.className='choice';
 const notice=document.createElement('section');
 notice.className='notice';notice.setAttribute('aria-label','Estatísticas opcionais');
 notice.innerHTML='<strong>Estatísticas opcionais</strong><p>Com sua autorização, usamos cookies do Google Analytics para medir visitas e cliques no WhatsApp. Você pode mudar a escolha no rodapé. <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR" target="_blank" rel="noopener">Como o Google usa os dados</a></p><div><button>Recusar</button><button>Aceitar</button></div>';
 box.append(button,notice);
 let choice='',started=false;
 try{choice=localStorage.getItem(key)||''}catch{}
 function start(){
  if(started)return;
  started=true;
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments)}
  gtag('js',new Date());
  gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_prefix:'arkseg',cookie_path:'/Arkseg-land/',cookie_domain:'none'});
  const tag=document.createElement('script');
  tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.append(tag);
  document.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="https://wa.me/"]');
   if(a)gtag('event','whatsapp_click',{pagina:location.pathname,posicao:a.closest('article')?.querySelector('h3')?.textContent||a.textContent.trim()});
  });
 }
 function select(value){
  notice.hidden=true;
  try{localStorage.setItem(key,value)}catch{}
  if(value==='sim')start();
  else if(started){
   window['ga-disable-'+id]=true;
   for(const item of document.cookie.split(';')){
    const name=item.trim().split('=')[0];
    if(name.startsWith('arkseg'))document.cookie=name+'=; Max-Age=0; Path=/Arkseg-land/; Secure';
   }
   location.reload();
  }
 }
 button.onclick=()=>{notice.hidden=false;notice.querySelector('button').focus()};
 notice.querySelector('button').onclick=()=>select('nao');
 notice.querySelector('button:last-child').onclick=()=>select('sim');
 notice.hidden=choice==='sim'||choice==='nao';
 if(choice==='sim')start();
})();
