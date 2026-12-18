{
const GENRES=[['film','ფილმები','Movies','Фильмы'],['series','სერიალები','Series','Сериалы'],['anime','ანიმეები','Anime','Аниме'],['animation','ანიმაციები','Animation','Мультфильмы'],['action','მძაფრსიუჟეტიანი','Action','Боевики'],['adventure','სათავგადასავლო','Adventure','Приключения'],['comedy','კომედია','Comedy','Комедии'],['drama','დრამა','Drama','Драмы'],['thriller','თრილერი','Thriller','Триллеры'],['horror','საშინელებათა','Horror','Ужасы'],['scifi','სამეცნიერო ფანტასტიკა','Sci-fi','Фантастика'],['fantasy','ფენტეზი','Fantasy','Фэнтези'],['superhero','სუპერგმირები','Superheroes','Супергерои'],['mystery','დეტექტივი','Mystery','Детективы'],['crime','კრიმინალური','Crime','Криминал'],['romance','რომანტიკული','Romance','Мелодрамы'],['family','საოჯახო','Family','Семейные'],['kids','საბავშვო','Kids','Детские'],['history','ისტორიული','History','Исторические'],['war','საომარი','War','Военные'],['sport','სპორტული','Sports','Спорт'],['music','მუსიკალური','Music','Музыкальные'],['documentary','დოკუმენტური','Documentary','Документальные'],['kdrama','კორეული დრამა','K-drama','Дорамы'],['myvideos','ჩემი ვიდეოები','My videos','Мои видео']];
const LI={ka:1,en:2,ru:3};
const T={
ka:{genres:'ჟანრები',all:'ყველა',search:'მოძებნე ფილმი, ანიმე, სერიალი…',settings:'პარამეტრები',account:'ჩემი GeoLobby',close:'დახურვა',random:'შემთხვევითი ფილმი',sortBy:'დალაგება',sNew:'ჯერ ახალი',sRate:'საუკეთესო შეფასება',sLikes:'ყველაზე მოწონებული',sViews:'ყველაზე ნანახი',sAz:'ანბანით',language:'საიტის ენა',langNote:'ენა შენს ანგარიშზე შეინახება. ყველა ენას თავისი ფარდის ფერი აქვს.',heroSub:'შენი კინოდარბაზი: ფილმები, ანიმეები და მულტფილმები ერთ ადგილას.',firstUp:'ატვირთე პირველი ფილმი',newIn:'ახალი დარბაზში',watch:'ყურება',cont:'გააგრძელე ყურება',later:'მოგვიანებით ვუყურებ',top:'ტოპ ფილმები',topSub:'ყველაზე მოწონებული',films:'ფილმი',emptyT:'დარბაზი ჯერ ცარიელია',emptyAdmin:'ატვირთე პირველი ფილმი და აქ გამოჩნდება.',emptyView:'ფილმები მალე დაემატება.',noneT:'ვერაფერი ვიპოვე',noneS:'სცადე სხვა სიტყვა ან სხვა ჟანრი.',searchFor:'ძებნა',signIn:'შესვლა',noSign:'ამ ხედში ანგარიში ვერ ჩაიტვირთა',signNote:'გახსენი GeoLobby-ს ლინკი შენი ანგარიშით, რომ დაალაიქო, შეაფასო და დააკომენტარო.',guest:'მაყურებელი',admin:'ადმინისტრატორი',likesN:'მოწონება',cmN:'კომენტარი',rateN:'შეფასება',viewsN:'ნახვა',upload:'ფილმის ატვირთვა',adminNote:'ატვირთვა შეუძლიათ მხოლოდ ადმინისტრატორებს.',viewNote:'ფილმებს ტვირთავენ GeoLobby-ს ადმინისტრატორები.',badges:'ჩემი ბეჯები',noVideo:'ვიდეო ჯერ არ არის ატვირთული',ytLink:'თუ ვიდეო არ ჩანს, უყურე YouTube-ზე',like:'მომწონს',liked:'მოწონებულია',addLater:'მოგვიანებით',inLater:'სიაშია',del:'წაშლა',delQ:'წავშალო ეს ფილმი GeoLobby-დან? ამის დაბრუნება ვერ მოხერხდება.',rate:'შენი შეფასება',comments:'კომენტარები',cmPh:'რას ფიქრობ ამ ფილმზე?',cmBtn:'დაწერა',cmEmpty:'ჯერ არავის დაუწერია. იყავი პირველი!',cmSign:'კომენტარისთვის შედი ანგარიშით.',cmNeed:'ჯერ დაწერე კომენტარი.',saveFail:'ვერ შეინახა. სცადე თავიდან.',reply:'პასუხი',replyTo:'პასუხი:',episodes:'სერიები',season:'სეზონი',ep:'სერია',noEps:'სერიები ჯერ არ არის დამატებული.',addEp:'სერიის დამატება',epTitle:'სერიის სახელი',epSave:'სერიის დამატება',kFilm:'ფილმი',kSeries:'სერიალი ან ანიმე სერიებით',fTitle:'სახელი',fYear:'წელი',fGenre:'ჟანრი',fAge:'ასაკი',fDesc:'აღწერა',fPoster:'პოსტერი (სურათი)',fVideo:'ვიდეო ფაილი (32 მბ-მდე)',fYt:'ან YouTube-ის ლინკი (მაგალითად, ოფიციალური თრეილერი)',fSub:'სუბტიტრები (.srt ან .vtt)',fSubLang:'სუბტიტრების ენა',seriesNote:'სერიებს დაამატებ სერიალის გვერდიდან, მისი შექმნის შემდეგ.',uploadBtn:'ატვირთვა',needTitle:'ჩაწერე სახელი.',badYt:'YouTube-ის ლინკი ვერ ამოვიცანი. ჩასვი ვიდეოს სრული მისამართი.',tooBig:'ვიდეო 32 მბ-ზე დიდია. აირჩიე უფრო მოკლე ან შეკუმშული ფაილი.',uploading:'იტვირთება…',upPoster:'პოსტერი იტვირთება…',upVideo:'ვიდეო იტვირთება…',upSub:'სუბტიტრები იტვირთება…',upFail:'ატვირთვა ვერ მოხერხდა',noSave:'შენახვა ამ ხედში ვერ მოხერხდება.',seriesTag:'სერიალი',adminTools:'ადმინისტრატორის ხელსაწყოები',addSubs:'სუბტიტრების დამატება',subsNote:'სუბტიტრები მხოლოდ ატვირთულ ვიდეოზე მუშაობს.',addBtn:'დამატება',coll:'კოლექცია',addToColl:'კოლექციაში დამატება',newColl:'ახალი კოლექციის სახელი',inColl:'ამ კოლექციებშია:',delColl:'კოლექციის წაშლა',delCollQ:'წავშალო ეს კოლექცია? ფილმები დარჩება.',chooseColl:'აირჩიე ან შექმენი კოლექცია.',noRandom:'ჯერ ფილმები არ არის.',
login:'შესვლა Google-ით',logout:'გასვლა',noCfg:'საიტი ჯერ არ არის დაკავშირებული ბაზასთან. ჩაწერე Supabase-ის მონაცემები config.js ფაილში.',delCm:'წაშლა',delCmQ:'წავშალო ეს კომენტარი?',footer:'GeoLobby-ზე მხოლოდ საკუთარი ვიდეოები და ოფიციალური თრეილერები ქვეყნდება.',signNote:'შედი Google-ის ანგარიშით, რომ დაალაიქო, შეაფასო და დააკომენტარო.',noSign:'ფილმების ყურება შესვლის გარეშეც შეიძლება',fVideo:'ვიდეო ფაილი (50 მბ-მდე)',tooBig:'ვიდეო 50 მბ-ზე დიდია. აირჩიე უფრო მოკლე ან შეკუმშული ფაილი.',cmSign:'კომენტარისთვის შედი Google-ით.',localNote:'მოწონებები, შეფასებები და სიები ამ მოწყობილობაზე ინახება.',myStats:'ჩემი GeoLobby',cmSoon:'კომენტარები მალე დაემატება.',genTitle:'ფილმის დამატება',genIntro:'შეავსე ფორმა, დააკოპირე კოდი და ჩასვი movies.json ფაილში GitHub-ზე, „movies“ სიაში. ფაილები (პოსტერი, ვიდეო, სუბტიტრები) ატვირთე posters/, videos/ და subs/ საქაღალდეებში.',genCopy:'კოდის კოპირება',copied:'დაკოპირდა!',fPosterF:'პოსტერის ფაილი (მაგ. posters/film.jpg)',fVideoF:'ვიდეოს ფაილი (მაგ. videos/film.mp4)',fSubF:'სუბტიტრების ფაილი (მაგ. subs/film-ka.vtt)',sYear:'წლით',loadFail:'ფილმების სია ვერ ჩაიტვირთა. შეამოწმე movies.json ფაილი.',emptyView:'ფილმები მალე დაემატება.',genBtn:'კოდის შექმნა',b1:['პირველი გული','დაალაიქე 1 ფილმი'],b2:['კრიტიკოსი','დაწერე 10 კომენტარი'],b3:['შემფასებელი','შეაფასე 5 ფილმი'],b4:['ანიმეს ფანი','დაალაიქე 5 ანიმე'],b5:['კოლექციონერი','5 ფილმი სიაში'],b6:['კინომანი','უყურე 3 ვიდეოს']},
en:{genres:'Genres',all:'All',search:'Search movies, anime, series…',settings:'Settings',account:'My GeoLobby',close:'Close',random:'Random movie',sortBy:'Sort',sNew:'Newest first',sRate:'Top rated',sLikes:'Most liked',sViews:'Most viewed',sAz:'A to Z',language:'Site language',langNote:'Your language is saved to your account. Each language has its own curtain colour.',heroSub:'Your cinema hall: movies, anime and cartoons in one place.',firstUp:'Upload the first movie',newIn:'New in the hall',watch:'Watch',cont:'Continue watching',later:'Watch later',top:'Top movies',topSub:'Most liked',films:'titles',emptyT:'The hall is empty',emptyAdmin:'Upload the first movie and it shows up here.',emptyView:'Movies are coming soon.',noneT:'Nothing found',noneS:'Try another word or genre.',searchFor:'Search',signIn:'Sign in',noSign:'Your account couldn’t load in this view',signNote:'Open the GeoLobby link with your account to like, rate and comment.',guest:'Viewer',admin:'Admin',likesN:'likes',cmN:'comments',rateN:'ratings',viewsN:'views',upload:'Upload a movie',adminNote:'Only admins can upload.',viewNote:'GeoLobby admins upload the movies.',badges:'My badges',noVideo:'No video uploaded yet',ytLink:'If the video doesn’t show, watch it on YouTube',like:'Like',liked:'Liked',addLater:'Watch later',inLater:'In your list',del:'Delete',delQ:'Delete this movie from GeoLobby? This can’t be undone.',rate:'Your rating',comments:'Comments',cmPh:'What do you think of this movie?',cmBtn:'Post',cmEmpty:'No comments yet. Be the first!',cmSign:'Sign in to comment.',cmNeed:'Write a comment first.',saveFail:'Couldn’t save. Try again.',reply:'Reply',replyTo:'Replying to',episodes:'Episodes',season:'Season',ep:'Episode',noEps:'No episodes added yet.',addEp:'Add an episode',epTitle:'Episode title',epSave:'Add episode',kFilm:'Movie',kSeries:'Series or anime with episodes',fTitle:'Title',fYear:'Year',fGenre:'Genre',fAge:'Age',fDesc:'Description',fPoster:'Poster (image)',fVideo:'Video file (up to 32 MB)',fYt:'Or a YouTube link (an official trailer, for example)',fSub:'Subtitles (.srt or .vtt)',fSubLang:'Subtitle language',seriesNote:'Add episodes from the series page after you create it.',uploadBtn:'Upload',needTitle:'Enter a title.',badYt:'That YouTube link wasn’t recognized. Paste the full video address.',tooBig:'The video is over 32 MB. Choose a shorter or compressed file.',uploading:'Uploading…',upPoster:'Uploading poster…',upVideo:'Uploading video…',upSub:'Uploading subtitles…',upFail:'Upload failed',noSave:'Saving isn’t available in this view.',seriesTag:'Series',adminTools:'Admin tools',addSubs:'Add subtitles',subsNote:'Subtitles work only on uploaded videos.',addBtn:'Add',coll:'Collection',addToColl:'Add to a collection',newColl:'New collection name',inColl:'In collections:',delColl:'Delete collection',delCollQ:'Delete this collection? The movies stay.',chooseColl:'Choose or create a collection.',noRandom:'No movies yet.',
login:'Sign in with Google',logout:'Sign out',noCfg:'The site isn’t connected to its database yet. Add the Supabase details to config.js.',delCm:'Delete',delCmQ:'Delete this comment?',footer:'GeoLobby only shows its own videos and official trailers.',signNote:'Sign in with Google to like, rate and comment.',noSign:'You can watch without signing in',fVideo:'Video file (up to 50 MB)',tooBig:'The video is over 50 MB. Choose a shorter or compressed file.',cmSign:'Sign in with Google to comment.',localNote:'Your likes, ratings and lists are saved on this device.',myStats:'My GeoLobby',cmSoon:'Comments are coming soon.',genTitle:'Add a movie',genIntro:'Fill in the form, copy the code and paste it into the “movies” list in movies.json on GitHub. Upload the files (poster, video, subtitles) to the posters/, videos/ and subs/ folders.',genCopy:'Copy code',copied:'Copied!',fPosterF:'Poster file (e.g. posters/film.jpg)',fVideoF:'Video file (e.g. videos/film.mp4)',fSubF:'Subtitle file (e.g. subs/film-en.vtt)',sYear:'By year',loadFail:'The movie list couldn’t load. Check movies.json.',emptyView:'Movies are coming soon.',genBtn:'Make code',b1:['First heart','Like 1 movie'],b2:['Critic','Write 10 comments'],b3:['Rater','Rate 5 movies'],b4:['Anime fan','Like 5 anime'],b5:['Collector','5 movies in your list'],b6:['Movie buff','Watch 3 videos']},
ru:{genres:'Жанры',all:'Все',search:'Ищи фильмы, аниме, сериалы…',settings:'Настройки',account:'Мой GeoLobby',close:'Закрыть',random:'Случайный фильм',sortBy:'Сортировка',sNew:'Сначала новые',sRate:'Лучшие оценки',sLikes:'Больше всего лайков',sViews:'Самые просматриваемые',sAz:'По алфавиту',language:'Язык сайта',langNote:'Язык сохранится в твоём аккаунте. У каждого языка свой цвет занавеса.',heroSub:'Твой кинозал: фильмы, аниме и мультфильмы в одном месте.',firstUp:'Загрузи первый фильм',newIn:'Новое в зале',watch:'Смотреть',cont:'Продолжить просмотр',later:'Посмотреть позже',top:'Топ фильмов',topSub:'Больше всего лайков',films:'шт.',emptyT:'Зал пока пуст',emptyAdmin:'Загрузи первый фильм, и он появится здесь.',emptyView:'Фильмы скоро появятся.',noneT:'Ничего не найдено',noneS:'Попробуй другое слово или жанр.',searchFor:'Поиск',signIn:'Вход',noSign:'Аккаунт не загрузился в этом окне',signNote:'Открой ссылку GeoLobby со своим аккаунтом, чтобы ставить лайки, оценки и писать комментарии.',guest:'Зритель',admin:'Администратор',likesN:'лайков',cmN:'комментариев',rateN:'оценок',viewsN:'просмотров',upload:'Загрузить фильм',adminNote:'Загружать могут только администраторы.',viewNote:'Фильмы загружают администраторы GeoLobby.',badges:'Мои значки',noVideo:'Видео ещё не загружено',ytLink:'Если видео не видно, смотри на YouTube',like:'Нравится',liked:'Понравилось',addLater:'Позже',inLater:'В списке',del:'Удалить',delQ:'Удалить этот фильм из GeoLobby? Отменить будет нельзя.',rate:'Твоя оценка',comments:'Комментарии',cmPh:'Что думаешь об этом фильме?',cmBtn:'Отправить',cmEmpty:'Комментариев пока нет. Будь первым!',cmSign:'Войди, чтобы комментировать.',cmNeed:'Сначала напиши комментарий.',saveFail:'Не удалось сохранить. Попробуй ещё раз.',reply:'Ответить',replyTo:'Ответ:',episodes:'Серии',season:'Сезон',ep:'Серия',noEps:'Серии ещё не добавлены.',addEp:'Добавить серию',epTitle:'Название серии',epSave:'Добавить серию',kFilm:'Фильм',kSeries:'Сериал или аниме с сериями',fTitle:'Название',fYear:'Год',fGenre:'Жанр',fAge:'Возраст',fDesc:'Описание',fPoster:'Постер (картинка)',fVideo:'Видеофайл (до 32 МБ)',fYt:'Или ссылка на YouTube (например, официальный трейлер)',fSub:'Субтитры (.srt или .vtt)',fSubLang:'Язык субтитров',seriesNote:'Серии добавишь со страницы сериала после его создания.',uploadBtn:'Загрузить',needTitle:'Введи название.',badYt:'Ссылка YouTube не распознана. Вставь полный адрес видео.',tooBig:'Видео больше 32 МБ. Выбери файл короче или сожми его.',uploading:'Загрузка…',upPoster:'Загружается постер…',upVideo:'Загружается видео…',upSub:'Загружаются субтитры…',upFail:'Не удалось загрузить',noSave:'Сохранение в этом окне недоступно.',seriesTag:'Сериал',adminTools:'Инструменты администратора',addSubs:'Добавить субтитры',subsNote:'Субтитры работают только с загруженным видео.',addBtn:'Добавить',coll:'Подборка',addToColl:'Добавить в подборку',newColl:'Название новой подборки',inColl:'В подборках:',delColl:'Удалить подборку',delCollQ:'Удалить эту подборку? Фильмы останутся.',chooseColl:'Выбери или создай подборку.',noRandom:'Фильмов пока нет.',
login:'Войти через Google',logout:'Выйти',noCfg:'Сайт ещё не подключён к базе данных. Впиши данные Supabase в config.js.',delCm:'Удалить',delCmQ:'Удалить этот комментарий?',footer:'На GeoLobby публикуются только собственные видео и официальные трейлеры.',signNote:'Войди через Google, чтобы ставить лайки, оценки и комментировать.',noSign:'Смотреть можно и без входа',fVideo:'Видеофайл (до 50 МБ)',tooBig:'Видео больше 50 МБ. Выбери файл короче или сожми его.',cmSign:'Войди через Google, чтобы комментировать.',localNote:'Лайки, оценки и списки сохраняются на этом устройстве.',myStats:'Мой GeoLobby',cmSoon:'Комментарии скоро появятся.',genTitle:'Добавить фильм',genIntro:'Заполни форму, скопируй код и вставь его в список «movies» в файле movies.json на GitHub. Файлы (постер, видео, субтитры) загрузи в папки posters/, videos/ и subs/.',genCopy:'Скопировать код',copied:'Скопировано!',fPosterF:'Файл постера (напр. posters/film.jpg)',fVideoF:'Видеофайл (напр. videos/film.mp4)',fSubF:'Файл субтитров (напр. subs/film-ru.vtt)',sYear:'По году',loadFail:'Не удалось загрузить список фильмов. Проверь movies.json.',emptyView:'Фильмы скоро появятся.',genBtn:'Создать код',b1:['Первое сердце','Лайкни 1 фильм'],b2:['Критик','Напиши 10 комментариев'],b3:['Оценщик','Оцени 5 фильмов'],b4:['Фанат аниме','Лайкни 5 аниме'],b5:['Коллекционер','5 фильмов в списке'],b6:['Киноман','Посмотри 3 видео']}};
const SUBL={ka:'ქართული',en:'English',ru:'Русский'};
const HUES=[['#0f5257','#04191b'],['#6b3fa0','#1a0b2b'],['#b5541b','#2a1004'],['#1d4e89','#06152a'],['#4d7c0f','#122104'],['#8a2d4f','#22070f']];
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang='ka';try{const l=localStorage.getItem('gl-lang');if(T[l])lang=l}catch{}
const t=k=>T[lang][k]??T.ka[k]??k;
const gName=k=>{const g=GENRES.find(x=>x[0]===k);return g?g[LI[lang]]:(k||'')};
const CFG=window.GEOLOBBY_CONFIG||{};
let movies=[],colls=[],loadErr=false;
let my={likes:[],rates:{},views:[],later:[],prog:{}};
try{const d=JSON.parse(localStorage.getItem('gl-data')||'{}');my={likes:d.likes||[],rates:d.rates||{},views:d.views||[],later:d.later||[],prog:d.prog||{}}}catch{}
const saveMy=()=>{try{localStorage.setItem('gl-data',JSON.stringify(my))}catch{}};
let genre='all',q='',sort='new',openId=null,curEp=null,lastSave=0,kind='film';
const subUrls={};

const safePath=p=>{p=String(p||'').trim();return /^https:\/\//.test(p)||/^[\w./-]+$/.test(p)&&!p.includes('..')?p:''};
const ytId=u=>{const m=String(u||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);return m?m[1]:null};
const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return HUES[h%HUES.length]};
const myLikes=()=>my.likes;
const myRates=()=>my.rates;
const metaLine=m=>[gName(m.genre),m.year,my.rates[m.id]?`★ ${my.rates[m.id]}`:''].filter(Boolean).map(esc).join(' · ');
const posterHTML=(m,extra='')=>{const [a,b]=hue(m.title);const pp=safePath(m.poster);const bd=[m.age?`<span class="age">${esc(m.age)}</span>`:'',m.kind==='series'?`<span>${esc(t('seriesTag'))}</span>`:''].join('');return `<div class="poster" style="background:linear-gradient(170deg,${a},${b})">${pp?`<img alt="" loading="lazy" src="${esc(pp)}">`:`<div class="pt">${esc(m.title)}</div>`}${bd?`<div class="pbadges">${bd}</div>`:''}${extra}</div>`};
const card=(m,extra='')=>`<button class="card" data-open="${esc(m.id)}">${posterHTML(m,extra)}<b>${esc(m.title)}</b><span>${metaLine(m)}</span></button>`;

function openCurtains(){document.querySelectorAll('.drape').forEach(d=>{d.classList.remove('go');void d.offsetWidth;d.classList.add('go')})}
function applyLang(){
  document.documentElement.lang=lang;document.documentElement.dataset.lang=lang;
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
  document.querySelectorAll('[data-tp]').forEach(el=>el.placeholder=t(el.dataset.tp));
  document.querySelectorAll('[data-ta]').forEach(el=>{el.setAttribute('aria-label',t(el.dataset.ta));el.title=t(el.dataset.ta)});
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
  $('#sort').innerHTML=[['new','sNew'],['year','sYear'],['az','sAz']].map(([v,k])=>`<option value="${v}">${esc(t(k))}</option>`).join('');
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
  const by={new:(a,b)=>b.ts-a.ts,year:(a,b)=>(+b.year||0)-(+a.year||0),az:(a,b)=>a.title.localeCompare(b.title)}[sort];
  return l.sort((a,b)=>by(a,b)||b.ts-a.ts);
}
function renderShelves(){
  if(q.trim()||genre!=='all'||!movies.length){$('#shelves').innerHTML='';return}
  let h='';
  const cont=Object.entries(my.prog).filter(([,p])=>p.d&&p.t>20&&p.t<p.d-30).sort((a,b)=>b[1].at-a[1].at).map(([k,p])=>{const m=movies.find(x=>x.id===k.split('|')[0]);return m?{m,p}:null}).filter(Boolean).slice(0,12);
  if(cont.length)h+=`<section class="shelf"><h2>${esc(t('cont'))}</h2><div class="row-scroll">${cont.map(({m,p})=>card(m,`<div class="bar"><i style="width:${Math.round(p.t/p.d*100)}%"></i></div>`)).join('')}</div></section>`;
  const later=my.later.map(id=>movies.find(m=>m.id===id)).filter(Boolean);
  if(later.length)h+=`<section class="shelf"><h2>${esc(t('later'))}</h2><div class="row-scroll">${later.map(m=>card(m)).join('')}</div></section>`;
  for(const c of colls){const ms=(c.ids||[]).map(id=>movies.find(m=>m.id===id)).filter(Boolean);if(ms.length)h+=`<section class="shelf"><h2>${esc(c.name)}</h2><div class="row-scroll">${ms.map(m=>card(m)).join('')}</div></section>`}
  $('#shelves').innerHTML=h;
}
function renderGrid(){
  const list=filtered();
  $('#listTitle').textContent=q.trim()?`${t('searchFor')}: „${q.trim()}“`:(genre==='all'?t('all'):gName(genre));
  $('#listCount').textContent=movies.length?`${list.length} ${t('films')}`:'';
  if(loadErr){$('#grid').innerHTML=`<div class="empty" style="grid-column:1/-1"><strong>GeoLobby</strong>${esc(t('loadFail'))}</div>`;return}
  if(!movies.length){$('#grid').innerHTML=`<div class="empty" style="grid-column:1/-1"><strong>${esc(t('emptyT'))}</strong>${esc(t('emptyView'))}</div>`;return}
  if(!list.length){$('#grid').innerHTML=`<div class="empty" style="grid-column:1/-1"><strong>${esc(t('noneT'))}</strong>${esc(t('noneS'))}</div>`;return}
  $('#grid').innerHTML=list.map(m=>card(m)).join('');
}
function renderHero(){
  const f=movies[0];
  if(!f){$('#screen').innerHTML=`<h1>GeoLobby</h1>`;return}
  const d=f.descr||'';
  $('#screen').innerHTML=`<div class="feat">${posterHTML(f)}<div><span class="tag">${esc(t('newIn'))}</span><h2 class="ftitle">${esc(f.title)}</h2><p style="margin:0 0 18px">${esc(d.slice(0,160))}${d.length>160?'…':''}</p><div class="row"><button class="btn" data-open="${esc(f.id)}">${esc(t('watch'))}</button><span class="meta">${metaLine(f)}</span></div></div></div>`;
}
function badgeList(){
  const anime=my.likes.filter(id=>movies.find(m=>m.id===id)?.genre==='anime').length;
  const watched=Object.values(my.prog).filter(p=>p.t>60||(p.d&&p.t>p.d*.5)).length;
  return [['b1','❤',my.likes.length,1],['b3','★',Object.keys(my.rates).length,5],['b4','✦',anime,5],['b5','☰',my.later.length,5],['b6','▶',watched,3]];
}
function renderAcct(){
  $('#acctBox').innerHTML=`<h3>${esc(t('myStats'))}</h3><div class="stats"><div><b>${my.likes.length}</b>${esc(t('likesN'))}</div><div><b>${Object.keys(my.rates).length}</b>${esc(t('rateN'))}</div><div><b>${my.views.length}</b>${esc(t('viewsN'))}</div></div><p class="note">${esc(t('localNote'))}</p>`;
  $('#badgeBox').innerHTML=`<h3>${esc(t('badges'))}</h3><div class="badges">${badgeList().map(([k,ic,v,goal])=>{const on=v>=goal,[nm,how]=t(k);return `<div class="bd${on?' on':''}"><i aria-hidden="true">${ic}</i><div><b>${esc(nm)}</b><small>${esc(how)} · ${Math.min(v,goal)}/${goal}</small></div></div>`}).join('')}</div>`;
}
function render(){renderGenres();renderShelves();renderGrid();renderHero();renderAcct();if(openId&&$('#movieDlg').open)renderMovie(false)}

function playerHTML(src){
  if(!src)return esc(t('noVideo'));
  const vp=safePath(src.video);
  if(vp)return `<video id="vid" controls playsinline src="${esc(vp)}"></video>`;
  const y=ytId(src.yt);
  return y?`<iframe src="https://www.youtube-nocookie.com/embed/${y}" title="video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`:esc(t('noVideo'));
}
const srtToVtt=s=>s.trim().startsWith('WEBVTT')?s:'WEBVTT\n\n'+s.replace(/\r/g,'').replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g,'$1.$2');
async function addTracks(src){
  const v=$('#vid');if(!v||!Array.isArray(src?.subs))return;
  for(const s of src.subs){
    const p=safePath(s.file);if(!p)continue;
    try{
      if(!subUrls[p]){const r=await fetch(p);if(!r.ok)continue;subUrls[p]=URL.createObjectURL(new Blob([srtToVtt(await r.text())],{type:'text/vtt'}))}
      if($('#vid')!==v)return;
      const tr=document.createElement('track');tr.kind='subtitles';tr.srclang=s.lang||'ka';tr.label=SUBL[s.lang]||s.lang||'';tr.src=subUrls[p];if(s.lang===lang)tr.default=true;v.appendChild(tr);
    }catch{}
  }
}
let giscusFor=null;
function renderComments(m){
  const box=$('#cmBox');if(!box)return;
  const g=CFG.giscus||{};
  if(!(g.repo&&g.repoId&&g.categoryId)){box.innerHTML=`<p class="note" style="margin:0">${esc(t('cmSoon'))}</p>`;giscusFor=null;return}
  if(giscusFor===m.id+lang)return;giscusFor=m.id+lang;
  box.innerHTML='';
  const s=document.createElement('script');s.src='https://giscus.app/client.js';s.async=true;s.crossOrigin='anonymous';
  const attrs={repo:g.repo,'repo-id':g.repoId,category:g.category||'General','category-id':g.categoryId,mapping:'specific',term:'film-'+m.id,strict:'1','reactions-enabled':'1','emit-metadata':'0','input-position':'top',theme:'transparent_dark',lang:lang==='ru'?'ru':'en',loading:'lazy'};
  for(const [k,v] of Object.entries(attrs))s.setAttribute('data-'+k,v);
  box.appendChild(s);
}
function renderMovie(full=true){
  const m=movies.find(x=>x.id===openId);if(!m){$('#movieDlg').close();return}
  const eps=(m.episodes||[]).slice().sort((a,b)=>(a.season||1)-(b.season||1)||(a.episode||1)-(b.episode||1));
  if(m.kind==='series'&&!eps.find(e=>e.id===curEp))curEp=eps[0]?.id||null;
  const src=m.kind==='series'?eps.find(e=>e.id===curEp):m;
  const key=m.id+(m.kind==='series'&&curEp?'|'+curEp:'');
  const liked=my.likes.includes(m.id),inLater=my.later.includes(m.id),mine=my.rates[m.id]||0;
  const y=src&&!safePath(src.video)&&ytId(src.yt);
  const top=`<div class="dlg-h"><div><span class="tag">${m.age?esc(m.age)+' · ':''}${metaLine(m)}</span><h3>${esc(m.title)}</h3></div><button class="x" data-close aria-label="${esc(t('close'))}">✕</button></div>`;
  const ylink=y?`<a class="meta" href="https://www.youtube.com/watch?v=${y}" target="_blank" rel="noopener">${esc(t('ytLink'))}</a>`:'';
  const rest=`${m.kind==='series'?`<div><p class="meta" style="margin:0 0 8px">${esc(t('episodes'))}</p>${eps.length?`<div class="eps">${eps.map(e=>`<button class="ep" data-ep="${esc(e.id)}" aria-pressed="${e.id===curEp}">${esc(t('season'))} ${esc(e.season||1)} · ${esc(t('ep'))} ${esc(e.episode||1)}${e.title?'<br>'+esc(e.title):''}</button>`).join('')}</div>`:`<p class="note" style="margin:0">${esc(t('noEps'))}</p>`}</div>`:''}
  ${m.descr?`<p style="margin:0">${esc(m.descr)}</p>`:''}
  <div class="row">
   <button class="tog" id="likeBtn" aria-pressed="${liked}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.4-9.3-9A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 9.3 6c-2.3 4.6-9.3 9-9.3 9z"/></svg>${esc(liked?t('liked'):t('like'))}</button>
   <button class="tog" id="laterBtn" aria-pressed="${inLater}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4z"/></svg>${esc(inLater?t('inLater'):t('addLater'))}</button>
  </div>
  <div class="row"><span class="meta">${esc(t('rate'))}</span><span class="stars">${[1,2,3,4,5].map(n=>`<button data-star="${n}" class="${n<=mine?'on':''}" aria-label="${n}">★</button>`).join('')}</span></div>`;
  const body=$('#movieBody');
  if(full||!$('#player')){body.innerHTML=`<div id="mTop"></div><div class="player" id="player"></div><div id="ytl"></div><div id="mRest" style="display:flex;flex-direction:column;gap:16px"></div><div class="cm sub"><p class="meta" style="margin:0">${esc(t('comments'))}</p><div id="cmBox"></div></div>`;giscusFor=null}
  $('#mTop').innerHTML=top;
  if($('#player').dataset.key!==key){$('#player').dataset.key=key;$('#player').innerHTML=playerHTML(src);$('#ytl').innerHTML=ylink;wireVideo(key);addTracks(src)}
  $('#mRest').innerHTML=rest;
  renderComments(m);
}
function wireVideo(key){
  const v=$('#vid');if(!v)return;
  v.addEventListener('loadedmetadata',()=>{const p=my.prog[key];if(p&&p.t>5&&p.t<v.duration-10)v.currentTime=p.t});
  const save=force=>{if(!v.duration||!isFinite(v.duration))return;const now=Date.now();if(!force&&now-lastSave<15000)return;lastSave=now;my.prog[key]={t:Math.floor(v.currentTime),d:Math.floor(v.duration),at:now};saveMy()};
  v.addEventListener('timeupdate',()=>save(false));v.addEventListener('pause',()=>save(true));v.addEventListener('ended',()=>save(true));
}
function openMovie(id){
  openId=id;curEp=null;renderMovie(true);if(!$('#movieDlg').open)$('#movieDlg').showModal();
  if(!my.views.includes(id)){my.views.push(id);saveMy();renderAcct()}
}
const toggleIn=(l,id)=>l.includes(id)?l.filter(i=>i!==id):[...l,id];
function toggleLike(){my.likes=toggleIn(my.likes,openId);saveMy();render()}
function toggleLater(){my.later=my.later.includes(openId)?my.later.filter(i=>i!==openId):[openId,...my.later];saveMy();render()}
function rate(n){if(my.rates[openId]===n)delete my.rates[openId];else my.rates[openId]=n;saveMy();render()}

// ---- ადმინის ფორმა: ქმნის კოდს movies.json-ისთვის (გაიხსნება მისამართით ...#admin) ----
function setKind(k){kind=k;document.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===k))}
function openGen(){
  $('#fGenre').innerHTML=GENRES.map(([k])=>`<option value="${k}">${esc(gName(k))}</option>`).join('');
  $('#fSubLang').value=lang;setKind('film');$('#genOut').hidden=true;$('#fErr').textContent='';$('#upDlg').showModal();
}
function makeCode(e){
  e.preventDefault();const err=$('#fErr');err.textContent='';
  const title=$('#fTitle').value.trim(),yt=$('#fYt').value.trim();
  if(!title){err.textContent=t('needTitle');return}
  if(yt&&!ytId(yt)){err.textContent=t('badYt');return}
  const id=title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'').slice(0,40)+'-'+Math.random().toString(36).slice(2,6);
  const o={id,title,kind,genre:$('#fGenre').value,age:$('#fAge').value,year:$('#fYear').value||'',descr:$('#fDesc').value.trim(),poster:$('#fPoster').value.trim(),video:$('#fVideo').value.trim(),yt:ytId(yt)?yt:'',subs:$('#fSub').value.trim()?[{file:$('#fSub').value.trim(),lang:$('#fSubLang').value}]:[],added:new Date().toISOString().slice(0,10)};
  if(kind==='series')o.episodes=[{id:'s1e1',season:1,episode:1,title:'',video:'',yt:''}];
  $('#genCode').value=JSON.stringify(o,null,2)+',';$('#genOut').hidden=false;$('#genCode').select();
}
async function copyCode(){const ta=$('#genCode');try{await navigator.clipboard.writeText(ta.value)}catch{ta.select();document.execCommand('copy')}$('#copyBtn').textContent=t('copied');setTimeout(()=>$('#copyBtn').textContent=t('genCopy'),1500)}
function toggleGenres(force){const p=$('#gpanel'),open=force??p.hidden;p.hidden=!open;$('#gBtn').setAttribute('aria-expanded',open)}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-g],[data-open],[data-close],[data-lang],[data-kind],[data-star],[data-ep],#likeBtn,#laterBtn,#acctTop,#gBtn,#setBtn,#copyBtn');
  if(!el){if(!$('#gpanel').hidden&&!e.target.closest('#gpanel'))toggleGenres(false);return}
  if(el.dataset.g){genre=el.dataset.g;toggleGenres(false);render();$('#listTitle').scrollIntoView({behavior:'smooth',block:'center'})}
  else if(el.dataset.open)openMovie(el.dataset.open);
  else if(el.hasAttribute('data-close'))el.closest('dialog').close();
  else if(el.dataset.lang){if(lang!==el.dataset.lang){lang=el.dataset.lang;try{localStorage.setItem('gl-lang',lang)}catch{}applyLang();render();openCurtains()}}
  else if(el.dataset.kind)setKind(el.dataset.kind);
  else if(el.dataset.star)rate(+el.dataset.star);
  else if(el.dataset.ep){curEp=el.dataset.ep;renderMovie(true)}
  else if(el.id==='likeBtn')toggleLike();
  else if(el.id==='laterBtn')toggleLater();
  else if(el.id==='gBtn')toggleGenres();
  else if(el.id==='copyBtn')copyCode();
  else if(el.id==='setBtn'){applyLang();$('#setDlg').showModal()}
  else if(el.id==='acctTop')$('#acct').scrollIntoView({behavior:'smooth',block:'start'});
});
document.addEventListener('change',e=>{if(e.target.id==='sort'){sort=e.target.value;renderGrid()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#gpanel').hidden)toggleGenres(false)});
document.addEventListener('submit',e=>{if(e.target.id==='upForm')makeCode(e)});
$('#q').addEventListener('input',e=>{q=e.target.value;renderShelves();renderGrid()});
$('#movieDlg').addEventListener('close',()=>{openId=null;giscusFor=null;$('#movieBody').innerHTML=''});

applyLang();openCurtains();render();
fetch('movies.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{
  movies=(Array.isArray(d.movies)?d.movies:[]).filter(m=>m&&m.id&&m.title).map((m,i)=>({...m,id:String(m.id),title:String(m.title),ts:Date.parse(m.added||'')||i}));
  colls=Array.isArray(d.collections)?d.collections:[];
  render();
}).catch(()=>{loadErr=true;render()});
if(location.hash==='#admin')openGen();
addEventListener('hashchange',()=>{if(location.hash==='#admin')openGen()});
}
