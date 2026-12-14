const products = [
 ['Arenize','Esportes','Reservas de quadras, campos e arenas municipais.','Em desenvolvimento. A proposta é reunir os horários disponíveis dos espaços esportivos e permitir que moradores solicitem reservas online.','M2 5H30V27H2ZM16 5V27M2 11H7V21H2M30 11H25V21H30M20 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0'],
 ['Comissões','Conselhos municipais','Gestão de membros, atas e assinaturas de comissões e conselhos.','Cadastre os integrantes de cada colegiado, registre as atas das reuniões e defina a ordem em que os membros devem assinar pelo gov.br.','M21 10a5 5 0 1 1-10 0 5 5 0 1 1 10 0M7 28v-3a9 7 0 0 1 18 0v3M7 7a4 4 0 0 0 0 8M25 7a4 4 0 0 1 0 8M2 25v-2q0-4 5-4M30 25v-2q0-4-5-4'],
 ['Signer','Documentos','Assinatura digital de documentos PDF com gov.br ou certificado digital.','Assine documentos em PDF com sua conta gov.br ou com um certificado ICP-Brasil. Consulte a equipe para conhecer as opções de uso no seu órgão.','M17 3H4V29H24V23M12 22l1-6L26 3l4 4-13 13ZM22 7l4 4M8 9h6'],
 ['Voz Cidadã','Ouvidoria','Ouvidoria pública e pedidos de acesso à informação em um só canal.','O cidadão pode enviar sugestões, denúncias, reclamações, elogios e pedidos de informação. A equipe municipal recebe, encaminha e acompanha cada solicitação.','M3 5H29V23H14L7 29V23H3ZM9 12h14M9 17h9']
];
const modal = document.querySelector('dialog');
products.forEach(([name,area,summary,detail,path],i)=>{
 const card=document.createElement('button');
 card.innerHTML=`<div><svg width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="#006aff" stroke-width="2" stroke-linejoin="round"><path d="${path}"/></svg><small>/ 0${i+1}</small></div><strong>${name}</strong><p>${summary}</p><div class="more">${i===0?'Em desenvolvimento':'Saiba mais'} <span>↗</span></div>`;
 card.onclick=()=>{
  modal.querySelector('small').textContent='>_ '+area;
  modal.querySelector('h2').textContent=name;
  modal.querySelector('p').textContent=detail;
  modal.querySelector('a').href='mailto:stedile@outlook.com?subject='+encodeURIComponent('Informações sobre '+name);
  modal.showModal();
 };
 document.querySelector('.grid').append(card);
});
