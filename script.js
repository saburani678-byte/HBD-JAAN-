const pages=document.querySelectorAll('.page');

function nextPage(id){
  pages.forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  const music=document.getElementById('bgMusic');
  music.play().catch(()=>{});

  if(id==='page8'){
    typeLetter();
  }
}

function checkPassword(){
  const value=document.getElementById('password').value.trim().toLowerCase();

  if(value==='jaani'){
    nextPage('page3');
  }else{
    document.getElementById('wrong').innerHTML='❌ Wrong password, Jaanii 😂';
  }
}

const letter=`My Dearest Rabiya Khan,

Meri Jaani, Meri Mrs. Tarannum, Meri Mrs. Fuzail, Meri Love, Meri Ms. Lilith... 🤍

Allah ka shukar hai ki unhone meri zindagi me tum jaisa insaan bheja. Tum meri safe place ho, meri favourite memory ho, aur meri sabse precious best friend ho.

Humne saath mein kitni hasi, kitni bakwaas, kitni memories aur kitne emotional moments share kiye hain. Har ek memory mere dil ke bahut kareeb hai.

Main dua karti hoon ki Allah tumhe hamesha khush rakhe, sehat de, success de, aur tumhari zindagi ko pyari si muskurahaton se bhar de. Ameen 🤍

Distance badal sakti hai, waqt badal sakta hai, hum badal sakte hain... lekin meri Jaani ki jagah mere dil mein kabhi nahi badlegi.

Happy Birthday, Jaani.

I Love You Forever 🤍`;

let i=0;

function typeLetter(){
  const target=document.getElementById('typing');
  target.innerHTML='';
  i=0;

  const typing=setInterval(()=>{
    target.innerHTML+=letter.charAt(i);
    i++;

    if(i>=letter.length){
      clearInterval(typing);
    }
  },35);
}

setInterval(()=>{
  const heart=document.createElement('div');
  heart.innerHTML=Math.random()>0.5?'❤️':'🤍';

  heart.style.position='fixed';
  heart.style.left=Math.random()*100+'vw';
  heart.style.top='100vh';
  heart.style.fontSize=(20+Math.random()*20)+'px';
  heart.style.pointerEvents='none';
  heart.style.transition='6s linear';

  document.body.appendChild(heart);

  setTimeout(()=>{
    heart.style.top='-50px';
  },100);

  setTimeout(()=>{
    heart.remove();
  },6000);

},900);
