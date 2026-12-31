const buttons = document.querySelectorAll('.switch button');
const amounts = document.querySelectorAll('.amount');
const billing = document.querySelectorAll('.billing');
const hint = document.querySelector('#hint');
function setCycle(cycle){
  buttons.forEach(button=>{const selected=button.dataset.cycle===cycle;button.classList.toggle('active',selected);button.setAttribute('aria-pressed',String(selected));});
  amounts.forEach(amount=>amount.textContent=amount.dataset[cycle]);
  billing.forEach(item=>item.textContent=item.dataset[`${cycle}Detail`]);
  hint.textContent=cycle==='yearly'?'Yearly billing selected — save 20% compared with monthly billing.':'Billed monthly. Switch to yearly and save 20%.';
}
buttons.forEach(button=>button.addEventListener('click',()=>setCycle(button.dataset.cycle)));