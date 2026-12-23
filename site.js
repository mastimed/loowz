const appStore={"clownfish": "https://apps.apple.com/mm/app/i-am-clown-fish-escape/id6448548212", "stickman": "https://apps.apple.com/mm/app/stickman-zombie-survival/id6758305554", "checkers": "https://apps.apple.com/mm/app/checkers-game-dames/id1467997325", "bike": "https://apps.apple.com/mm/app/obby-on-a-bike-hardcore-ride/id6468876647"};
const games=[
 ['topnado','Topnado','Arena battle','Duel en arène','Steer your spinning top around a rival, close the loop and launch them with a tornado. Pick one of six pilots for a solo World Tour or challenge a friend online.','Fais tourner ta toupie autour de ton rival et ferme la boucle pour le projeter avec une tornade. Choisis ton pilote pour le tour du monde en solo ou défie un ami en ligne.'],
 ["clownfish", "I Am Clown Fish Escape", "Arcade", "Arcade", "Time each dash through a glass aquarium full of moving obstacles. Swim as the clown fish or try Fugu, the spiky new arrival.", "Faufile-toi entre les obstacles de l’aquarium au bon moment. Incarne le poisson-clown ou essaie Fugu, le nouveau venu plein de piquants."],
 ["stickman", "Stickman Zombie Survival", "Action", "Action", "Swipe to aim and keep moving as zombies close in. Upgrade your shots between waves and save room to dodge the boss.", "Glisse le doigt pour viser et reste en mouvement face aux zombies. Améliore tes tirs et garde de la place pour esquiver le boss."],
 ["checkers", "Checkers Game ‣ Dames", "Strategy", "Stratégie", "Play English draughts offline against the computer. Plan your captures and reach the back row to crown a king on the 8 × 8 board.", "Joue aux dames anglaises hors ligne contre l’ordinateur sur un damier de 8 × 8 cases. Anticipe les prises et atteins la dernière rangée pour obtenir une dame."],
 ["bike", "Obby on a Bike – Hardcore Ride", "Bike trials", "Vélo trial", "Ride across narrow platforms suspended in the sky. Line up each jump and land straight to stay on the course.", "Pédale sur des plateformes étroites suspendues dans le ciel. Prépare tes sauts et atterris bien droit pour rester sur la piste."],
 ['torsy','Torsy','Adventure','Aventure','Meet Torsy, a little penguin with a pilot’s cap, oversized goggles and a very unexpected way to light up an adventure.','Voici Torsy, un petit manchot avec un casque de pilote, de grosses lunettes et une drôle de façon de mettre le feu à l’aventure.'],
 ['yetis','Yetis Obby','Obstacle course','Parcours','An icy obstacle course high in the mountains. Keep an eye on your footing and another on the yeti behind you.','Un parcours glacé en haute montagne. Surveille tes appuis et garde un œil sur le yéti qui te poursuit.'],
 ['kitty','I Am Kitty','Simulation','Simulation','See the house through the eyes of a mischievous cat. Find your next prank and see how much Granny will put up with.','Explore la maison dans la peau d’un chat espiègle. Prépare ta prochaine farce et teste la patience de Mamie.'],
 ['lastdays','Last Days','Survival','Survie','A survivor and her faithful dog cross a desert full of the undead. Use cover and make every shot count.','Une survivante et son chien traversent un désert rempli de morts-vivants. Reste à couvert et économise tes munitions.'],
 ['granny','Granny','Horror','Horreur','A horror escape game where every step brings you closer to the exit, or closer to Granny.','Dans ce jeu d’horreur, chaque pas te rapproche de la sortie… ou de Granny.'],
 ['repo','R.E.P.O','Horror','Horreur','A little red robot with a glowing green visor takes center stage in this eerie entry in our collection.','Un petit robot rouge à visière verte est au cœur de ce jeu à l’ambiance inquiétante.'],
 ['mix','Mr Mix','Horror','Horreur','Meet Mr Mix, a chef with a crown, a magnificent moustache and a smile that makes you want to leave the kitchen.','Voici Mr Mix, un chef avec une couronne, une moustache imposante et un sourire qui donne envie de sortir de la cuisine.']
];
const rail=$('.rail'),pages=$('.pages'),modal=$('dialog'),inside=$('.inside'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let offsets=[];
function gamesList(){
 rail.innerHTML=games.map(([key,title,en,fr],i)=>'<button class="card" data-index="'+i+'"><span class="art"><img src="assets/'+key+'.webp" alt="" draggable="false">'+(key==='clownfish'?'<span class="pick">★ '+t('Studio pick','Coup de cœur')+'</span>':'')+'</span><span class="details"><span><b>'+title+'</b><small>'+t(en,fr)+'</small></span><i class="jump">'+icon('up')+'</i></span></button>').join('');
 layout();
}
function layout(){
 const cards=$$('.card'),max=rail.scrollWidth-rail.clientWidth;
 offsets=[0];
 for(const card of cards.slice(1)){
 const value=Math.min(max,card.offsetLeft-cards[0].offsetLeft);
 if(value-offsets.at(-1)>4)offsets.push(value);
 }
 pages.innerHTML=offsets.map((_,i)=>'<button aria-label="'+'Position '+(i+1)+'"></button>').join('');
 sync();
}
function current(){return offsets.reduce((a,v,i)=>Math.abs(v-rail.scrollLeft)<Math.abs(offsets[a]-rail.scrollLeft)?i:a,0)}
function sync(){const index=current();[...pages.children].forEach((b,i)=>b.setAttribute('aria-current',index===i))}
function go(i){rail.scrollTo({left:offsets[(i+offsets.length)%offsets.length],behavior:reduced.matches?'instant':'smooth'})}
rail.addEventListener('scroll',sync,{passive:true});
pages.onclick=e=>{let i=[...pages.children].indexOf(e.target);if(i>=0)go(i)};
$('.next').onclick=()=>go(current()+1);
$('.prev').onclick=()=>go(current()-1);
new ResizeObserver(layout).observe(rail);
function show(html,movie=false){
 modal.classList.toggle('movie',movie);
 inside.innerHTML=html;
 if(!modal.open)modal.showModal();
 $('.close').focus({preventScroll:true});
}
function trailer(){
 show('<h2 id="modalTitle">Topnado — '+t('Trailer','Bande-annonce')+'</h2><video controls playsinline autoplay src="assets/trailer.mp4"></video>',true);
}
function details(i){
 const [key,title,en,fr,desc,frDesc]=games[i];
 let more='<a class="textlink" href="contact.html?lang='+lang+'&amp;game='+encodeURIComponent(key)+'">'+t('Ask about this game','Contacter le studio')+icon('up')+'</a>';
 if(appStore[key])more='<a class="textlink" href="'+appStore[key].split('/').at(-2)+'.html">'+t('Game guide','Guide du jeu')+icon('up')+'</a>'+more;
 if(appStore[key])more='<a class="primary" target="_blank" rel="noopener" href="'+appStore[key]+'">'+t('View on App Store','Voir sur l’App Store')+icon('up')+'</a>'+more;
 if(key==='topnado')more='<a class="primary" target="_blank" rel="noopener" href="https://loowz.com/topnado/">'+t('Play online','Jouer en ligne')+icon('up')+'</a><button class="textlink" data-watch>'+icon('play')+t('Watch trailer','Voir le trailer')+'</button><a class="textlink" target="_blank" rel="noopener" href="https://www.amazon.com/dp/B0HWQS7BC1">Amazon Appstore '+icon('up')+'</a>';

 show('<article><img class="cover" src="assets/'+key+'.webp" alt=""><div class="bio"><h2 id="modalTitle">'+title+'</h2><p>'+t(desc,frDesc)+'</p>'+more+'</div></article>');
}
rail.onclick=e=>{const card=e.target.closest('.card');if(card)details(+card.dataset.index)};
$('.characters').onclick=()=>details(0);
$('.close').onclick=()=>modal.close();
modal.onclose=()=>{const player=inside.querySelector('video');if(player)player.pause();inside.replaceChildren()};
modal.onclick=e=>{if(e.target===modal)modal.close()};
const hero=$('.hero'),art=$('.characters');
hero.onpointermove=e=>{
 if(e.pointerType!=='mouse'||reduced.matches)return;
 art.style.setProperty('--rx',(e.clientX/innerWidth-.65)*11+'deg');
 art.style.setProperty('--ry',(.45-e.clientY/innerHeight)*9+'deg');
};
hero.onpointerleave=()=>{art.removeAttribute('style')};
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('waiting');observer.unobserve(entry.target)}}),{rootMargin:'0px 0px 40px 0px'});
$$('.reveal').forEach(el=>{el.classList.add('waiting');observer.observe(el)});

document.addEventListener('languagechange',gamesList);
document.addEventListener('click',e=>{if(e.target.closest('[data-watch]'))trailer()});
gamesList();

if(location.hash==='#last-days')details(games.findIndex(game=>game[0]==='lastdays'));
if(location.protocol==='file:')document.querySelector('.guides a').href='topnado/index.html';
