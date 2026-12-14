const form = document.querySelector('#form');
const fields = form.elements;
const interest = new URLSearchParams(location.search).get('interesse');
fields.assunto.value = [...fields.assunto.options].some(o=>o.value===interest) ? interest : '';
const subject = () => fields.assunto.selectedOptions[0].text;
function message(){
  return [subject(),fields.mensagem.value.trim(),fields.nome.value.trim(),fields.email.value,fields.orgao.value.trim()].filter(Boolean).join('\n\n');
}
form.onsubmit = event => {
  event.preventDefault();
  location.href = 'mailto:stedile@outlook.com?subject='+encodeURIComponent(subject())+'&body='+encodeURIComponent(message());
};
document.querySelector('#copy').onclick = async () => {
  if(!form.reportValidity()) return;
  const status = form.querySelector('output');
  try {
    await navigator.clipboard.writeText(message());
    status.textContent = 'Mensagem copiada.';
  } catch {
    status.textContent = 'Selecione e copie o texto abaixo.\n'+message();
  }
};
