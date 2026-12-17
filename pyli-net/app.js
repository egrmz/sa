const prices = [[1500, 1900, 2300], [6500, 7500, 8500], [9000, 10500, 12000]];
const el = id => document.getElementById(id);
const form = document.querySelector('form');
if(form){
  const service=el('service'), car=el('car'), day=el('day'), fur=el('fur');
  const preset=new URLSearchParams(location.search).get('s');
  if(['0','1','2'].includes(preset)) service.value=preset;
  const now=new Date();
  day.min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  function calculate(){
    el('total').value=(prices[service.value][car.value]+(fur.checked?600:0))+' ₽';
    el('result').textContent='';
    el('save').hidden=true;
  }
  calculate();
  form.oninput=calculate;
  form.onsubmit=e=>{
    e.preventDefault();
    const summary=['Пыли.нет • Черновик заявки',service.selectedOptions[0].text,car.selectedOptions[0].text,fur.checked?'Удаление шерсти':'Без дополнительных услуг',el('total').value,el('client').value.trim(),el('phone').value,day.value].join('\n');
    el('result').textContent=summary;
    el('save').href='data:text/plain;charset=utf-8,'+encodeURIComponent(summary);
    el('save').hidden=false;
    el('save').focus();
  };
}
