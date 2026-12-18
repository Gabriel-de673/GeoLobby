{
const GENRES=[['film','ფილმები','Movies','Фильмы'],['series','სერიალები','Series','Сериалы'],['anime','ანიმეები','Anime','Аниме'],['animation','ანიმაციები','Animation','Мультфильмы'],['action','მძაფრსიუჟეტიანი','Action','Боевики'],['adventure','სათავგადასავლო','Adventure','Приключения'],['comedy','კომედია','Comedy','Комедии'],['drama','დრამა','Drama','Драмы'],['thriller','თრილერი','Thriller','Триллеры'],['horror','საშინელებათა','Horror','Ужасы'],['scifi','სამეცნიერო ფანტასტიკა','Sci-fi','Фантастика'],['fantasy','ფენტეზი','Fantasy','Фэнтези'],['superhero','სუპერგმირები','Superheroes','Супергерои'],['mystery','დეტექტივი','Mystery','Детективы'],['crime','კრიმინალური','Crime','Криминал'],['romance','რომანტიკული','Romance','Мелодрамы'],['family','საოჯახო','Family','Семейные'],['kids','საბავშვო','Kids','Детские'],['history','ისტორიული','History','Исторические'],['war','საომარი','War','Военные'],['sport','სპორტული','Sports','Спорт'],['music','მუსიკალური','Music','Музыкальные'],['documentary','დოკუმენტური','Documentary','Документальные'],['kdrama','კორეული დრამა','K-drama','Дорамы'],['myvideos','ჩემი ვიდეოები','My videos','Мои видео']];
const LI={ka:1,en:2,ru:3};
const T={
ka:{genres:'ჟანრები',all:'ყველა',search:'მოძებნე ფილმი, ანიმე, სერიალი…',settings:'პარამეტრები',account:'ჩემი ანგარიში',close:'დახურვა',sortBy:'დალაგება',sNew:'ჯერ ახალი',sRate:'საუკეთესო შეფასება',sLikes:'ყველაზე მოწონებული',sViews:'ყველაზე ნანახი',sAz:'ანბანით',language:'საიტის ენა',langNote:'ენა შენს ანგარიშზე შეინახება. ყველა ენას თავისი ფარდის ფერი აქვს.',heroSub:'შენი კინოდარბაზი: ფილმები, ანიმეები და მულტფილმები ერთ ადგილას.',firstUp:'ატვირთე პირველი ფილმი',newIn:'ახალი დარბაზში',watch:'ყურება',cont:'გააგრძელე ყურება',later:'მოგვიანებით ვუყურებ',top:'ტოპ ფილმები',topSub:'ყველაზე მოწონებული',films:'ფილმი',emptyT:'დარბაზი ჯერ ცარიელია',emptyAdmin:'ატვირთე პირველი ფილმი და აქ გამოჩნდება.',emptyView:'ფილმები მალე დაემატება.',noneT:'ვერაფერი ვიპოვე',noneS:'სცადე სხვა სიტყვა ან სხვა ჟანრი.',searchFor:'ძებნა',signIn:'შესვლა',noSign:'ამ ხედში ანგარიში ვერ ჩაიტვირთა',signNote:'გახსენი GeoLobby-ს ლინკი შენი ანგარიშით, რომ დაალაიქო, შეაფასო და დააკომენტარო.',guest:'მაყურებელი',admin:'ადმინისტრატორი',likesN:'მოწონება',cmN:'კომენტარი',rateN:'შეფასება',viewsN:'ნახვა',upload:'ფილმის ატვირთვა',adminNote:'ატვირთვა შეუძლიათ მხოლოდ ადმინისტრატორებს.',viewNote:'ფილმებს ტვირთავენ GeoLobby-ს ადმინისტრატორები.',badges:'ჩემი ბეჯები',noVideo:'ვიდეო ჯერ არ არის ატვირთული',ytLink:'თუ ვიდეო არ ჩანს, უყურე YouTube-ზე',like:'მომწონს',liked:'მოწონებულია',addLater:'მოგვიანებით',inLater:'სიაშია',del:'წაშლა',delQ:'წავშალო ეს ფილმი GeoLobby-დან? ამის დაბრუნება ვერ მოხერხდება.',rate:'შენი შეფასება',comments:'კომენტარები',cmPh:'რას ფიქრობ ამ ფილმზე?',cmBtn:'დაწერა',cmEmpty:'ჯერ არავის დაუწერია. იყავი პირველი!',cmSign:'კომენტარისთვის შედი ანგარიშით.',cmNeed:'ჯერ დაწერე კომენტარი.',saveFail:'ვერ შეინახა. სცადე თავიდან.',reply:'პასუხი',replyTo:'პასუხი:',episodes:'სერიები',season:'სეზონი',ep:'სერია',noEps:'სერიები ჯერ არ არის დამატებული.',addEp:'სერიის დამატება',epTitle:'სერიის სახელი',epSave:'სერიის დამატება',kFilm:'ფილმი',kSeries:'სერიალი ან ანიმე სერიებით',fTitle:'სახელი',fYear:'წელი',fGenre:'ჟანრი',fAge:'ასაკი',fDesc:'აღწერა',fPoster:'პოსტერი (სურათი)',fVideo:'ვიდეო ფაილი (32 მბ-მდე)',fYt:'ან YouTube-ის ლინკი (მაგალითად, ოფიციალური თრეილერი)',fSub:'სუბტიტრები (.srt ან .vtt)',fSubLang:'სუბტიტრების ენა',seriesNote:'სერიებს დაამატებ სერიალის გვერდიდან, მისი შექმნის შემდეგ.',uploadBtn:'ატვირთვა',needTitle:'ჩაწერე სახელი.',badYt:'YouTube-ის ლინკი ვერ ამოვიცანი. ჩასვი ვიდეოს სრული მისამართი.',tooBig:'ვიდეო 32 მბ-ზე დიდია. აირჩიე უფრო მოკლე ან შეკუმშული ფაილი.',uploading:'იტვირთება…',upPoster:'პოსტერი იტვირთება…',upVideo:'ვიდეო იტვირთება…',upSub:'სუბტიტრები იტვირთება…',upFail:'ატვირთვა ვერ მოხერხდა',noSave:'შენახვა ამ ხედში ვერ მოხერხდება.',seriesTag:'სერიალი',adminTools:'ადმინისტრატორის ხელსაწყოები',addSubs:'სუბტიტრების დამატება',subsNote:'სუბტიტრები მხოლოდ ატვირთულ ვიდეოზე მუშაობს.',addBtn:'დამატება',coll:'კოლექცია',addToColl:'კოლექციაში დამატება',newColl:'ახალი კოლექციის სახელი',inColl:'ამ კოლექციებშია:',delColl:'კოლექციის წაშლა',delCollQ:'წავშალო ეს კოლექცია? ფილმები დარჩება.',chooseColl:'აირჩიე ან შექმენი კოლექცია.',
login:'შესვლა Google-ით',logout:'გასვლა',noCfg:'საიტი ჯერ არ არის დაკავშირებული ბაზასთან. ჩაწერე Supabase-ის მონაცემები config.js ფაილში.',delCm:'წაშლა',delCmQ:'წავშალო ეს კომენტარი?',footer:'GeoLobby-ზე მხოლოდ საკუთარი ვიდეოები და ოფიციალური თრეილერები ქვეყნდება. Google-ით შესვლისას ვინახავთ მხოლოდ შენს სახელს, რომ კომენტარებთან გამოჩნდეს.',signNote:'შედი Google-ის ანგარიშით, რომ დაალაიქო, შეაფასო და დააკომენტარო.',noSign:'ფილმების ყურება შესვლის გარეშეც შეიძლება',fVideo:'ვიდეო ფაილი (50 მბ-მდე)',tooBig:'ვიდეო 50 მბ-ზე დიდია. აირჩიე უფრო მოკლე ან შეკუმშული ფაილი.',cmSign:'კომენტარისთვის შედი Google-ით.',b1:['პირველი გული','დაალაიქე 1 ფილმი'],b2:['კრიტიკოსი','დაწერე 10 კომენტარი'],b3:['შემფასებელი','შეაფასე 5 ფილმი'],b4:['ანიმეს ფანი','დაალაიქე 5 ანიმე'],b5:['კოლექციონერი','5 ფილმი სიაში'],b6:['კინომანი','უყურე 3 ვიდეოს']},
en:{genres:'Genres',all:'All',search:'Search movies, anime, series…',settings:'Settings',account:'My account',close:'Close',sortBy:'Sort',sNew:'Newest first',sRate:'Top rated',sLikes:'Most liked',sViews:'Most viewed',sAz:'A to Z',language:'Site language',langNote:'Your language is saved to your account. Each language has its own curtain colour.',heroSub:'Your cinema hall: movies, anime and cartoons in one place.',firstUp:'Upload the first movie',newIn:'New in the hall',watch:'Watch',cont:'Continue watching',later:'Watch later',top:'Top movies',topSub:'Most liked',films:'titles',emptyT:'The hall is empty',emptyAdmin:'Upload the first movie and it shows up here.',emptyView:'Movies are coming soon.',noneT:'Nothing found',noneS:'Try another word or genre.',searchFor:'Search',signIn:'Sign in',noSign:'Your account couldn’t load in this view',signNote:'Open the GeoLobby link with your account to like, rate and comment.',guest:'Viewer',admin:'Admin',likesN:'likes',cmN:'comments',rateN:'ratings',viewsN:'views',upload:'Upload a movie',adminNote:'Only admins can upload.',viewNote:'GeoLobby admins upload the movies.',badges:'My badges',noVideo:'No video uploaded yet',ytLink:'If the video doesn’t show, watch it on YouTube',like:'Like',liked:'Liked',addLater:'Watch later',inLater:'In your list',del:'Delete',delQ:'Delete this movie from GeoLobby? This can’t be undone.',rate:'Your rating',comments:'Comments',cmPh:'What do you think of this movie?',cmBtn:'Post',cmEmpty:'No comments yet. Be the first!',cmSign:'Sign in to comment.',cmNeed:'Write a comment first.',saveFail:'Couldn’t save. Try again.',reply:'Reply',replyTo:'Replying to',episodes:'Episodes',season:'Season',ep:'Episode',noEps:'No episodes added yet.',addEp:'Add an episode',epTitle:'Episode title',epSave:'Add episode',kFilm:'Movie',kSeries:'Series or anime with episodes',fTitle:'Title',fYear:'Year',fGenre:'Genre',fAge:'Age',fDesc:'Description',fPoster:'Poster (image)',fVideo:'Video file (up to 32 MB)',fYt:'Or a YouTube link (an official trailer, for example)',fSub:'Subtitles (.srt or .vtt)',fSubLang:'Subtitle language',seriesNote:'Add episodes from the series page after you create it.',uploadBtn:'Upload',needTitle:'Enter a title.',badYt:'That YouTube link wasn’t recognized. Paste the full video address.',tooBig:'The video is over 32 MB. Choose a shorter or compressed file.',uploading:'Uploading…',upPoster:'Uploading poster…',upVideo:'Uploading video…',upSub:'Uploading subtitles…',upFail:'Upload failed',noSave:'Saving isn’t available in this view.',seriesTag:'Series',adminTools:'Admin tools',addSubs:'Add subtitles',subsNote:'Subtitles work only on uploaded videos.',addBtn:'Add',coll:'Collection',addToColl:'Add to a collection',newColl:'New collection name',inColl:'In collections:',delColl:'Delete collection',delCollQ:'Delete this collection? The movies stay.',chooseColl:'Choose or create a collection.',
login:'Sign in with Google',logout:'Sign out',noCfg:'The site isn’t connected to its database yet. Add the Supabase details to config.js.',delCm:'Delete',delCmQ:'Delete this comment?',footer:'GeoLobby only shows its own videos and official trailers. When you sign in with Google we keep only your name, to show it next to your comments.',signNote:'Sign in with Google to like, rate and comment.',noSign:'You can watch without signing in',fVideo:'Video file (up to 50 MB)',tooBig:'The video is over 50 MB. Choose a shorter or compressed file.',cmSign:'Sign in with Google to comment.',b1:['First heart','Like 1 movie'],b2:['Critic','Write 10 comments'],b3:['Rater','Rate 5 movies'],b4:['Anime fan','Like 5 anime'],b5:['Collector','5 movies in your list'],b6:['Movie buff','Watch 3 videos']},
ru:{genres:'Жанры',all:'Все',search:'Ищи фильмы, аниме, сериалы…',settings:'Настройки',account:'Мой аккаунт',close:'Закрыть',sortBy:'Сортировка',sNew:'Сначала новые',sRate:'Лучшие оценки',sLikes:'Больше всего лайков',sViews:'Самые просматриваемые',sAz:'По алфавиту',language:'Язык сайта',langNote:'Язык сохранится в твоём аккаунте. У каждого языка свой цвет занавеса.',heroSub:'Твой кинозал: фильмы, аниме и мультфильмы в одном месте.',firstUp:'Загрузи первый фильм',newIn:'Новое в зале',watch:'Смотреть',cont:'Продолжить просмотр',later:'Посмотреть позже',top:'Топ фильмов',topSub:'Больше всего лайков',films:'шт.',emptyT:'Зал пока пуст',emptyAdmin:'Загрузи первый фильм, и он появится здесь.',emptyView:'Фильмы скоро появятся.',noneT:'Ничего не найдено',noneS:'Попробуй другое слово или жанр.',searchFor:'Поиск',signIn:'Вход',noSign:'Аккаунт не загрузился в этом окне',signNote:'Открой ссылку GeoLobby со своим аккаунтом, чтобы ставить лайки, оценки и писать комментарии.',guest:'Зритель',admin:'Администратор',likesN:'лайков',cmN:'комментариев',rateN:'оценок',viewsN:'просмотров',upload:'Загрузить фильм',adminNote:'Загружать могут только администраторы.',viewNote:'Фильмы загружают администраторы GeoLobby.',badges:'Мои значки',noVideo:'Видео ещё не загружено',ytLink:'Если видео не видно, смотри на YouTube',like:'Нравится',liked:'Понравилось',addLater:'Позже',inLater:'В списке',del:'Удалить',delQ:'Удалить этот фильм из GeoLobby? Отменить будет нельзя.',rate:'Твоя оценка',comments:'Комментарии',cmPh:'Что думаешь об этом фильме?',cmBtn:'Отправить',cmEmpty:'Комментариев пока нет. Будь первым!',cmSign:'Войди, чтобы комментировать.',cmNeed:'Сначала напиши комментарий.',saveFail:'Не удалось сохранить. Попробуй ещё раз.',reply:'Ответить',replyTo:'Ответ:',episodes:'Серии',season:'Сезон',ep:'Серия',noEps:'Серии ещё не добавлены.',addEp:'Добавить серию',epTitle:'Название серии',epSave:'Добавить серию',kFilm:'Фильм',kSeries:'Сериал или аниме с сериями',fTitle:'Название',fYear:'Год',fGenre:'Жанр',fAge:'Возраст',fDesc:'Описание',fPoster:'Постер (картинка)',fVideo:'Видеофайл (до 32 МБ)',fYt:'Или ссылка на YouTube (например, официальный трейлер)',fSub:'Субтитры (.srt или .vtt)',fSubLang:'Язык субтитров',seriesNote:'Серии добавишь со страницы сериала после его создания.',uploadBtn:'Загрузить',needTitle:'Введи название.',badYt:'Ссылка YouTube не распознана. Вставь полный адрес видео.',tooBig:'Видео больше 32 МБ. Выбери файл короче или сожми его.',uploading:'Загрузка…',upPoster:'Загружается постер…',upVideo:'Загружается видео…',upSub:'Загружаются субтитры…',upFail:'Не удалось загрузить',noSave:'Сохранение в этом окне недоступно.',seriesTag:'Сериал',adminTools:'Инструменты администратора',addSubs:'Добавить субтитры',subsNote:'Субтитры работают только с загруженным видео.',addBtn:'Добавить',coll:'Подборка',addToColl:'Добавить в подборку',newColl:'Название новой подборки',inColl:'В подборках:',delColl:'Удалить подборку',delCollQ:'Удалить эту подборку? Фильмы останутся.',chooseColl:'Выбери или создай подборку.',
login:'Войти через Google',logout:'Выйти',noCfg:'Сайт ещё не подключён к базе данных. Впиши данные Supabase в config.js.',delCm:'Удалить',delCmQ:'Удалить этот комментарий?',footer:'На GeoLobby публикуются только собственные видео и официальные трейлеры. При входе через Google мы храним только твоё имя, чтобы показывать его у комментариев.',signNote:'Войди через Google, чтобы ставить лайки, оценки и комментировать.',noSign:'Смотреть можно и без входа',fVideo:'Видеофайл (до 50 МБ)',tooBig:'Видео больше 50 МБ. Выбери файл короче или сожми его.',cmSign:'Войди через Google, чтобы комментировать.',b1:['Первое сердце','Лайкни 1 фильм'],b2:['Критик','Напиши 10 комментариев'],b3:['Оценщик','Оцени 5 фильмов'],b4:['Фанат аниме','Лайкни 5 аниме'],b5:['Коллекционер','5 фильмов в списке'],b6:['Киноман','Посмотри 3 видео']}};
const SUBL={ka:'ქართული',en:'English',ru:'Русский'};
const HUES=[['#0f5257','#04191b'],['#6b3fa0','#1a0b2b'],['#b5541b','#2a1004'],['#1d4e89','#06152a'],['#4d7c0f','#122104'],['#8a2d4f','#22070f']];
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang='ka';try{const l=localStorage.getItem('gl-lang');if(T[l])lang=l}catch{}
const t=k=>T[lang][k]??T.ka[k]??k;
const gName=k=>{const g=GENRES.find(x=>x[0]===k);return g?g[LI[lang]]:(k||'')};
const CFG=window.GEOLOBBY_CONFIG||{};
const MAXV=50*1024*1024;
let sb=null,me=null,canEdit=false,profile=null,cmRows=[];
let movies=[],colls=[],likeDocs={},rateDocs={},viewDocs={},clikeDocs={},state={later:[],prog:{}},stateReady=false;
let genre='all',q='',sort='new',openId=null,curEp=null,busy=false,kind='film',lastSave=0,replyTo=null;
const subUrls={};

const media=p=>p?sb.storage.from('media').getPublicUrl(p).data.publicUrl:'';
const ytId=u=>{const m=String(u||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);return m?m[1]:null};
const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return HUES[h%HUES.length]};
const countIn=(docs,id,f='ids')=>Object.values(docs).filter(d=>(d[f]||[]).includes(id)).length;
const likeCount=id=>countIn(likeDocs,id);
const viewCount=id=>countIn(viewDocs,id);
const myLikes=()=>(likeDocs[me]?.ids)||[];
const myRates=()=>(rateDocs[me]?.r)||{};
const myComments=()=>cmRows.filter(c=>c.user_id===me);
const avgRate=id=>{const v=Object.values(rateDocs).map(d=>d.r?.[id]).filter(n=>n>=1&&n<=5);return v.length?{a:v.reduce((x,y)=>x+y,0)/v.length,n:v.length}:null};
const allComments=id=>cmRows.filter(c=>c.movie_id===id).map(c=>({k:c.id,p:c.parent_id,t:c.body,at:Date.parse(c.created_at),uid:c.user_id,name:c.author_name}));
const initial=n=>(n||'?').trim().charAt(0).toUpperCase()||'?';
const metaLine=m=>[gName(m.genre),m.year,`♥ ${likeCount(m.id)}`,avgRate(m.id)?`★ ${avgRate(m.id).a.toFixed(1)}`:'',`👁 ${viewCount(m.id)}`].filter(Boolean).map(esc).join(' · ');
const posterHTML=(m,extra='')=>{const [a,b]=hue(m.title);const bd=[m.age?`<span class="age">${esc(m.age)}</span>`:'',m.kind==='series'?`<span>${esc(t('seriesTag'))}</span>`:''].join('');return `<div class="poster" style="background:linear-gradient(170deg,${a},${b})">${m.poster_path?`<img alt="" loading="lazy" src="${esc(media(m.poster_path))}">`:`<div class="pt">${esc(m.title)}</div>`}${bd?`<div class="pbadges">${bd}</div>`:''}${extra}</div>`};
const card=(m,extra='')=>`<button class="card" data-open="${esc(m.id)}">${posterHTML(m,extra)}<b>${esc(m.title)}</b><span>${metaLine(m)}</span></button>`;

function openCurtains(){document.querySelectorAll('.drape').forEach(d=>{d.classList.remove('go');void d.offsetWidth;d.classList.add('go')})}
function applyLang(){
  document.documentElement.lang=lang;document.documentElement.dataset.lang=lang;
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
  document.querySelectorAll('[data-tp]').forEach(el=>el.placeholder=t(el.dataset.tp));
  document.querySelectorAll('[data-ta]').forEach(el=>{el.setAttribute('aria-label',t(el.dataset.ta));el.title=t(el.dataset.ta)});
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
  $('#sort').innerHTML=[['new','sNew'],['rate','sRate'],['likes','sLikes'],['views','sViews'],['az','sAz']].map(([v,k])=>`<option value="${v}">${esc(t(k))}</option>`).join('');
  $('#sort').value=sort;
}
function renderGenres(){
  const all=[['all'],...GENRES];
  $('#genres').innerHTML=all.map(([k])=>{const n=k==='all'?movies.length:movies.filter(m=>m.genre===k).length;return `<button class="chip" data-g="${k}" aria-pressed="${k===genre}">${esc(k==='all'?t('all'):gName(k))}<small>${n}</small></button>`}).join('');
  $('#gCur').textContent=genre==='all'?'':'· '+gName(genre);
}
function filtered(){
  const s=q.trim().toLowerCase();
  const l=movies.filter(m=>(genre==='all'||m.genre===genre)&&(!s||(m.title+' '+(m.descr||'')).toLowerCase().includes(s)));
  const by={new:(a,b)=>b.ts-a.ts,rate:(a,b)=>(avgRate(b.id)?.a||0)-(avgRate(a.id)?.a||0),likes:(a,b)=>likeCount(b.id)-likeCount(a.id),views:(a,b)=>viewCount(b.id)-viewCount(a.id),az:(a,b)=>a.title.localeCompare(b.title)}[sort];
  return l.sort((a,b)=>by(a,b)||b.ts-a.ts);
}
function renderShelves(){
  if(q.trim()||genre!=='all'||!movies.length){$('#shelves').innerHTML='';return}
  let h='';
  const cont=Object.entries(state.prog||{}).filter(([,p])=>p.d&&p.t>20&&p.t<p.d-30).sort((a,b)=>b[1].at-a[1].at).map(([k,p])=>{const m=movies.find(x=>x.id===k.split('|')[0]);return m?{m,p}:null}).filter(Boolean).slice(0,12);
  if(cont.length)h+=`<section class="shelf"><h2>${esc(t('cont'))}</h2><div class="row-scroll">${cont.map(({m,p})=>card(m,`<div class="bar"><i style="width:${Math.round(p.t/p.d*100)}%"></i></div>`)).join('')}</div></section>`;
  const later=(state.later||[]).map(id=>movies.find(m=>m.id===id)).filter(Boolean);
  if(later.length)h+=`<section class="shelf"><h2>${esc(t('later'))}</h2><div class="row-scroll">${later.map(m=>card(m)).join('')}</div></section>`;
  const top=movies.map(m=>({m,l:likeCount(m.id),r:avgRate(m.id)?.a||0})).filter(x=>x.l||x.r).sort((a,b)=>b.l-a.l||b.r-a.r).slice(0,10);
  if(top.length)h+=`<section class="shelf"><h2>${esc(t('top'))}<small>${esc(t('topSub'))}</small></h2><div class="row-scroll">${top.map((x,i)=>card(x.m,`<span class="rank">${i+1}</span>`)).join('')}</div></section>`;
  for(const c of colls){const ms=(c.ids||[]).map(id=>movies.find(m=>m.id===id)).filter(Boolean);if(!ms.length&&!canEdit)continue;
    h+=`<section class="shelf"><h2>${esc(c.name)}${canEdit?`<button class="x2" data-delcoll="${esc(c.id)}">${esc(t('delColl'))}</button>`:''}</h2>${ms.length?`<div class="row-scroll">${ms.map(m=>card(m)).join('')}</div>`:`<p class="note">${esc(t('chooseColl'))}</p>`}</section>`}
  $('#shelves').innerHTML=h;
}
function renderGrid(){
  const list=filtered();
  $('#listTitle').textContent=q.trim()?`${t('searchFor')}: „${q.trim()}“`:(genre==='all'?t('all'):gName(genre));
  $('#listCount').textContent=movies.length?`${list.length} ${t('films')}`:'';
  if(!sb){$('#grid').innerHTML=`<div class="empty" style="grid-column:1/-1"><strong>GeoLobby</strong>${esc(t('noCfg'))}</div>`;return}
  if(!movies.length){$('#grid').innerHTML=`<div class="empty" style="grid-column:1/-1"><strong>${esc(t('emptyT'))}</strong>${canEdit?`${esc(t('emptyAdmin'))}<br><br><button class="btn" data-up>${esc(t('upload'))}</button>`:esc(t('emptyView'))}</div>`;return}
  if(!list.length){$('#grid').innerHTML=`<div class="empty" style="grid-column:1/-1"><strong>${esc(t('noneT'))}</strong>${esc(t('noneS'))}</div>`;return}
  $('#grid').innerHTML=list.map(m=>card(m)).join('');
}
function renderHero(){
  const f=movies[0];
  if(!f){$('#screen').innerHTML=`<h1>GeoLobby</h1>${canEdit?`<button class="btn" data-up>${esc(t('firstUp'))}</button>`:''}`;return}
  const d=f.descr||'';
  $('#screen').innerHTML=`<div class="feat">${posterHTML(f)}<div><span class="tag">${esc(t('newIn'))}</span><h2 class="ftitle">${esc(f.title)}</h2><p style="margin:0 0 18px">${esc(d.slice(0,160))}${d.length>160?'…':''}</p><div class="row"><button class="btn" data-open="${esc(f.id)}">${esc(t('watch'))}</button><span class="meta">${metaLine(f)}</span></div></div></div>`;
}
function badgeList(){
  const likes=myLikes(),cms=myComments().length,rates=Object.keys(myRates()).length;
  const anime=likes.filter(id=>movies.find(m=>m.id===id)?.genre==='anime').length;
  const watched=Object.values(state.prog||{}).filter(p=>p.t>60||(p.d&&p.t>p.d*.5)).length;
  return [['b1','❤',likes.length,1],['b2','✎',cms,10],['b3','★',rates,5],['b4','✦',anime,5],['b5','☰',(state.later||[]).length,5],['b6','▶',watched,3]];
}
function renderAcct(){
  if(!me){$('#acctBox').innerHTML=`<div class="who"><div class="av">?</div><div><b>${esc(t('signIn'))}</b><small>${esc(t('noSign'))}</small></div></div><p class="note">${esc(t('signNote'))}</p>${sb?`<button class="btn" data-login>${esc(t('login'))}</button>`:''}`;$('#badgeBox').innerHTML='';return}
  const n=profile?.name||t('guest'),av=profile?.avatar||'';
  $('#acctBox').innerHTML=`<div class="who"><div class="av">${av.startsWith('https://')?`<img alt="" referrerpolicy="no-referrer" src="${esc(av)}">`:esc(initial(n))}</div><div><b>${esc(n)}</b><small>${esc(canEdit?t('admin'):t('guest'))}</small></div></div>
  <div class="stats"><div><b>${myLikes().length}</b>${esc(t('likesN'))}</div><div><b>${Object.keys(myRates()).length}</b>${esc(t('rateN'))}</div><div><b>${myComments().length}</b>${esc(t('cmN'))}</div></div>
  ${canEdit?`<button class="btn" data-up>${esc(t('upload'))}</button><p class="note">${esc(t('adminNote'))}</p>`:`<p class="note">${esc(t('viewNote'))}</p>`}
  <button class="btn ghost" data-logout>${esc(t('logout'))}</button>`;
  $('#badgeBox').innerHTML=`<h3>${esc(t('badges'))}</h3><div class="badges">${badgeList().map(([k,ic,v,goal])=>{const on=v>=goal,[nm,how]=t(k);return `<div class="bd${on?' on':''}"><i aria-hidden="true">${ic}</i><div><b>${esc(nm)}</b><small>${esc(how)} · ${Math.min(v,goal)}/${goal}</small></div></div>`}).join('')}</div>`;
}
function render(){renderGenres();renderShelves();renderGrid();renderHero();renderAcct();if(openId&&$('#movieDlg').open)renderMovie(false)}

function playerHTML(src){
  if(!src)return esc(t('noVideo'));
  if(src.video_path)return `<video id="vid" controls playsinline src="${esc(media(src.video_path))}"></video>`;
  const y=ytId(src.yt);
  return y?`<iframe src="https://www.youtube-nocookie.com/embed/${y}" title="video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`:esc(t('noVideo'));
}
const srtToVtt=s=>s.trim().startsWith('WEBVTT')?s:'WEBVTT\n\n'+s.replace(/\r/g,'').replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g,'$1.$2');
async function addTracks(src){
  const v=$('#vid');if(!v||!src?.subs?.length)return;
  for(const s of src.subs){
    try{
      if(!subUrls[s.path]){const r=await fetch(media(s.path));subUrls[s.path]=URL.createObjectURL(new Blob([srtToVtt(await r.text())],{type:'text/vtt'}))}
      if($('#vid')!==v)return;
      const tr=document.createElement('track');tr.kind='subtitles';tr.srclang=s.l;tr.label=SUBL[s.l]||s.l;tr.src=subUrls[s.path];if(s.l===lang)tr.default=true;v.appendChild(tr);
    }catch{}
  }
}
function commentHTML(c,replies){
  const cl=countIn(clikeDocs,c.k),mine=(clikeDocs[me]?.ids||[]).includes(c.k);
  const canDel=me&&(c.uid===me||canEdit);
  return `<div class="cm-item"><div class="av">${esc(initial(c.name))}</div><div style="flex:1"><b>${esc(c.name||t('guest'))}</b><small>${new Date(c.at).toLocaleDateString(lang==='en'?'en-GB':lang==='ru'?'ru-RU':'ka-GE')}</small><p>${esc(c.t)}</p>
  <div class="acts"><button data-clike="${esc(c.k)}" aria-pressed="${mine}"${me?'':' disabled'}>♥ ${cl}</button>${me&&!c.p?`<button data-reply="${esc(c.k)}">${esc(t('reply'))}</button>`:''}${canDel?`<button data-delcm="${esc(c.k)}">${esc(t('delCm'))}</button>`:''}</div>
  ${replies&&replies.length?`<div class="replies">${replies.map(r=>commentHTML(r)).join('')}</div>`:''}</div></div>`;
}
function renderMovie(full=true){
  const m=movies.find(x=>x.id===openId);if(!m){$('#movieDlg').close();return}
  const eps=(m.episodes||[]).slice().sort((a,b)=>a.s-b.s||a.e-b.e);
  if(m.kind==='series'&&!eps.find(e=>e.id===curEp))curEp=eps[0]?.id||null;
  const src=m.kind==='series'?eps.find(e=>e.id===curEp):m;
  const key=m.id+(m.kind==='series'&&curEp?'|'+curEp:'');
  const pkey=key+'#'+(src?.subs?.length||0)+(src?.video_path||src?.yt||'');
  const liked=myLikes().includes(m.id),inLater=(state.later||[]).includes(m.id),my=myRates()[m.id]||0,av=avgRate(m.id);
  const all=allComments(m.id);
  const tops=all.filter(c=>!c.p).sort((a,b)=>b.at-a.at);
  const y=src&&!src.video_path&&ytId(src.yt);
  const top=`<div class="dlg-h"><div><span class="tag">${m.age?esc(m.age)+' · ':''}${metaLine(m)}</span><h3>${esc(m.title)}</h3></div><button class="x" data-close aria-label="${esc(t('close'))}">✕</button></div>`;
  const ylink=y?`<a class="meta" href="https://www.youtube.com/watch?v=${y}" target="_blank" rel="noopener">${esc(t('ytLink'))}</a>`:'';
  const inC=colls.filter(c=>(c.ids||[]).includes(m.id));
  const admin=canEdit?`<details class="sub"><summary class="meta" style="cursor:pointer;min-height:32px">${esc(t('adminTools'))}</summary><div class="admin-tools" style="margin-top:12px">
   <div class="two"><label>${esc(t('fAge'))}<select id="aAge">${['','0+','6+','12+','16+','18+'].map(a=>`<option value="${a}"${(m.age||'')===a?' selected':''}>${a||'—'}</option>`).join('')}</select></label><span></span></div>
   <form class="f" id="subForm"><p class="meta" style="margin:0">${esc(t('addSubs'))}${m.kind==='series'&&src?` · ${esc(t('season'))} ${esc(src.s)} ${esc(t('ep'))} ${esc(src.e)}`:''}</p><div class="two"><input type="file" id="sFile" accept=".srt,.vtt"><select id="sLang">${Object.entries(SUBL).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></div><p class="note" style="margin:0">${esc(t('subsNote'))}${src?.subs?.length?' · '+src.subs.map(s=>SUBL[s.l]).join(', '):''}</p><p class="err" id="sErr"></p><button class="btn ghost" type="submit"${src?'':' disabled'}>${esc(t('addBtn'))}</button></form>
   <form class="f" id="collForm"><p class="meta" style="margin:0">${esc(t('addToColl'))}${inC.length?` · ${esc(t('inColl'))} ${inC.map(c=>esc(c.name)).join(', ')}`:''}</p><div class="two"><select id="cSel"><option value="">${esc(t('newColl'))} ↓</option>${colls.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select><input type="text" id="cNew" maxlength="40" placeholder="${esc(t('newColl'))}"></div><p class="err" id="cErr"></p><button class="btn ghost" type="submit">${esc(t('addBtn'))}</button></form>
   ${m.kind==='series'?`<form class="f" id="epForm"><p class="meta" style="margin:0">${esc(t('addEp'))}</p><div class="three"><label>${esc(t('season'))}<input type="number" id="eS" min="1" value="${eps.length?eps[eps.length-1].s:1}"></label><label>${esc(t('ep'))}<input type="number" id="eE" min="1" value="${eps.length?eps[eps.length-1].e+1:1}"></label><label>${esc(t('epTitle'))}<input type="text" id="eT" maxlength="80"></label></div><label>${esc(t('fVideo'))}<input type="file" id="eV" accept="video/*"></label><label>${esc(t('fYt'))}<input type="url" id="eY"></label><p class="err" id="eErr"></p><button class="btn" type="submit" id="eSave">${esc(t('epSave'))}</button></form>`:''}
   <button class="btn ghost" id="delBtn">${esc(t('del'))}</button></div></details>`:'';
  const rt=replyTo&&all.find(c=>c.k===replyTo);
  const rest=`${m.kind==='series'?`<div><p class="meta" style="margin:0 0 8px">${esc(t('episodes'))}</p>${eps.length?`<div class="eps">${eps.map(e=>`<button class="ep" data-ep="${esc(e.id)}" aria-pressed="${e.id===curEp}">${esc(t('season'))} ${esc(e.s)} · ${esc(t('ep'))} ${esc(e.e)}${e.title?'<br>'+esc(e.title):''}</button>`).join('')}</div>`:`<p class="note" style="margin:0">${esc(t('noEps'))}</p>`}</div>`:''}
  ${m.descr?`<p style="margin:0">${esc(m.descr)}</p>`:''}
  <div class="row">
   <button class="tog" id="likeBtn" aria-pressed="${liked}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.4-9.3-9A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 9.3 6c-2.3 4.6-9.3 9-9.3 9z"/></svg>${esc(liked?t('liked'):t('like'))} · ${likeCount(m.id)}</button>
   <button class="tog" id="laterBtn" aria-pressed="${inLater}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4z"/></svg>${esc(inLater?t('inLater'):t('addLater'))}</button>
   <span class="meta">👁 ${viewCount(m.id)} ${esc(t('viewsN'))}</span>
  </div>
  <div class="row"><span class="meta">${esc(t('rate'))}</span><span class="stars">${[1,2,3,4,5].map(n=>`<button data-star="${n}" class="${n<=my?'on':''}" aria-label="${n}">★</button>`).join('')}</span>${av?`<span class="meta">${av.a.toFixed(1)} / 5 (${av.n})</span>`:''}</div>
  ${admin}
  <div class="cm sub"><p class="meta" style="margin:0">${esc(t('comments'))} (${all.length})</p>
  ${me?`${rt?`<span class="replyto">${esc(t('replyTo'))} ${esc(rt.name||t('guest'))}<button type="button" data-unreply aria-label="${esc(t('close'))}">✕</button></span>`:''}<form class="row" id="cmForm"><input type="text" id="cmText" maxlength="300" placeholder="${esc(t('cmPh'))}" style="flex:1 1 220px"><button class="btn" type="submit">${esc(t('cmBtn'))}</button></form><p class="err" id="cmErr"></p>`:`<div class="row"><p class="note" style="margin:0">${esc(t('cmSign'))}</p>${sb?`<button class="btn ghost" data-login>${esc(t('login'))}</button>`:''}</div>`}
  ${tops.map(c=>commentHTML(c,all.filter(r=>r.p===c.k).sort((a,b)=>a.at-b.at))).join('')||`<p class="note">${esc(t('cmEmpty'))}</p>`}</div>`;
  const body=$('#movieBody');
  if(full||!$('#player'))body.innerHTML='<div id="mTop"></div><div class="player" id="player"></div><div id="ytl"></div><div id="mRest" style="display:flex;flex-direction:column;gap:16px"></div>';
  $('#mTop').innerHTML=top;
  if($('#player').dataset.key!==pkey){$('#player').dataset.key=pkey;$('#player').innerHTML=playerHTML(src);$('#ytl').innerHTML=ylink;wireVideo(key);addTracks(src)}
  const a=document.activeElement,busyForm=a&&$('#mRest').contains(a)&&(/INPUT|TEXTAREA|SELECT/.test(a.tagName))&&(a.value||a.type==='file');
  const det=$('#mRest details')?.open;
  if(!busyForm){$('#mRest').innerHTML=rest;if(det&&$('#mRest details'))$('#mRest details').open=true}
}
function wireVideo(key){
  const v=$('#vid');if(!v)return;
  v.addEventListener('loadedmetadata',()=>{const p=state.prog?.[key];if(p&&p.t>5&&p.t<v.duration-10)v.currentTime=p.t});
  const save=force=>{if(!v.duration||!isFinite(v.duration))return;const now=Date.now();if(!force&&now-lastSave<15000)return;lastSave=now;state.prog={...(state.prog||{}),[key]:{t:Math.floor(v.currentTime),d:Math.floor(v.duration),at:now}};saveState()};
  v.addEventListener('timeupdate',()=>save(false));v.addEventListener('pause',()=>save(true));v.addEventListener('ended',()=>save(true));
}
function openMovie(id){
  openId=id;curEp=null;replyTo=null;renderMovie(true);if(!$('#movieDlg').open)$('#movieDlg').showModal();
  if(sb&&me&&!(viewDocs[me]?.ids||[]).includes(id))sb.from('views').upsert({user_id:me,movie_id:id},{ignoreDuplicates:true}).then(()=>loadActs());
}

// ---- data ----
const group=(rows,key,val)=>{const o={};for(const r of rows){(o[r.user_id]??={[key]:key==='r'?{}:[]});if(key==='r')o[r.user_id].r[r.movie_id]=r.stars;else o[r.user_id][key].push(r[val])}return o};
async function loadMovies(){
  const [mv,cl]=await Promise.all([sb.from('movies').select('*').order('created_at',{ascending:false}).limit(2000),sb.from('collections').select('*').order('created_at')]);
  movies=(mv.data||[]).map(m=>({...m,ts:Date.parse(m.created_at)||0}));colls=cl.data||[];render();
}
async function loadActs(){
  const [l,r,v,c,cl]=await Promise.all([sb.from('likes').select('user_id,movie_id').limit(20000),sb.from('ratings').select('user_id,movie_id,stars').limit(20000),sb.from('views').select('user_id,movie_id').limit(50000),sb.from('comments').select('id,movie_id,user_id,parent_id,body,author_name,created_at').order('created_at',{ascending:false}).limit(5000),sb.from('comment_likes').select('user_id,comment_id').limit(20000)]);
  likeDocs=group(l.data||[],'ids','movie_id');rateDocs=group(r.data||[],'r');viewDocs=group(v.data||[],'ids','movie_id');cmRows=c.data||[];clikeDocs=group(cl.data||[],'ids','comment_id');
  render();
}
async function loadMe(session){
  me=session?.user?.id||null;canEdit=false;profile=null;stateReady=false;state={later:[],prog:{}};
  if(me){
    const md=session.user.user_metadata||{};profile={name:md.full_name||md.name||session.user.email,avatar:md.avatar_url||md.picture||''};
    const [adm,st]=await Promise.all([sb.rpc('is_admin'),sb.from('user_state').select('*').eq('user_id',me).maybeSingle()]);
    canEdit=adm.data===true;
    if(!st.error){const d=st.data||{};state={later:[...(d.later||[])],prog:{...(d.prog||{})}};stateReady=true;if(d.lang&&T[d.lang]&&d.lang!==lang){lang=d.lang;try{localStorage.setItem('gl-lang',lang)}catch{}applyLang();openCurtains()}}
  }
  render();
}
let stateTimer=null;
function saveState(){
  if(!sb||!me||!stateReady)return;clearTimeout(stateTimer);
  stateTimer=setTimeout(()=>sb.from('user_state').upsert({user_id:me,later:state.later||[],prog:state.prog||{},lang,updated_at:new Date().toISOString()}).then(()=>{}),400);
}
function needLogin(){if(me)return false;if(confirm(t('signNote')))login();return true}
function login(){if(sb)sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}})}
async function act(fn){if(needLogin()||busy)return;busy=true;try{const r=await fn();if(r?.error)throw r.error}catch{alert(t('saveFail'))}busy=false;await loadActs()}
function toggleLike(){const has=myLikes().includes(openId);act(()=>has?sb.from('likes').delete().match({user_id:me,movie_id:openId}):sb.from('likes').insert({user_id:me,movie_id:openId}))}
function toggleCLike(k){const has=(clikeDocs[me]?.ids||[]).includes(k);act(()=>has?sb.from('comment_likes').delete().match({user_id:me,comment_id:k}):sb.from('comment_likes').insert({user_id:me,comment_id:k}))}
function rate(n){const cur=myRates()[openId];act(()=>cur===n?sb.from('ratings').delete().match({user_id:me,movie_id:openId}):sb.from('ratings').upsert({user_id:me,movie_id:openId,stars:n}))}
function toggleLater(){if(needLogin()||!stateReady)return;const l=state.later||[];state.later=l.includes(openId)?l.filter(i=>i!==openId):[openId,...l];saveState();render()}
async function addComment(e){
  e.preventDefault();const tx=$('#cmText').value.trim();
  if(!tx){$('#cmErr').textContent=t('cmNeed');return}
  if(busy)return;busy=true;$('#cmText').value='';
  const row={movie_id:openId,body:tx};if(replyTo)row.parent_id=replyTo;
  const {error}=await sb.from('comments').insert(row);busy=false;
  if(error){$('#cmText').value=tx;$('#cmErr').textContent=t('saveFail');return}
  replyTo=null;await loadActs();
}
async function delComment(id){if(!confirm(t('delCmQ')))return;const {error}=await sb.from('comments').delete().eq('id',id);if(error)alert(t('saveFail'));await loadActs()}

// ---- admin ----
const ext=f=>(f.name.split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,5)||'bin';
async function upload(file,folder,type){
  const path=`${folder}/${crypto.randomUUID()}.${ext(file)}`;
  const {error}=await sb.storage.from('media').upload(path,file,{contentType:type||file.type||undefined,upsert:false});
  if(error)throw error;return path;
}
async function uploadSub(file,l){const txt=srtToVtt(await file.text());const path=await upload(new File([txt],'s.vtt',{type:'text/vtt'}),'subs','text/vtt');return {l,path}}
async function updMovie(id,patch){const {error}=await sb.from('movies').update(patch).eq('id',id);if(error)throw error;await loadMovies()}
async function delMovie(){if(!confirm(t('delQ')))return;const {error}=await sb.from('movies').delete().eq('id',openId);if(error){alert(t('saveFail'));return}$('#movieDlg').close();await loadMovies();await loadActs()}
async function addSubs(e){
  e.preventDefault();const err=$('#sErr');err.textContent='';const f=$('#sFile').files[0];if(!f){err.textContent=t('fSub');return}
  const m=movies.find(x=>x.id===openId);
  try{
    const s=await uploadSub(f,$('#sLang').value);
    if(m.kind==='series')await updMovie(m.id,{episodes:(m.episodes||[]).map(ep=>ep.id===curEp?{...ep,subs:[...(ep.subs||[]).filter(x=>x.l!==s.l),s]}:ep)});
    else await updMovie(m.id,{subs:[...(m.subs||[]).filter(x=>x.l!==s.l),s]});
  }catch(ex){err.textContent=t('upFail')+': '+(ex?.message||'')}
}
async function addToColl(e){
  e.preventDefault();const err=$('#cErr');err.textContent='';
  const id=$('#cSel').value,nm=$('#cNew').value.trim();
  try{
    if(id){const c=colls.find(x=>x.id===id);if(!(c.ids||[]).includes(openId)){const {error}=await sb.from('collections').update({ids:[...(c.ids||[]),openId]}).eq('id',id);if(error)throw error}}
    else if(nm){const {error}=await sb.from('collections').insert({name:nm,ids:[openId]});if(error)throw error}
    else{err.textContent=t('chooseColl');return}
    await loadMovies();
  }catch{err.textContent=t('saveFail')}
}
async function delColl(id){if(!confirm(t('delCollQ')))return;const {error}=await sb.from('collections').delete().eq('id',id);if(error)alert(t('saveFail'));await loadMovies()}
async function setAge(v){try{await updMovie(openId,{age:v})}catch{alert(t('saveFail'))}}
async function addEpisode(e){
  e.preventDefault();const err=$('#eErr');err.textContent='';
  const m=movies.find(x=>x.id===openId);const yt=$('#eY').value.trim(),vf=$('#eV').files[0];
  if(yt&&!ytId(yt)){err.textContent=t('badYt');return}
  if(vf&&vf.size>MAXV){err.textContent=t('tooBig');return}
  const btn=$('#eSave');btn.disabled=true;btn.textContent=t('uploading');
  try{
    const ep={id:crypto.randomUUID(),s:+$('#eS').value||1,e:+$('#eE').value||1,title:$('#eT').value.trim(),yt:ytId(yt)?yt:''};
    if(vf){btn.textContent=t('upVideo');ep.video_path=await upload(vf,'videos')}
    curEp=ep.id;await updMovie(m.id,{episodes:[...(m.episodes||[]),ep]});
  }catch(ex){err.textContent=t('upFail')+': '+(ex?.message||'');btn.disabled=false;btn.textContent=t('epSave')}
}
function setKind(k){kind=k;document.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===k));$('#filmOnly').style.display=k==='film'?'grid':'none';$('#seriesNote').hidden=k==='film'}
function openUpload(){
  if(!canEdit)return;
  $('#fGenre').innerHTML=GENRES.map(([k])=>`<option value="${k}">${esc(gName(k))}</option>`).join('');
  if(genre!=='all')$('#fGenre').value=genre;
  $('#fSubLang').value=lang;
  setKind('film');$('#fErr').textContent='';$('#upDlg').showModal();
}
async function saveMovie(e){
  e.preventDefault();const err=$('#fErr');err.textContent='';
  const title=$('#fTitle').value.trim(),yt=kind==='film'?$('#fYt').value.trim():'',pf=$('#fPoster').files[0],vf=kind==='film'?$('#fVideo').files[0]:null,sf=kind==='film'?$('#fSub').files[0]:null;
  if(!title){err.textContent=t('needTitle');return}
  if(yt&&!ytId(yt)){err.textContent=t('badYt');return}
  if(vf&&vf.size>MAXV){err.textContent=t('tooBig');return}
  if(!sb||!canEdit){err.textContent=t('noSave');return}
  const btn=$('#fSave');btn.disabled=true;btn.textContent=t('uploading');
  try{
    const row={title,kind,genre:$('#fGenre').value,age:$('#fAge').value,year:$('#fYear').value||'',descr:$('#fDesc').value.trim(),yt:ytId(yt)?yt:''};
    if(pf){btn.textContent=t('upPoster');row.poster_path=await upload(pf,'posters')}
    if(vf){btn.textContent=t('upVideo');row.video_path=await upload(vf,'videos')}
    if(sf){btn.textContent=t('upSub');row.subs=[await uploadSub(sf,$('#fSubLang').value)]}
    const {data,error}=await sb.from('movies').insert(row).select('id').single();if(error)throw error;
    $('#upForm').reset();$('#upDlg').close();genre='all';q='';$('#q').value='';await loadMovies();
    if(kind==='series'&&data?.id)openMovie(data.id);
  }catch(ex){err.textContent=t('upFail')+': '+(ex?.message||'')}
  btn.disabled=false;btn.textContent=t('uploadBtn');
}
function toggleGenres(force){const p=$('#gpanel'),open=force??p.hidden;p.hidden=!open;$('#gBtn').setAttribute('aria-expanded',open)}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-g],[data-open],[data-up],[data-close],[data-lang],[data-kind],[data-star],[data-ep],[data-clike],[data-reply],[data-unreply],[data-delcoll],[data-delcm],[data-login],[data-logout],#likeBtn,#laterBtn,#delBtn,#acctTop,#gBtn,#setBtn');
  if(!el){if(!$('#gpanel').hidden&&!e.target.closest('#gpanel'))toggleGenres(false);return}
  if(el.dataset.g){genre=el.dataset.g;toggleGenres(false);render();$('#listTitle').scrollIntoView({behavior:'smooth',block:'center'})}
  else if(el.dataset.open)openMovie(el.dataset.open);
  else if(el.hasAttribute('data-up'))openUpload();
  else if(el.hasAttribute('data-close'))el.closest('dialog').close();
  else if(el.hasAttribute('data-login'))login();
  else if(el.hasAttribute('data-logout'))sb.auth.signOut();
  else if(el.dataset.lang){if(lang!==el.dataset.lang){lang=el.dataset.lang;try{localStorage.setItem('gl-lang',lang)}catch{}applyLang();render();saveState();openCurtains()}}
  else if(el.dataset.kind)setKind(el.dataset.kind);
  else if(el.dataset.star){if(!needLogin())rate(+el.dataset.star)}
  else if(el.dataset.ep){curEp=el.dataset.ep;renderMovie(true)}
  else if(el.dataset.clike)toggleCLike(el.dataset.clike);
  else if(el.dataset.reply){replyTo=el.dataset.reply;renderMovie(false);$('#cmText')?.focus()}
  else if(el.hasAttribute('data-unreply')){replyTo=null;renderMovie(false)}
  else if(el.dataset.delcoll)delColl(el.dataset.delcoll);
  else if(el.dataset.delcm)delComment(el.dataset.delcm);
  else if(el.id==='likeBtn')toggleLike();
  else if(el.id==='laterBtn')toggleLater();
  else if(el.id==='delBtn')delMovie();
  else if(el.id==='gBtn')toggleGenres();
  else if(el.id==='setBtn'){applyLang();$('#setDlg').showModal()}
  else if(el.id==='acctTop')$('#acct').scrollIntoView({behavior:'smooth',block:'start'});
});
document.addEventListener('change',e=>{if(e.target.id==='aAge')setAge(e.target.value);if(e.target.id==='sort'){sort=e.target.value;renderGrid()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#gpanel').hidden)toggleGenres(false)});
document.addEventListener('submit',e=>{const id=e.target.id;if(id==='cmForm')addComment(e);else if(id==='upForm')saveMovie(e);else if(id==='epForm')addEpisode(e);else if(id==='subForm')addSubs(e);else if(id==='collForm')addToColl(e)});
$('#q').addEventListener('input',e=>{q=e.target.value;renderShelves();renderGrid()});
$('#movieDlg').addEventListener('close',()=>{openId=null;replyTo=null;$('#movieBody').innerHTML=''});

applyLang();openCurtains();
if(window.supabase&&CFG.url&&CFG.anonKey&&!/YOUR|შენი/.test(CFG.url+CFG.anonKey)){
  sb=window.supabase.createClient(CFG.url,CFG.anonKey);
  render();
  sb.auth.onAuthStateChange((ev,session)=>{if(['INITIAL_SESSION','SIGNED_IN','SIGNED_OUT'].includes(ev))loadMe(session)});
  loadMovies();loadActs();
  addEventListener('focus',()=>{loadMovies();loadActs()});
}else render();
}
