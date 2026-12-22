try{localStorage.removeItem("sentfor_boardtest")}catch(e){}
/* окна живут прямо в body: внутри .wrap (z-index:1) их перекрывали подсказки и панели, прикреплённые к body */
["pmodal","ep-gate"].forEach(function(id){var e=document.getElementById(id); if(e) document.body.appendChild(e)});
(function(){
var EPS={1:"Конец света",2:"Тревожные симптомы",3:"Утрата",4:"Зацепка",5:"Оживший глюк",6:"Предупреждение",7:"Убежище",8:"Мёртвый гость",9:"Зазеркалье",10:"Точка невозврата",11:"Незаконное проникновение",12:"Знакомые имена",13:"Сборы",14:"Вылазка",15:"Старые адреса",16:"Гостья из будущего",17:"Голоса в голове",18:"Тень",19:"Не одна",20:"Затишье",21:"Ещё одна жертва",22:"На круги своя",23:"Здравствуй и прощай"};
window.EPS_=EPS;
var EPA={1:"Город разделён на новый и старый, заражённый ядовитым цветком. Школьная журналистка исследует запретную зону и находит то, что так долго скрывалось в тени Сентфора.",2:"Зло в школьных стенах.",3:"Даже уходя насовсем, люди оставляют следы.",4:"Когда улики становятся капканами.",5:"Свалки таят в себе многое, скрытое от глаз.",6:"О чём знают мёртвые.",7:"Смертельный финал подростковой забавы.",8:"На вечеринке всё идёт не так.",9:"В старых вещах — старые кошмары.",10:"С каждой новой потерей уходит и страх.",11:"Что поджидает в доме за высоким забором?",12:"Войти удалось, но позволят ли выйти?",13:"Тайны прошлого подтверждают, что расследование начато не зря.",14:"Добро пожаловать в старый город. Смотри по сторонам.",15:"Ад за каждой дверью.",16:"Где всё только начиналось…",17:"Долгая-долгая ночь.",18:"От себя не сбежать… но ты ли это?",19:""};
/* Хронология. ep — серия, в которой мы об этом узнаём; o — место в настоящем порядке событий;
   when/txt — версии по сериям [[с какой серии, текст]], показывается последняя доступная */
var TL=[
 {ep:3,o:10,hot:1,img:"img/tower.webp",alt:"Башня на записи 2017 года",when:[[3,"Сентябрь 2017"]],txt:[[3,"Ш.М.Б. снимает огромную башню, людей с автоматами, слышен женский крик. Камера остаётся лежать в лесу."]]},
 {ep:2,o:20,when:[[2,"Накануне"]],txt:[[2,"Миранда ходит в Старый Сентфор с каким-то парнем, называет это «свиданием» и ведёт себя подозрительно."],[3,"Миранда ходит в Старый Сентфор с каким-то парнем, называет это «свиданием» и ведёт себя подозрительно. Похоже, камеру она принесла оттуда."]]},
 {ep:1,o:25,hot:1,img:"img/tower_prologue.webp",alt:"Башня в Мёртвой зоне",when:[[1,"Пролог"]],txt:[[1,"Лаборатория у Мёртвой зоны. Учёный: «аномалия магнитного поля вышла за все видимые рамки». Говард: «Выпускайте их». Один человек прорастает цветами, другой добегает до башни. «Он сделал это. Он вошёл!»"]]},
 {ep:1,o:30,hot:1,when:[[1,"В школе"]],txt:[[1,"В школе гаснет свет. Надин выманивает плачущую Миранду из кабинки: «Заработал генератор. Выходи»."]],egg:"vernulsya"},
 {ep:3,o:40,img:"img/miranda.webp",alt:"Миранда на последнем видео",when:[[3,"Ночь"]],txt:[[3,"Последнее видео: рот не открывается, она раскачивается «маятником», шепчет «Пом-м… Пом-мо…». За спиной тёмное пятно."]]},
 {ep:2,o:50,img:"img/miranda_door.webp",alt:"Миранда выглядывает из двери",when:[[2,"День смерти"]],txt:[[2,"Надин заходит к Миранде. Едкий сладкий запах изнутри дома, Миранда не даёт дождаться маму."]]},
 {ep:3,o:60,hot:1,when:[[3,"18:06"]],txt:[[3,"Миранда звонит брату Итану и сразу сбрасывает. Больше не отвечает."]]},
 {ep:3,o:70,hot:1,when:[[3,"18:00 – 19:30"]],txt:[[3,"Смерть по словам шерифа. Миранду находят на дереве у дома. Мама не заметила её в темноте и дожде."]]},
 {ep:3,o:80,img:"img/creature.webp",alt:"Существо в туалете",when:[[3,"На следующий день"]],txt:[[3,"Объявление в спортзале. Существо в туалете: «Кто-то скоро всех убьёт». Допрос у Мартинесов, Надин находит кассеты и камеру."]]},
 {ep:4,o:90,img:"img/car.webp",alt:"Матовая серая машина",when:[[4,"Тот же день"]],txt:[[4,"Запись 2017 года стирается, но Надин успевает сфотографировать башню. У дома Мартинесов матовая серая машина, Надин фотографирует и её."]]},
 {ep:4,o:100,hot:1,img:"img/unknown.webp",alt:"Фото от Неизвестного",when:[[4,"Вечер, 7:25"]],txt:[[4,"Надин просыпается в тёмной школе. Медведь шепчет «Я люблю тебя», фото от Неизвестного: «Он тебя нашёл». Чёрный морозник в шкафчике, двое с корнями, сторож."]]},
 {ep:4,o:110,img:"img/father.webp",fam:"father",alt:"Отец Надин",when:[[4,"Вечер, дома"]],txt:[[4,"У подножия башни видны фиолетовые цветы. Папа-архитектор: «У нас такого нет. Ни один строитель в своём уме не стал бы возводить подобное»."]]},
 {ep:4,o:120,hot:1,when:[[4,"Дальше"]],txt:[[4,"Из редакции пропали кассеты с Мирандой и распечатка башни. Серая машина тормозит у дома Надин, водитель смотрит на её окно."]]},
 {ep:5,o:130,hot:1,img:"img/oldtown.webp",alt:"Старый Сентфор",when:[[5,"Вылазка"]],txt:[[5,"Надин, Даррен, Декс, Поппи, Элис и Руди идут в Старый Сентфор в масках. «Если замешкаются, останутся там навсегда». Голос зовёт «Не уходи», Надин оборачивается и получает ожог. Потом погоня от какой-то машины."]]},
 {ep:5,o:140,when:[[5,"Спустя неделю"]],txt:[[5,"У школы ученики обсуждают двух парней, которые пропали в Старом Сентфоре. «Оттуда в своём уме никто не возвращается». Про Миранду говорят, что она тоже там была."]]},
 {ep:5,o:150,hot:1,img:"img/miranda_shadow.webp",alt:"Миранда и тень на снимке",when:[[5,"Фотолаборатория"]],txt:[[5,"На плёнке Элис проявляются два снимка: шериф спорит с главой «Уорлока» у свалки, а за Мирандой в её последний день в школе стоит тень и тянет к ней руки."]]},
 {ep:5,o:160,img:"img/librarian.webp",alt:"Библиотекарша",when:[[5,"Библиотека"]],txt:[[5,"Даррен объясняет тень на фото ультрафиолетом. Библиотекарша вспоминает книгу «Тени Сентфора», которую Надин читала в детстве. Надин помнит сюжет иначе, но не спорит."]]}
];
function Z(s){try{return decodeURIComponent(escape(atob(s.split("").reverse().join(""))))}catch(e){return s}}
var EGGS={
 vernulsya:{ep:1,text:Z("PGdgRvL0DGdvQDY01CtsQDSvQ7L0"),title:Z("==wuC/K0hC9mQPK0dCNoQXJ0SCNIdCtnQvqw"),msg:Z("=8zjRHY07C9gR3L0AGdtQLL0g4L0CGtmQDiL5CtvQrL09CNuQHL0wCtuQDSgRDCvQ7L00C9jRDY0gUL06CtgRjL07C9vQDCsQ3L0g4L09CNsQ/L0wCNgRDL0GGNsQ3J0"),hint:Z("OGNjR3L01CtoQDSgRDCvQ7L00C9jRDY0g4L09CNsQ/L0wCNgRDL0GGNsQ3L0g4L0CGdL+CtgRfK0")},
 h0259:{ep:1,text:Z(""),title:Z("=kTN6IDM"),msg:Z("==gLFGNsQrL02CtvQvL0xCtvQDShRXL0BGtsQDCsQ3L0gIY04CtvQLY0BGNIPGNvQXL0AGtsQDivQLY0tCNIukTN6IDMgIL0g4L09CtsQ7L0AGNIMGdgRXL00C9tQDyiRLK0"),hint:Z("=8Y08CdtQDY0yCNI1CtvQ3L09CdtQHL0+CdgR7L0g4L09CNtQ7L0gIL0gAL00CtjRHY0ggL09C9jRvL0zCNsQfJ0")},
 clock:{ep:1,text:Z(""),title:Z("=ADM6MDM"),msg:Z("==gL5UjOyADIwCNtQPL01CdgRLL0g4L09CtsQDL0AGNIRGdgRLL0gwY0BGdtQTL03CNI+CdnQDiL1CNiRzY07CNsQTL0g4L07CNiR7L0/CNIDGNtQ3L0DGtuQXL0BGNIwCdvQDyjRzL01CNgRLJ0"),hint:Z("LGdgRDL0HGNIPGdgRXL04CNiRLL04CtsQ7L09CNsQLY0BGtvQDCuQ/L0+CNgR7L0CGtvQ/J0")},
 sidphone:{ep:1,text:Z(""),title:Z("YCtoQXJ0hCNIiCdlQ3J0"),msg:Z("=4iNwoDOxAisQDivQ3L0yCtvQDY0gsL01CNiRvY0yCNI7KsnQLK0tCNIQC9mQjK0QCdnQDyrQvqwgIY0BGtvQ/L0gEZ0VCNIuAL0GGdvQ7L06CNI+CNtQDCuQ3L00CNuQHK0g0L0+CNhRXL07CdtQLY0gkCsQjyuQDL0CGNuQfY0+CNtQDyiRLK0"),hint:Z("=AL0GGdvQ7L06CNI+CNtQDSvQ7L0EGdtQvL01CtgRDSuQ7L02C9gRfY0gkL0wCtgRjL0HGtvQTJ0")},
 call1806:{ep:3,text:Z(""),title:Z("=YDM6gTM"),msg:Z("==gLDGtgRDL0AGdsQDCsQvL04CdvQ7L0yC9tQ7L0/CNIwCdvQ7L0gAL00C9sQ7L06CNIsMY0CG9gR3L04CNvQDygRLY0gIL0g4L09CtsQ7L0gCNIusY00CdvQDL0AGNuQzJ0gIY0+CNIyCtvQfL0LGtsQDSuQvY09CdvQXL0JG9gR/L0+CNgR/J0"),hint:Z("==AsQrL09CtvQLL03CNI+C9sQXL09CNtQXL07CdgR7L0/CNIDGtgRPY09CNuQzL0gIL0gAL00CtjRHY0ggL09C9jRvL0zCNsQfJ0")},
 warlock:{ep:1,text:Z("==QvQPY00C9uQ7L06CNI9Ayaj9GbyF2d"),title:Z("==QnQPK0UC9mQ7J0aCNI9AySD9ETSF0V"),msg:Z("=8DjRLY0BGtvQ3L05CNsQfY0DG9uQHK0g4CuQjL0GGNsQDY0+C9vQDY0+CtuQDStQjL09CNsQLL03CNsQ3L0g8Y0BGtgRjL00CtvQLL01CNgRXL0/CNI6CNsQLK0"),hint:Z("=8Y04CdvQDL0yC9tQDL09CNI+C9sQ7L09CNtQ7L0gQL0+CtsQXL0AGdtQ/J0")},
 bear:{ep:4,text:Z(""),title:Z("=wK0UCdlQLJ0UCdlQzJ0gkJ0rCtkQ7J0XCtnQDK0"),msg:Z("=4CjRLY0wC9tQDL06CdgRDivQLY0t4L0CG9hRDyjRHY0CGdtQDL0CG9iR/L0gEZ0JGdtQDSkRHY0yCNI9CtvQDivQ3L0gwyuQXL0BGNI4CtgRfY0+C9vQDCvQfL04CdvQDL0FGdtQzJ0g4CsQrL04C9hRTY0wCtuQjY0gMY0gUL0CGtvQ3L08CdtQLY0gIL0g8Y0BG9uQHZ0IGNsQ3J0"),hint:Z("==QtQLY0+CdvQzL01CtgRDisQDyjRHY0CGdtQfY0PGNgR/L0g4L0CGdL+CtgRrJ0")},
 unk:{ep:4,text:Z(""),title:Z("==gnQ3J0VC9mQLJ0QCtoQHK0eCNlQDSlQ3J0"),msg:Z("==gLwC9uQfL01C9hRHY04CNIwCtuQHY04C9vQXL0AGdtQ/L0gAJ0g4yuQHZ0IGtvQTL0gUL09CNI4CNI6CNsQLY0gMY08CtvQ3L0CGdgRXL0yC9tQjL01CdnQDigRXL0yCtgR7J0"),hint:Z("==ggRXL0IGNuQ/L0g4L0CGtuQDCLDGNvQ7L0CGNIMGtgRXL0yCtgR7J0")},
 song:{ep:1,text:Z(""),title:Z("==wSDFETCByROlESUllUFZVR"),msg:Z("==gLPGdvQHY01C9vQDyjRDL09CNgRDL00CdvQXL0zCdtQvL0g8Y0wCNvQDL0BGNIwCtoQDiLy9Gb5FGVgU2ap1EIuQXYlZGIvRXdsBFIltWas5WV"),hint:Z("==AjRHY0+C9uQDL0HGNsQ3L0gEZ0BGtsQDStQTL0zCNIswL0wCtgRDivQjL00CNsQDY0ggL0CG9gRDY06CtvQ/J0"),link:"https://youtu.be/mWKDZRJWdF4?t=50"},
 mirror:{ep:4,text:Z(""),title:Z("==QlQrJ0YC9pQTK0QCtmQjK0gIJ0g4J0bCNkQrJ0gCdlQfJ0"),msg:Z("uIY04CtvQLY0BGNI+CtgR3ivQLY06CNILGNtQ3L0wCNgRjL0cCNI1CthRzY07CNsQrL0AGdtQfL0gIJ0"),hint:Z("LGNtQ3L0wCNgRjL0cCNI1CthRzY07CNsQrL0AGdtQfL0gIL0ggL09C9jRvL0zCNsQfJ0")},
 crash:{ep:5,text:Z(""),title:Z("VCNmQ3J0VCtlQDJ0gCNkQfJ0"),msg:Z("==gLFGNuQrL0zCdkRvL0gIL0gUL02C9gRDiuQjL09C9tQ7L0AGtvQzJ0g4SvQXL07CtsQDL0AGtgR7L0g0L0+CNI+CtuQzY07CtvQLY0gwivQ3L07CtvQ/L0gUL0AGtvQTY0CGdvQXL0hCNI8CtvQDY0wCtgRHK0gIL0gAL0FG9gRTL03CtvQLJ0"),hint:Z("==AsQDY0+CNhRLY09CdtQHK0g4L0zCtvQDY0wCtgRHK0gwL0+CdhRPY00C9tQ7L0yCNI4CNiRvY00CtvQ/J0")},
 field:{ep:8,text:Z(""),title:Z("eC9mQjJ0bCNkQrJ0oCNkQfJ0"),msg:Z("==gLMGtgRHY01CNI+CtgR3ivQLY0HGNI8CtvQTL0PGNgRDCLCGNuQfY0wCdvQfJ0g4CsQzL0+CtoQDyiRvL04C9sQ7L08CNIDGNI6CNsQrJ0"),hint:Z("4CtuQjL03CNuQTY0gAL0CGdtQ3L04CdsQDL06CNI3CNuQDCgR7L0xCNuQDY0/CNI4C9hR7Y07CtuQLJ0")},
 rune:{ep:14,text:Z(""),title:Z("=AJ0dC9oQDK0"),msg:Z("==gL+CtgRfY0gAL06CtvQ/L0gYKgi7L07C9tQDigRXL0PGdvQ7L0zCtgR7L0gAL09C9gRDK0"),hint:Z("wC9hR7Y07CtuQDigR7L0gMY06CtvQvL01CNgRHL0goL0gwY0BGNuQ3L0BGtvQrL04CNgR/J0")},
 door86:{ep:15,text:Z(""),title:Z("==gN4kTM"),msg:Z("=4CsQTL0+C9sQDiN4kTMgAY0+CNhRLY09CdtQHK0gIL0gwY0CGNsQLL0+C9uQDL02CtvQ/L0g4L0AGdsQ7L0UCNIuwY0BGNsQvL0LGNgRrL0CGtvQDCjRDY01CtsQTJ0"),hint:Z("=UL09CNiRDL0xCNIyCNI5CdtQDY01CtsQTL0gcL04CNIDGdvQTL0+CNI5CtvQDY06CtgR7J0")},
 coin:{ep:8,text:Z(""),title:Z("=AJ0aCNqQXJ0gCNIYC9mQjJ0gsJ0BCNoQ7J0"),msg:Z("uAL09CdtQjY01CNgRDCsQHL0MGNtQPY0hCNIuAL07CNsQ/L0DGNI4CNIwC9uQXL0CGdtQvL03CtsQDyuCLL0+CdvQ7L06CNsQDY0UCNIFG9iR3L0AGdkRfK0rKMIwCtgRXL09CtvQzJ0"),hint:Z("/AL06CNiRXL0AGNI4C9uQjL0gsL0RGNgR7J0")},
 frost:{ep:5,text:Z(""),title:Z("==gmQjJ0dC9lQ7J0gCtnQzJ0gkJ0QC9kQ7J0gCtoQDSlQ3J0"),msg:Z("==gLPGNuQ3L01CNtQjL0yCNIMGdgRjL07CNsQfY0wCdvQDCuQDCLPGdgRzY0CG9gR3L0BGtvQrL04CNgR/L0g4L07C9iRHL0g4L09C9hR7L0CGNsQLY0BGtvQTJ0"),hint:Z("DGtuQ7L0xCdgRDigRHZ0CGdgRDL0AGNI5C9iRDY0+CtgR7L06CNIsoL0+CtgRXL0yCthRDCuQLL0AGtvQHK0")},
 g20:{ep:19,text:Z(""),title:Z("YCdnQXJ0cCNmQDylQXJ0RCNIQC9mQjJ0TCtnQzJ0"),msg:Z("/sY03CtvQDY0gUL0LGdvQDY0RG9hRDCsQTL0DGtgRDigRjL0BGtvQ3L0g4L0CGtmQDiL+C9uQvY0xCNI1CdvQDStQjY0MGdvQDL0AGNI+C9sQ7L0AGtvQLY0+CtuQDCL+CtgRHY01CNvQDCjRHY0+C9uQjL0yC9jR7L0/CNI1CtgRDY0wCtuQDCsQ3J0"),hint:Z("/4L0zCtvQrL0g8Y07CNlQDiLwC9hRXL0yCdgRDigRjL0AGtvQPL0gMY0BGdtQvL0gIJ0")},
 g21:{ep:19,text:Z(""),title:Z("==QMSio4gYJ0QCtoQ3K0"),msg:Z("==gL5UjOyADIFGNsQ3L01CtgRHY0gUY01CdgRLL0gAL09CNIYCNIuUL09CNsQvL0/CNI8CtvQ3L00CtvQDCsQ3L0ggL09CNICGdtQ3L0g4L0zCtvQDY0+CtgR7L06CNIssL0wCtsQTL0+C9vQDCjRLY0BGdtQDSuQ7L07CtvQrL0IGNI0CtvQ/J0"),hint:Z("=UY0wCdvQDL07C9vQDCsQ3L0gIY01CdvQDivQPL0+CNgR7L0CGtvQrL0gwitQDL0CGdjRDCjRLY0BGdtQDyiRvL0+CtuQjY0gMK0")},
 g19:{ep:1,text:Z(""),title:Z("=AJ0dCdlQvJ0QCNlQPK0g8K0YCtpQDJ0aCNmQvJ0RC9oQ/J0"),msg:Z("ukCsQjyuQXL00CNuQLL0g4L0zCdtQDyiRLY0g4L0dCNIuIY0BGtvQ/L0gwY0CGNuQvL0wCNtQPY0gAL07CdtQ/L0BG9gRDCuQ/L0/CtvQ/J0"),hint:Z("CGdtQDL0yC9iRfL0wCtuQ7L0/CNI8CdtQfY0gwStQjY0MG9uQ7L0xCNIwC9uQjL02CtvQvL0LGtsQDCuQ/L0/CtvQ/J0")},
 g18:{ep:2,text:Z(""),title:Z("==ArQjK0VCNkQ3J0XCNIeC9kQ7J0dCNnQDCnQ7J0aCNqQjJ0bCdoQDyqQLK0"),msg:Z("==gL4CtgRPY0/CNI8CtvQ3L0AGdtQLL0gAL09CNILGtgRDCL1CttQ7L0FGtvQ/J0g4StQjL09CNsQLL0+CNtQXL07CdgRHY0wCNgRDSkR7L0yCtgRDCsQvL04CtgRXL08CNsQfL0gwY09CdtQLK0"),hint:Z("CGdtQ3L0gUL02C9gRDivQPL0+CtuQDCLCGtvQLY0gwY0CGdgRXL0gMY0zC9gRDY06CNIyCNI4C9uQHY01CNI+CdvQ3L01CdsQ7L0BGtnQDiLMGtgRDL06C9iRzL0wC9tQDStQ3L0gUL0IG9hRPY07CNI4CtgRjL09CNI1C9iRDY0+CtgR7L06CdtQ3J0")},
 shadows:{ep:1,text:Z(""),title:Z("YC9mQjK0eCNlQDSlQ3J0"),msg:Z("u4L0CG9hRDCsQrL0+C9vQDipAKOuQvL04C9vQPY0CGdgRLY0+CNIwCtsQLY0BGdtQnY0DGdoQDiL1CNgR7L00CNuQDY0+CtuQDisQDisQ7L06C9hR7L0gATN"),hint:Z("1CNiRzY07CtvQTL0+C9vQDStQDY0+CNtQjL0AGtvQrL0gIL0gwY0BGNuQbL0AGdtQTL0+CNgR/J0")},
 vspyshka:{ep:20,text:Z(""),title:Z("=AJ0aCNqQvK0fCdoQLJ0"),msg:Z("==gL+C9sQvL0+CNtQDL09CdtQ3L0g4L09CNIsAL07C9gR3L0zC9gR/L0CGtvQDSkRXL0gsY0iCNIu4L0zCtvQ3L00CtvQDivQrL0MG9uQ7L0CGNIPGdgRLY04CtvQHL0gwY09CdtQLK0"),hint:Z("=4L09C9hR7L0CGNsQLY0BGtvQTL0gAL06C9hRvL01CdiRDivQPL0+CdvQTL0+CNIwCNtQPL0+CdvQjJ0")},
 pingvin:{ep:20,text:Z(""),title:Z("=0J0YCtkQPJ0dCNmQ/J0"),msg:Z("=4CuQLY0BGtvQ3L0BGNsQ/L0+C9tQXL0xCNIyCNI4CNuQDY0+CtgRHY04CNI5CtvQLY0NGNIyCNI+CtgR3ivQLY06CNIMGtgR7L0lCNIugL08CNvQjL02CNlQDyiRzL0wCttQjL0/CNIBGNI7CNsQbL01CdsQHK0"),hint:Z("=4L07CdtQTL0gIL0gIY01C9hR7L0FGNI1CttQ7L0CGNI5CNuQrL0MGdvQXL07CNsQzL0g4L0CGdL+CtgRrJ0")},
 pokapoka:{ep:22,text:Z(""),title:Z("=AJ0aCtnQ/J0tAJ0aCtnQ/J0"),msg:Z("u8Y0BG9uQjL00CNgR7L0zCNILGdsQDCuQzL08CNuQbL0UCNIuAL0GGdvQ7L06CNI+CNtQDiuQHY0DG9vQvY0yCNIpAL0osL01CNgRLY0+CNvQHY0+CNtQDyiRLK0"),hint:Z("==AuQ3L01CNvQXL0AGtsQDStQjY0MGdvQDL0AGNI5CNsQfY0OG9uQrL0LGtsQDStQ3J0")},
 kolokol:{ep:22,text:Z(""),title:Z("=sJ0eCtmQ7J0bCtnQrJ0"),msg:Z("==gLPGdsQXL0CGNI4CNICGdkRLL0+C9tQDyjR3L0IGNsQHL0gwigRjL0HGNsQ3L0XCNI/wY0IGNuQjY0LG9uQHY0g4L0zCdtQDStQbL0+CtgRDyiRLK0"),hint:Z("=8ziRLY0gAJ0g4isQ7L03CNICGNsQjY0LG9uQHY0gUL0BGtsQDStQ3J0")},
 klyuch:{ep:23,text:Z(""),title:Z("=cK0uC9mQrJ0"),msg:Z("=8TtQ7L07CNiR7L0AG9vQDStQ7L09CtgR/Y04CNgR/L01CdvQDCuQvL04CNILGdvQDL00CtvQzL01C9hRDiOCGdtQDL0AGNuQ/L0CGtvQDSvQ7L0g4L0CG9pQDiL4CtuQjY0DGNtQXL00CNI1CdvQDL0zCNuQTL0AGNsQrL0gAL09CNI6CNuQfY0OG9uQrJ0"),hint:Z("==QhRDL09CNsQTL0+CNvQXL0HGNIyCNICGNuQbL01C9uQDCL4CNvQDL0JGdtQLL0gEY0gIY01CNsQbL03CdtQjL0AG9vQDivQLY0HGNIsEZ0BGtsQDStQ3J0")},
 nyfrost:{ep:1,ny:1,new:1,text:Z(""),title:Z("=UJ0bCtmQXJ0iCdoQDCkQ3J0gwK0hCNmQ/J0UCNkQ3J0"),msg:Z("uAL07CtuQXL0CGdgRDyiR3L0+CNgR7L0CGdgRDSuQXL0+CtsQLY0gEK0g4ijRXL09CNuQDivQ/L0gwL01CthRzY07CNsQ/L0g4L0CGdjRDyuQXL0yC9iRLL0g4L0CGdL+CtgRrJ0"),hint:Z("==gL+C9sQXL0gkL01CNgRPL0+CdoQDiLPGNuQ3L0wC9uQHY0+C9vQDStQjL02C9gRfY0gIY04CdvQDL0AGdhRDCtQ7L07CtvQXK0")},
 nysteps:{ep:19,ny:1,new:1,text:Z(""),title:Z("=MK0TCdlQ3J0hCNIQCdnQDyqQTJ0VC9mQHK0"),msg:Z("usL04CNtQ7L0FG9gRDStQ3L0g4L0CGtuQjL09CNI+CdvQLY0wCNgRHL0eCNIuwY0BGNuQvL04CtsQ7L09CNsQLY0BGtvQDCuQDSvQjL00CNsQ3J0gMY08CtvQTL0gMY08CtvQzL0wCdgRDiuQDCuQvL0IGtvQTL0+C9vQDyiRTL01C9uQHK0"),hint:Z("=4yjRHY0CGdtQDL0JGNsQDY0yC9tQ7L0yCNI1CdvQDCsQTL0zCtvQrL04CdvQDCmQDiL5CtvQPL0+CNgR7L00CNI1CttQDSuQ7L0CGNI4CNI5CtvQ3L00CtvQDigRjL00CtvQXY0g4L0CGdL+CtgRrJ0")},
 nyphoto:{ep:1,new:1,text:Z(""),title:Z("==gmQ7J0cCNmQ3J0hCNIZCNmQ3J0oCNmQvJ0"),msg:Z("==gLwC9uQDL07CdtQTL0gUL09CNIwCNgRTL0wCtuQDivQPL0+CtuQDL0CGNI+CtgRfY0gwyjRHY0CGdkR3L0PG9uQrL0gEY04C9uQ3K0g4iuQ7L08CNuQ3L0BGNI5C9iRLY0PG9vQDCjRLY0wCthRTL0wCtsQTJ0"),hint:Z("==gLwCtgRXL0yCdgRDivQPL0+C9uQXL0xCNI64L0zCtvQ3L00CtvQDivQrL0MG9uQ7L0CGNIPGdgRLY04CtvQHL0gEY04C9uQ3K0")},
 sestra:{ep:21,new:1,text:Z(""),title:Z("==AkQDK0iCdoQXJ0hCNIQCtoQDSlQ3J0"),msg:Z("=8jjRjL0yCNuQvL0eCNI+CNgR/L0gAL07CNsQLY04C9hRDyjRzL01CNgRLL0g4L0CGdjRDSkRHY0yCNI+CtgRfY0gwCsQ3L01CNgRXL0yC9gRDyiRLK0"),hint:Z("==gL+CtgRrL0gwY0CGdgRXL0g4L0CGtuQDCL+CdvQLY0PGdvQ7L0/CNIwCNtQPL01CdgRLL0gUL09CNI1CNjRzL01CdgRDSuQ7L09CNtQ7L0gIJ0")},
 rose:{ep:1,new:1,text:Z(""),title:Z("MGNiRXL0wCNvQnL0+C9vQDStQ3J0"),msg:Z("=4SuQ7L09C9hR7L0yC9jR7L0AG9vQDisQDStQbL0DGNI6CtvQzL04CdvQHK0g4yuQDL0zCdtQHL0DGNI1CdvQDivQLY06CNuQ3L0gEZ0JGdtQDivQPL01CdvQDigR7L0g8Y0CGtvQXK0g4CsQrL0HGNuQLY0/CNIsgL0zCdtQHJ0"),hint:Z("uUL09CdtQDY0wCNI5CtvQPL0DGNgRTL0gAL09CNIsgL04CNgR7L0CGdgRjL0gkL0+C9sQPY0AGNtQDikQDiLMGdgRjL07CNsQfY01CNgRLY0BGtsQDStQbL0DGNILGNgRDL0/CNI1C9iRDY0+CtgR7L06CdtQ3J0")},
 ghost:{ep:1,new:1,text:Z(""),title:Z("=wK0hCdlQTJ0XCNIBCdqQXJ0g4J0iCdLeCtoQrJ0"),msg:Z("=4ivQvL01CNtQDivQLY0NGNIMGNiRXL0wCtgRjL0HGNIwCdvQTL0+CNI1CdvQDyiRLK0"),hint:Z("==gLRGdiRXL0g4L0CGdL+CtgRrL0gIY01CNsQLY0BGNuQvL0g4L07CdtQTL0gAL00C9sQ7L09CNmQDiL+CdhRjL0CGNI4CNtQjL0BGtvQ/J0")},
 glaza:{ep:20,text:Z(""),title:Z("==QlQLK0eCdnQzJ0VCtoQDikQDCkQfJ0QC9mQPJ0"),msg:Z("uIY04CNgRLY0+CNvQHY0gUL09CNI6CNsQLY0ggL08CNvQjL02CNlQDSuQjL0JG9jR7L0CGdgRDL0dCNIu4L0zCdtQDyuQDL00C9iRLL0gIY01CtsQHK0"),hint:Z("=4ivQjY0+CNgR7L0FGNI+CtsQ7L06CNsQ3L04CNtQ7L0gUY01CdgRLL0gUL09CNICGdtQfY0PGNgR/L0gAL08CNjRLK0")}};
var TEST=false; (function(){try{
  var K="sentfor_test", q=location.search, want=/[?&]test\b(?!=0)/.test(q), local=location.protocol==="file:"||/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if(/[?&]test=0\b/.test(q)) localStorage.removeItem(K); else if(want&&local) localStorage.setItem(K,"a"+(Date.now()+864e5));
  var v=localStorage.getItem(K)||""; TEST=v.charAt(0)==="a"&&+v.slice(1)>Date.now(); if(v&&!TEST) localStorage.removeItem(K);
  if(!want||TEST) return;
  /* права проверяет база; подтверждение действует 30 дней */
  addEventListener("load",function(){(window.SB&&SB.on&&SB.isAdmin?SB.isAdmin():Promise.resolve(false)).then(function(ok){
    if(ok){localStorage.setItem(K,"a"+(Date.now()+30*864e5)); location.reload(); return}
    var n=document.createElement("div"); n.className="test-badge"; n.textContent="Этот режим закрыт"; document.body.appendChild(n); setTimeout(function(){n.remove()},4000)}).catch(function(){})});
}catch(e){}})();
var PUB=23, NEP=TEST?23:PUB, DONE=NEP; /* PUB = открыто всем; DONE = до какой серии на доске уже есть улики */
window.SFTEST=TEST; window.SFNEP=NEP; if(TEST) document.documentElement.classList.add("sf-test");

if(TEST) document.addEventListener("DOMContentLoaded",function(){var t=document.createElement("a"); t.className="test-badge"; t.href="?test=0"; t.textContent="тестовый режим · выключить"; document.body.appendChild(t)});
var TAG={f:"установлено",s:"подозрение",q:"вопрос",v:"его версия",h:"видение"};
var P=[
{id:"nadin",n:"Надин Росс",fem:1,img:"img/nadin.webp",role:"Школьная журналистка",ep:1,rel:["miranda","rudi","father","grandpa"],f:[
 [1,"Тень с белыми глазами в кабинке туалета.","h","","w-shadow"],
 [2,"У Миранды в дверях меняется лицо, за стеклом двери чей-то силуэт.","h","","w-door"],
 [3,"«Нечто» в туалете (путь смелости): «У меня двенадцать рук… Кто-то скоро всех убьёт».","h","","w-creature"],
 [3,"«Нечто» в туалете (путь осторожности): «Ты да я. Я да ты… Мы с тобой срастёмся кожей».","h","","w-creature2"],
 [4,"Ночная школа: шёпот «Идём…» у шкафчика, двое с корнями.","h","","w-voice"],
 [4,"Уверена, что все видения от чёрного морозника.","v"],
 [4,"С морозником уже сталкивалась в детстве, в лесу с дедушкой.","f"],
 [5,"Тень с белыми глазами на свалке.","h","","w-junk"],
 [6,"Миранда в проявочной: «Он тебя ищет».","h","","w-miranda6"],
 [7,"Невидимая петля на шее. «Теперь вместе… в землю».","h"],
 [8,"У ямы понимает: Том уже лежал там, когда ей привиделась тень на свалке.","v"],
 [8,"Подозревает, что её травят: морозник не мог сам попасть в закрытый шкафчик Миранды.","s"],
 [8,"Впервые спрашивает себя, почему видения видит именно она.","q"],
 [9,"В подвале комиссионки мир перевернулся, Элис и Поппи стоят спиной, из зеркала ползут чёрные волосы. Пахнут клубникой, как Миранда.","h","","w-mirror"],
 [10,"Мама скалится у лестницы, под кроватью существо.","h","","w-mom"],
 [11,"У ворот Говарда женщина точь-в-точь повторяет слова из её сна, а через снимок со свалки — существо, которое сдирает с кого-то лицо.","h","","w-woman"],
 [12,"Ей семнадцать.","f"],
 [12,"В библиотеке у полок сидит призрачная девочка, в архиве девочка стоит в проходе. Элис её не видит.","h","","w-ghost"],
 [13,"Морозник всплывает и тогда, и сейчас. Может, это орудие?","v"],
 [13,"В раздевалке надпись кровью «Это всё твоя вина», дети-тени с белыми глазами и тень с голосом Поппи. Настоящая Поппи ничего не видела.","h","","w-guilt"],
 [13,"Участвует в вылазке в Старый Сентфор.","f"],
 [14,"В заброшенном доме за шторой видит чьё-то лицо.","h","","w-curtain"],
 [15,"Коснулась цветка и потеряла сознание. Очнулась в больнице, где девочка с куклой в коляске прошептала: «Они говорят, ты сумасшедшая… Как и я».","h","","w-candy"],
 [15,"С детства боится морозника, но во снах бродила по Старому Сентфору. Теперь пошла на звон колокола к башне, вошла в одну из дверей и оказалась в Сентфоре 1986 года.","f"],
 [15,"Ещё до башни думает: «Откроешь нужную дверь?» Внутри выбирает дверь не задумываясь, как в темноте родного дома.","f"],
 [16,"Женщина у ворот заманила её в подворотню и пыталась столкнуть в люк с кипятком. Спасла миссис Хилл.","f"],
 [16,"Снова пошла на звон колокола к башне. Внутри полупрозрачный Малкольм просил его выпустить.","f","","w-malcolm"],
 [16,"Очнулась на той же улице, по которой гуляла в 1986-м, только уже заросшей морозником. Ребята её нашли. Всех окружили люди «Уорлока».","f"],
 [17,"Что-то тёмное за спиной подталкивает её наложить на себя руки. Потом видит себя мёртвой, проросшей морозником. Её крика у гаража никто не слышал.","h","","w-whisper"],
 [18,"После башни из памяти выпал целый кусок и возвращается медленно. Вспомнила, что вышла из башни вместе с Малкольмом. Потом больше его не видела. Он вёл себя странно, будто притворялся.","f"],
 [18,"Дважды шла «на автомате»: что-то тянуло её к башне.","f"],
 [18,"Ночью рядом в кровати лежит кто-то, похожий то ли на Поппи, то ли на саму Надин. Утром под подушкой цветы морозника.","h","","w-double"],
 [18,"За 42 осторожности: стены комнаты оплетают пульсирующие вены, а в коридоре на потолке сидит существо с жёлтыми глазами.","h","","w-veins"],
 [18,"Связывает цветы под подушкой с морозником в шкафчике и сумке Миранды. Думает, что тень из угла её комнаты была и на последней кассете Миранды.","v"],
 [19,"Знаки с таблички знала с детства: расшифровка нашлась в её детской книге «Тени Сентфора».","f"],
 [19,"Думает, что женщина у ворот тоже путешественница во времени, только окончательно сошедшая с ума. Боится стать такой же.","s"],
 [19,"Если даты над дверями башни не появляются сами, значит, кто-то был там до неё?","q"],
 [20,"Попросила Джимми никому не рассказывать о твари в окне. Голос в голове похвалил: «Умница».","h"],
 [20,"Ночью на неё упала тварь с длинными волосами. Надин сняла её со вспышкой, и утром ей впервые за много дней стало легко.","h","","w-chest"],
 [20,"Призналась друзьям: с тех пор как они вернулись из Старого Сентфора, за ней что-то ходило и нашёптывало, что лучше умереть. А этой ночью она сфотографировала ЭТО со вспышкой, и оно ушло.","f"],
 [20,"В лесу видела ненастоящего Джимми с морозником на лице и горящими глазами.","h","","w-fakejimmy"],
 [21,"План: вернуться с Джимми в 1986-й и зайти в башню. «Вдруг тогда цепочка замкнётся и тень снова окажется внутри». Если не выйдет, отпугнуть тень от Джимми и запереть в башне.","s"],
 [22,"Колокол позвал её в башню, и она нарочно сбила друзей со следа, чтобы остаться с Джимми вдвоём.","f"],
 [22,"В башне брат почти стёрся у неё из памяти.","h"],
 [22,"Спасла Джимми фонарём, и тень перескочила на Миранду. «Это всё я…»","f","","w-eyes22"],
 [22,"От звона колокола у неё пошла кровь из ушей.","h"],
 [23,"На похоронах Миранды шепчет «Прости» и корит себя: стала бы миссис Мартинес её обнимать, если б знала правду? Хотела всё рассказать, но Элис с Поппи увели разговор.","f"],
 [23,"Сказала Говарду, что видела его за панорамными окнами и что нашла трупы. «Вам ничего доказывать я не стану».","f"],
 [23,"Собирается написать статью о своём расследовании и опубликовать всё, что нашла.","f"]]},
{id:"miranda",n:"Миранда Мартинес",img:[[1,"img/miranda_p.webp"],[2,"img/miranda_e2.webp"],[7,"img/miranda_e7.webp"]],role:"Подруга Надин, делает с ней газету",stamp:["dead","погибла"],se:2,ep:1,rel:["nadin","boy","martinez",["sheriff",3]],f:[
 [1,"Незадолго до событий ходила в Старый Сентфор с парнем из Сов.","f"],
 [1,"После вылазки уверена, что её кто-то преследует.","f"],
 [1,"Видела в зоне других людей и что-то, что не может описать.","f"],
 [2,"Погибла в тот же вечер.","f"],
 [3,"Умерла между 18:00 и 19:30. Найдена на дереве у дома.","f"],
 [3,"В 18:06 позвонила брату и сразу сбросила. Хотела позвать на помощь или попрощаться?","q"],
 [3,"Последнее видео: не может открыть рот, пытается что-то сказать и просит о помощи. «Никто не услышит и не придёт». При перемотке за её спиной что-то тёмное и густое.","f"],
 [20,"Надин думает, что тень ходила и за Мирандой, мешала ей говорить на видео и Миранда могла покончить с собой сама.","s"],
 [22,"В прошлом ещё жива: в красной маске идёт с Томом мимо заброшенного дома. Тень от Джимми влетела в неё.","f"],
 [23,"Похоронена. Тень от неё перешла к Тому, а сама Миранда не выдержала её шёпота.","f"]]},
{id:"boy",n:[[1,"Парень-Сова"],[6,"Том"],[7,"Томас Найтли"]],img:[[1,""],[7,"img/tom.webp"],[8,"img/tom_dead.webp"],[22,"img/tom22.webp"]],role:"Водил Миранду в Старый Сентфор",stamp:["q","кто?"],su:7,stamp2:[3,"threat","подозрение",8],dead:8,ep:1,rel:["miranda"],f:[
 [1,"Сова. Водил Миранду в Старый Сентфор.","f"],
 [1,"В школе не учится, но появлялся рядом с ней.","f"],
 [1,"Кого он ждал у школы?","q"],
 [3,"Надин считает, что он может быть замешан в смерти Миранды или что-то знать.","s"],
 [6,"Зовут Том. Старше Миранды. Что он Сова, она маме не сказала.","f"],
 [6,"Полиция видела его у дома Миранды, когда её снимали с дерева. Потом исчез.","f"],
 [6,"Зачем он вернулся к её дому?","q"],
 [7,"Работал в прачечной 4Spins вместе с Дексом. Неделю назад перестал выходить на работу.","f"],
 [8,"После смерти Миранды к зоне не подходил. Нервничал, говорил, что за ним следят.","f"],
 [8,"Найден мёртвым в неглубокой яме на свалке. Дыра в виске.","f"],
 [9,"Погиб около недели назад.","f"],
 [20,"Приборы «Уорлока» на свалке стояли у его могилы. Надин: тень не отходила от него и после смерти.","s"],
 [22,"Был рядом с Мирандой, когда в неё влетела тень.","f"],
 [23,"Тень перешла к нему от Миранды. После его смерти на вечеринке у свалки она прилипла к Саймону.","f"]]},
{id:"sheriff",n:"Шериф Уилсон",img:"img/sheriff.webp",role:"Полиция Сентфора",stamp:["q","подозреваем"],se:5,ep:1,rel:["malcolm","dex","howard","martinez","miranda"],f:[
 [1,"Ведёт дело о пропаже Малкольма Брауна.","f"],
 [1,"Вызывал в участок Декса. Зачем?","q"],
 [3,"Ведёт дело о смерти Миранды. Записки не нашёл.","f"],
 [3,"Склоняется к версии о травле. Опирается на видео, которое выложила Поппи.","v"],
 [3,"Про Старый Сентфор слушать не хочет. Почему?","q"],
 [5,"На снимке Элис спорит у свалки с Натаниэлем Говардом.","f"],
 [17,"Приехал в Старый Сентфор вместе с людьми «Уорлока» и гнался за ребятами.","f"],
 [17,"Надин уверена: шериф с Говардом заодно.","s"]]},
{id:"malcolm",n:"Малкольм Браун",img:[[1,""],[16,"img/malcolm16.webp"],[22,"img/malcolm22.webp"]],role:"Пропавший, предположительно из Сов",stamp:["dead","пропал"],su:16,stamp2:[16,"threat","заперт в башне",22],dead:22,ep:1,rel:[],f:[
 [1,"Пропал. Дело ведёт шериф.","f"],
 [7,"Страница в соцсетях закрыта. На аватаре чёрные волосы и кожаная куртка.","f"],
 [8,"Пропал в Старом Сентфоре вместе с Льюисом Холтом (имя узнаёшь только при высоком Имидже).","f"],
 [16,"Заперт в башне. Кинулся на Надин.","f","","w-malcolm"],
 [16,"В прологе в башню вбегает как раз темноволосый. После этого крики в башне не затихают.","f"],
 [18,"Со слов Надин: кажется, они вышли из башни вместе, а потом он исчез. Вёл себя странно, будто притворялся.","f"],
 [22,"Его тело, иссохшее, как у мумии, лежит в башне в зарослях морозника.","f","","e-bodies"],
 [23,"Даррен: Малкольм был первым носителем тени.","f"]]},
{id:"howard",n:"Натаниэль Говард",img:"img/howard.webp",role:"Глава корпорации «Уорлок»",egg:[1,"warlock"],stamp:["threat","лжёт"],stamp2:[10,"threat","подозрение"],ep:1,rel:["sidney",["sheriff",5],"bowie"],f:[
 [1,"Сын основателя «Уорлока», руководит корпорацией.","f"],
 [1,"Корпорация владеет Старым Сентфором. Вход туда запрещён.","f"],
 [1,"Лжёт о пропавших: публично отрицает гибель людей в зоне, но сам отправляет туда людей.","s"],
 [1,"Уничтожение цветка у него не единственная цель. Какие остальные?","q"],
 [1,"В интервью хотел говорить о достижениях «Уорлока» в медицине. Цветок назвал «более живучим и опасным видом». Трупы в зоне, по его словам, только животных.","v"],
 [5,"На снимке Элис спорит у свалки с шерифом Уилсоном.","f"],
 [7,"Приехал в школу. Директор перед ним лебезит.","f"],
 [9,"Возглавил «Уорлок» совсем молодым, когда заболел прежний глава. Свой возраст скрывает.","f"],
 [9,"Переехал в Сентфор вслед за отцом, намного позже начала эпидемии. Даты рождения в сети нет.","f"],
 [9,"Пришёл в редакцию, прочитал доску Надин. Вежливо дал понять, чтобы не лезла.","s"],
 [9,"По его словам, в пропажах виноваты Совы.","v"],
 [9,"Врёт: «объект» в лесу забирал человек в костюме, явно не Сова.","s"],
 [10,"Доску Надин в редакции стёрли. Надин уверена, что это он: «Обокрал меня уже во второй раз».","s"],
 [11,"Выделил школе своих охранников «для борьбы с преступностью». Они приходят на уроки и проверяют сумки.","f"],
 [11,"Хранит дома анкеты на «объекты» и снимки со свалки. Застал Надин за ними, снимки забрал, а её отвёз в полицию.","f"],
 [17,"Всё, что видели ребята, назвал массовым психозом от морозника. Заявление на ребят писать не стал, велел заделать лаз в заборе.","f"],
 [18,"Надин и Даррен думают, что он держит поле нестабильным, чтобы башня открывалась, когда ему нужно.","s"],
 [19,"На собрании родителей заявил: Совы собирают морозник и делают из него наркотик, от которого галлюцинации. Полиция якобы уже задержала отравившихся школьников. Связал это с 80-ми, когда тоже делали наркотик из морозника и погибло много молодых: «Ситуация повторяется». Так всё, что видели ребята, списал на наркотики.","v"],
 [23,"Был на похоронах Миранды, потом подсел к Надин на скамейку. Не отрицает, что смотрел на неё из здания с панорамными окнами: «Мухлевать нужно тоньше».","f"],
 [23,"Говорит, что в башне «совершенно пусто», и знает про Джимми: «Или на пару с братом хотите доказать мне обратное?»","f"],
 [23,"Следил за тенью на свалке через оборудование. В анкете: «Новый объект демонстрирует крайнюю нестабильность, для изучения опасен. Избран режим бесконтактного мониторинга».","f"]]},
{id:"sidney",n:"Сидни Уитли",img:"img/sidney.webp",role:"Журналистка, кумир Надин",ep:1,rel:["howard"],
 tg:{url:"https://t.me/sidneyWwW",intro:"В марте Сидни вела в своём канале расследование про старый город. Посты становились всё страннее, а потом она пропала.", },
 f:[
 [1,"Публично подняла тему пропавших Сов.","f"]]},
{id:"liam",n:"Лиам",img:"img/liam.webp",role:"Баскетбольная команда · №7",ep:2,rel:["rudi","ted"],f:[
 [2,"Играет в баскетбол с Руди.","f"]]},
{id:"ted",n:"Тед",img:"img/ted.webp",role:"Баскетбольная команда · №12",ep:2,rel:["rudi","liam"],f:[
 [2,"Играет в баскетбол с Руди.","f"]]},
{id:"dex",n:"Декс Хоук",img:"img/dex.webp",role:[[1,"Одноклассник"],[5,"Связан с Совами"],[7,"Сова"]],ep:1,rel:["sheriff","rudi",["darren",5],["poppy",10]],f:[
 [1,"Надин подозревает, что шериф вызывал его по делу Малкольма Брауна.","s"],
 [1,"Какое отношение он имеет к пропавшему?","q",7],
 [5,"Работает в прачечной 4Spins.","f"],
 [7,"Сова.","f"],
 [7,"Работал вместе с Томом. Говорит, что почти не общались.","v"],
 [8,"Знает лаз в Старый Сентфор.","f"],
 [10,"После интервью Говарда вызван на допрос вместе с другими Совами по делу Томаса Найтли.","f"],
 [13,"Участвует в вылазке в Старый Сентфор.","f"],
 [17,"Назвал шерифу имена Сов из больницы: Чед Моран и Гарри Диаз.","f"],
 [19,"Совы друг другу больше не доверяют и разбились на группы. Те двое из больницы, похоже, проболтались.","f"],
 [21,"Старый лаз заделали, но Декс знает подкоп.","f"]]},
{id:"rudi",n:"Руди Брукс",img:"img/rudi.webp",role:"Друг Надин с детства",ep:1,rel:["nadin","dex",["liam",2],["ted",2]],f:[
 [1,"Капитан школьной баскетбольной команды.","f"],
 [13,"Участвует в вылазке в Старый Сентфор.","f"],
 [15,"Раньше Надин в обмороки не падала. Часто ли бывало? «В детстве… однажды».","f"]]},
{id:"poppy",n:"Поппи Эмерсон",fem:1,img:"img/poppy.webp",role:"Одноклассница, блогер",ep:1,rel:[["nadin",5]],f:[
 [1,"Ведёт бьюти-блог на всю страну и блог сплетен про весь город.","f"],
 [2,"Выложила видео, на котором Миранда напугана.","f"],
 [6,"Тайком обыскивает брошенные машины на свалке. Нашла что-то и хочет продать.","s",10],
 [7,"Недолюбливает директора.","f"],
 [10,"Сразу после смерти Миранды поставила видеорегистраторы на машины свалки. На записи выстрел и люди в пиджаках, которые закапывают тело. Думает, что это корпорация. Видео закопала в лесу, копию хранит в телефоне.","f"],
 [10,"Уверена, что Тома убили не Совы.","v"],
 [11,"Живёт с мамой, фамилия отцовская.","f"],
 [12,"С Элис их связывает общий секрет. Если Поппи нарушит обещание, Элис может нарушить своё.","f"],
 [13,"Участвует в вылазке в Старый Сентфор.","f"],
 [18,"На спине шрам от ножа, нервы там повреждены. В детстве её пырнул ножом пьяный отец.","f"],
 [19,"Директор встречался с её мамой и бросил её. Говорит, он у Говарда на побегушках.","f"],
 [19,"От скуки рисует спирали, похожие на знаки с таблички.","f"]]},
{id:"darren",n:"Даррен Боуи",img:"img/darren.webp",role:"Одноклассник",ep:1,rel:[["dex",5]],f:[
 [1,"Пока ни в чём не замешан.","f",7],
 [5,"Объясняет тень на фото магнитным полем и ультрафиолетом.","f"],
 [7,"Ищет Сову, который отведёт его в Старый Сентфор.","f"],
 [7,"Показывает Дексу (Сове) какое-то фото. Что на нём?","q",18],
 [7,"Везде ездит с личным водителем Теодором и скрывает от него даже мелочи.","f"],
 [7,"Мама была учёной.","f"],
 [13,"Делает растительные вытяжки в лаборатории, много знает о морознике.","f"],
 [13,"Измеритель у могилы Тома, по его словам, простой и мог поймать наводку от хлама на свалке.","v"],
 [13,"Дела «Уорлока» засекречены. Отец его к ним не подпускает и сам знает не всё.","f"],
 [13,"Участвует в вылазке в Старый Сентфор.","f"],
 [14,"Взял в Старый Сентфор измеритель поля: проверяет, почему там постоянно отключается электричество. Считает, что поле здесь непостоянное, оно «плавает».","f"],
 [15,"До эпидемии морозник не был таким токсичным, а потом «озверел будто по команде». Почему, никто не знает.","f"],
 [15,"Когда Надин слышит колокол, его измеритель поля истошно пищит.","f"],
 [18,"Отец врал ему, что мама изучала мелкие природные аномалии. В его кабинете Даррен нашёл правду и её записи, а среди них кассету от июля 2017. Спрятал её в старом лагере. Из-за маминых снимков Старого Сентфора и ходил к Дексу.","f"],
 [18,"Считает, что забор вокруг Старого Сентфора не сдерживает аномалию, а башня преобразует время. По его версии, Надин не попала в прошлое, а «соскользнула с прямой»: «Для тебя это выглядит как путешествие в прошлое, хотя на самом деле ты просто вошла в другую точку той же структуры».","v"],
 [18,"Кабели и столбы вокруг башни — катушки, которые меняют и меряют поле. Отсюда и писк его измерителя. Вывод: корпорация изучает башню давно.","v"],
 [18,"Свет в городе, по его версии, отключается из-за лабораторий: сеть не выдерживает их мощности.","v"],
 [19,"Думает, что отец что-то знает о вылазке: задаёт странные вопросы.","s"],
 [21,"Об охоте на тень: «Вспышки пугают её сильнее всего, ведь днём она всё равно никуда не девается». Фонарики должны гореть всегда, иначе тень может перескочить на другого.","f"],
 [21,"Измерил поле у Джимми: непостоянное, как у башни. Башня, по его словам, не подчиняется привычным законам физики.","f"],
 [23,"Разложил всё по порядку: тень одна, она переходила от носителя к носителю, а Надин своими путешествиями во времени создала хронологический перехлёст.","f"]]},
{id:"bowie",n:"Мистер Боуи",img:"img/bowie.webp",role:"Отец Даррена",ep:3,rel:["howard"],f:[
 [3,"Обеспечивает кибербезопасность крупных корпораций, в том числе «Уорлока».","f"]]},
{id:"olivia",n:"Оливия",img:"img/olivia.webp",role:"Одноклассница",ep:3,rel:["miranda",["sylvia",21]],f:[
 [6,"Знает секрет Поппи. Стоит на шухере, пока та роется в машинах.","f"]]},
{id:"sylvia",n:"Сильвия",img:"img/sylvia.webp",role:"Сестра Оливии",ep:21,after:"olivia",rel:["olivia","poppy"],f:[
 [21,"Сестра-близнец Оливии. Появляется по ветке с Поппи.","f"]]},
{id:"alice",n:"Элис Ли",img:"img/alice.webp",role:"Фотограф",ep:2,rel:[["librarian",5],["miranda",5],["sheriff",5]],f:[
 [2,"Снимает эмоции людей на плёнку.","f"],
 [12,"В детстве у неё был воображаемый друг. Детский шёпот в библиотеке слышала вместе с Надин.","f"],
 [12,"С Поппи их связывает общий секрет. Если Поппи нарушит обещание, Элис может нарушить своё.","f"],
 [13,"Участвует в вылазке в Старый Сентфор.","f"],
 [14,"В детстве бывала в Старом Сентфоре.","f"],
 [19,"Щелчок её плёночной камеры отогнал силуэт за окном.","f","","w-jimmy"],
 [19,"Видела похожий на знаки с таблички символ в компьютерной игре.","f"]]},
{id:"librarian",n:"Библиотекарша",img:"img/librarian.webp",role:"Бабушка Элис",ep:5,rel:["alice","nadin"],f:[
 [5,"Подарила маленькой Надин книгу «Тени Сентфора», пережившую пожар.","f"],
 [13,"Застала Сентфор 80-х. Элис: к местным странностям так привыкли, что их уже не замечают.","f"]]},
{id:"father",n:[[2,"Папа Надин"],[11,"Ларри Росс"]],img:"img/father.webp",role:[[2,"Архитектор"],[9,"(Ларри Росс) · архитектор"],[11,"Папа Надин · архитектор"]],ep:2,rel:["nadin","grandpa"],f:[
 [4,"Считает, что такую башню построить невозможно.","f"]]},
{id:"brother",n:"Джимми Росс",img:"",role:"Брат Надин",ep:2,rel:["nadin"],f:[
 [10,"Спрятал у себя в тайнике улики Надин: фото с Мирандой, кассету с инициалами и старую камеру.","f"],
 [11,"Надин рассказала ему обо всём, что происходит.","f"],
 [20,"Видел тварь в окне, как и Надин. Признался, что ему страшно, и остался ночевать у неё на полу. Утром мёрз.","f"],
 [20,"Пришёл к костру из леса, хромая и дрожа.","f"],
 [21,"Тень перешла к нему: в кармане морозник, ему холодно и страшно.","f"],
 [22,"Смотрел «мультик», которого Надин не видела: как битой «освободить сестру от зла».","h","","w-cartoon"],
 [22,"Тень покинула его и ушла в Миранду.","f"]]},
{id:"mother",n:[[4,"Мама Надин"],[11,"Амелия Росс"]],img:"",role:"Мама Надин",ep:4,rel:["nadin","father"],f:[
 [4,"Постоянные мигрени."]]},
{id:"grandpa",n:"Дедушка",img:"",famFrom:23,role:"Дедушка Надин",stamp:["q","не появлялся"],su:23,ep:4,rel:["nadin","father"],f:[
 [4,"Был с Надин в лесу, когда она впервые столкнулась с чёрным морозником."],
 [23,"Приехал в самом конце: ждал Надин у дома с рюкзаком и чемоданами. Надин знает, что в них лежит то, что питало её детские страхи.","f"],
 [23,"В воспоминании Надин из прошлого у дедушки в руках морозник. Она кричит: «Дедушка, нет!»","f"]]},
{id:"martinez",n:"Миссис Мартинес",img:[[2,"img/martinez.webp"],[3,"img/martinez_e3.webp"]],role:"Мама Миранды, учительница литературы",ep:2,rel:["miranda","sheriff"],f:[
 [3,"Не верит в суицид: Миранда звонила брату, а так не делают, если уже всё решили.","f"],
 [6,"Не даёт похоронить дочь без независимой экспертизы.","f"],
 [9,"Подозревала Тома, а он к тому времени уже был мёртв.","f"],
 [23,"Похоронила Миранду: «Я её намучила с экспертизами этими. А нового ничего не сказали». Надин отдала ей сумку дочери со значками.","f"]]},
{id:"watchman",n:"Сторож",img:[[4,"img/storozh.webp"],[6,"img/storozh_blood.webp"],[7,"img/storozh.webp"]],role:"Сторож школы",stamp2:[6,"threat","опасен",7],ep:4,rel:["nadin"],f:[
 [6,"В ночь розыгрышей вышел к ученикам весь в крови: «Ребята, а я вас нашёл».","s",7],
 [7,"Это был его розыгрыш: кровь бутафорская, нож пластиковый.","f"]]},
{id:"director",n:"Директор",img:"img/director.webp",role:"Директор школы",ep:3,rel:["poppy","howard"],f:[
 [7,"Лебезит перед Говардом.","f"],
 [7,"Поппи его недолюбливает.","f"],
 [10,"Надин просила его починить сломанный замок в редакции.","f"],
 [19,"Встречался с мамой Поппи и бросил её. Поппи: он у Говарда на побегушках.","f"]]},
{id:"abigail",n:"Эбигейл Дэвис",img:"img/abigail.webp",role:"Подруга Поппи",ep:6,rel:["poppy","rudi"],f:[
 [6,"Влюблена в Руди.","f"]]},
{id:"coulman",n:"Итан Коулман",img:"img/coulman.webp",role:"Продавец в комиссионке",ep:9,rel:["father","librarian"],f:[
 [9,"Раньше жил в Старом Сентфоре и работал в музее, который тоже зарос морозником. После эпидемии остался без работы.","f"],
 [9,"Знает папу Надин: тот строил ему новый дом.","f"]]},
{id:"howardgirl",n:"Девушка в доме Говарда",fem:1,img:"img/howard_girl11b.webp",role:"Кто она?",stamp:["q","кто?"],ep:11,rel:["howard"],f:[
 [11,"Надин видит её в доме Говарда.","f"],
 [23,"Пришла за Говардом на кладбище и попыталась взять его под руку, но он даже не шевельнулся.","f"]]},
{id:"stevegirl",n:"Сестра Стива",fem:1,img:"img/stevegirl18.webp",role:"Сестра Стива Бейли",ep:18,rel:["suitman"],f:[
 [18,"Подтвердила: Стив погиб не в Старом Сентфоре, а на границе Старого и Нового.","f"],
 [18,"Её запугали двое в пиджаках: человек «Уорлока» и лысый. С тех пор молчит.","f"],
 [18,"Думает, что за всем стоит Говард, и боится прослушки.","v"]]},
{id:"brooks",n:"Мистер Брукс",img:"img/brooks.webp",role:"Папа Руди · психиатр",ep:10,rel:["rudi","father"],f:[
 [10,"Семьи Брукс и Росс дружат.","f"]]},
{id:"owlman",n:[[8,"Сова со свалки"],[15,"Чед"],[17,"Чед Моран"]],img:[[8,"img/owl_man.webp"],[15,"img/owl_man15.webp"]],role:"Из Сов, старший",dead:15,ep:8,rel:["boy","malcolm"],f:[
 [8,"Рассказал о Томе и Малкольме.","f"],
 [10,"После интервью Говарда вызван на допрос вместе с другими Совами по делу Томаса Найтли.","f"],
 [15,"В больнице его оплели лианы морозника, изо рта полезли цветы. Свой же, Сова с мачете, отрубил ему голову.","f"]]},
{id:"owlmachete",n:[[15,"Сова с мачете"],[17,"Гарри Диаз"]],img:"img/owl_machete.webp",role:"Из Сов, нервный, шепелявит, дёргает плечом",ep:15,rel:["owlman"],f:[
 [15,"Отрубил голову Чеду.","f"]]},
{id:"woman",past:16,n:"Женщина у ворот",fem:1,img:"img/woman16.webp",role:"Пахнет нафталином",ep:16,rel:["nadin"],f:[
 [11,"У ворот Говарда повторила слова из сна Надин. Поппи её не видела.","h","","w-woman"],
 [16,"В 1986 году пыталась столкнуть Надин в люк с кипятком. «Он мне сказал».","f"],
 [16,"Миссис Хилл: бродит по улицам не первый год, местные перестали слушать.","f"],
 [19,"Даррен думает, что она может быть путешественницей во времени.","v"]]},
{id:"mrshill",past:16,n:"Миссис Хилл",img:"img/hill16.webp",role:"Хозяйка лавки · 1986",ep:16,rel:["nadin","sarah"],f:[
 [16,"Держит лавку со старыми вещами. Там стоит то же зеркало, что Надин разбила в комиссионке в будущем.","f"]]},
{id:"sarah",past:16,n:"Сара О'Нил",fem:1,img:"img/sara16.webp",role:"Сентфор, 1986",ep:16,rel:["mrshill"],f:[
 [16,"Ровесница Надин, только из 1986-го. Живёт в том самом доме, который Надин нашла заброшенным на вылазке.","f"]]},
{id:"skater86",past:16,n:"Парень со скейтом",img:"img/skater86.webp",role:"Сентфор, 1986",ep:16,rel:["nadin"],f:[
]},
{id:"forestguy",n:[[2,"Парень в шапке"],[23,"Саймон"]],img:[[2,"img/skater.webp"],[8,"img/forest_guy.webp"],[22,"img/simon22.webp"]],role:"Ученик той же школы, скейтер",stamp:["threat","ранен"],stamp2:[9,"dead","пропал",22],dead:22,se:8,ep:2,rel:[],f:[
 [2,"Учится в той же школе, катается на скейте.","f"],
 [8,"Был на вечеринке у свалки.","f"],
 [8,"Видит «его» в каждой тени. Галлюцинации, как от морозника?","q"],
 [8,"Человек в костюме прострелил ему ногу и назвал «объектом».","f"],
 [9,"Домой так и не вернулся, полиция ищет. По ТВ: в ту ночь из леса слышали что-то похожее на выстрел.","f"],
 [22,"Его тело тоже лежит в башне в зарослях морозника, рядом с Малкольмом. Тень ходила в его облике.","f","","w-faces"],
 [23,"Его звали Саймон, он пропал с той самой вечеринки. Люди «Уорлока» подстрелили его и заперли в башне, там он и умер. Надин видит его: «Они заперли меня… А я голоден, очень голоден…»","f","","w-faces"]]},
{id:"suitman",n:[[8,"Человек в костюме"],[18,"Человек «Уорлока»"]],img:"img/suit_man.webp",role:"Вооружён",stamp:["threat","стрелял"],ep:8,rel:[],f:[
 [8,"Ранил парня в лесу и доложил по рации: «Объект у нас». Приказ в ответ: «Обеспечьте возврат в исходную точку. Наблюдение окончено».","f"],
 [8,"Как в прологе: людей отпускают в зону и наблюдают?","q"],
 [17,"Поймал ребят в лесу после вылазки в Старый Сентфор: «Они у меня».","f"],
 [18,"С лысым напарником запугал сестру Стива, чтобы молчала.","f"]]},
{id:"missing",n:"Двое пропавших парней",img:[[5,""],[16,"img/missing16.webp"]],qm:16,role:"Пропали в Старом Сентфоре",stamp:["dead","пропали"],ep:5,rel:["malcolm"],f:[
 [5,"Ушли в Старый Сентфор и не вернулись. Их предупреждали.","f"],
 [8,"Малкольм Браун и Льюис Холт? (имя только при высоком Имидже)","q",16],
 [8,"Про Льюиса Сова говорит: чудной, трусливый, боялся всего.","f"],
 [16,"Один точно Малкольм Браун: Надин узнала его в башне. Второй, рыжий парень из пролога, скорее всего Льюис Холт.","f"]]},
{id:"smb",n:[[3,"Ш.М.Б."],[18,"Шарлотта Мария Боуи"]],img:"",role:[[3,"Автор кассеты 2017 года"],[18,"Мама Даррена · учёная «Уорлока»"]],stamp:["q","кто?"],su:18,stamp2:[18,"dead","умерла"],ep:3,rel:["howard",["darren",18]],f:[
 [3,"Инициалы на кассете 2017 года. На ней башня и люди с автоматами.","f"],
 [3,"Кто это?","q",18],
 [18,"Мама Даррена, учёная «Уорлока». Ей поручили стабилизировать аномалию магнитного поля, а потом потребовали обратного: расшатать поле до предела, чтобы добраться до объекта.","f"],
 [18,"Снимала зону из-за забора и называла башню Обскуром. После отстранения от проекта умерла от аневризмы прямо на работе.","f"],
 [18,"Должна была передать свои записи корпорации, но не отдала.","f"]]}
];
/* обязательный порядок в «Людях»; остальные идут следом в своём порядке */
var ORDER=["nadin","miranda","dex","rudi","poppy","darren","alice","howard","sheriff"];
/* семья Надин стоит вместе, на месте того, кто из неё появился первым */
var FAMILY=["father","mother","brother","grandpa"];
(function(){var pos={}, by={}; P.forEach(function(p,i){pos[p.id]=i; by[p.id]=p});
  function key(p){if(p.after&&by[p.after]) return key(by[p.after])+.5; /* after — стоит сразу за этим героем (Сильвия за Оливией) */
    var i=ORDER.indexOf(p.id); if(i>=0) return i; var f=FAMILY.indexOf(p.id);
    if(f>=0){var first=Math.min.apply(null,FAMILY.filter(function(id){return by[id]}).map(function(id){return 100+by[id].ep*100+pos[id]})); return first+f*.01}
    return 100+p.ep*100+pos[p.id]}
  P.sort(function(a,b){return key(a)-key(b)})})();
var BY={}; P.forEach(function(p){BY[p.id]=p});
var KEY="sentfor_read", read=5, chosen=false;
var LOOKS={nadin:{name:"Надин",def:"ea",opts:[{k:"ea",label:"Восточноазиатская",img:"img/nadin_ea.webp"},{k:"eu",label:"Европейская",img:"img/nadin_eu.webp"},{k:"af",label:"Афроамериканская",img:"img/nadin_af.webp"},{k:"la",label:"Латиноамериканская",img:"img/nadin_la.webp"}]},dex:{name:"Декс",def:"2",opts:[{k:"1",label:"Зачёсанные волосы",img:"img/dex_1.webp"},{k:"2",label:"Растрёпанная чёлка",img:"img/dex_2.webp"}]}};
var LKEY="sentfor_looks", looks={}, lookChosen=false;
try{var lv=JSON.parse(localStorage.getItem(LKEY)||"null"); if(lv&&typeof lv==="object"){looks=lv; lookChosen=true}}catch(e){}
var HAIR=[{k:"blond",label:"Блонд"},{k:"red",label:"Рыжий"},{k:"black",label:"Чёрный"},{k:"brown",label:"Русый"}];
var HAIRDEF={ea:"black",eu:"blond",af:"brown",la:"black"};
/* портреты Надин по сочетанию внешность_волосы; чего нет, берётся базовый портрет внешности */
var NADIN_IMG={}; ["ea","eu","af","la"].forEach(function(e){HAIR.forEach(function(h){NADIN_IMG[e+"_"+h.k]="img/nadin_"+e+"_"+h.k+".webp"})});
/* семья Надин по внешности; чего нет, показываем пустой полароид */
var FAM={jimmy21:{ea:"img/jimmy21.webp",eu:"img/brother_eu.webp",la:"img/brother_la.webp",af:"img/brother_af.webp"},fakejimmy20:{ea:"img/fakejimmy20.webp",eu:"img/fakejimmy20_eu.webp",la:"img/fakejimmy20_la.webp",af:"img/fakejimmy20_af.webp"},grandpa:{ea:"img/grandpa_ea2.webp",eu:"img/grandpa_eu2.webp",la:"img/grandpa_la2.webp",af:"img/grandpa_af2.webp"},chest20:{ea:"img/chest20b_ea.webp",eu:"img/chest20b_eu.webp",af:"img/chest20b_af.webp",la:"img/chest20b_la.webp"},father:{ea:"img/father_ea.webp",la:"img/father_la.webp",eu:"img/father_eu.webp",af:"img/father_af.webp"},brother:{ea:"img/brother_ea.webp",eu:"img/brother_eu.webp",la:"img/brother_la.webp",af:"img/brother_af.webp"},mother:{ea:"img/mother_ea.webp",eu:"img/mother_eu.webp",la:"img/mother_la.webp",af:"img/mother_af.webp"}};
function eth(){return looks.nadin||LOOKS.nadin.def}
function hair(){return looks.nadinHair||HAIRDEF[eth()]}
function lookImg(id){var L=LOOKS[id]; if(!L) return null; var k=looks[id]||L.def; if(id==="nadin"&&NADIN_IMG[k+"_"+hair()]) return NADIN_IMG[k+"_"+hair()]; var o=L.opts.filter(function(x){return x.k===k})[0]||L.opts[0]; return o.img}
function imgOf(p){var wp=window.SFwardPortrait&&SFwardPortrait(p.id); if(wp) return wp; if(FAM[p.id]) return (p.famFrom&&read<p.famFrom)?"":(FAM[p.id][eth()]||""); return lookImg(p.id)||rv(p.img)}
var IMGMAP={"img/dex.webp":"dex","img/nadin.webp":"nadin"};
try{var v=parseInt(localStorage.getItem(KEY),10); if(v>=1){read=Math.min(v,NEP);chosen=true}}catch(e){}
function el(t,c,h){var e=document.createElement(t); if(c) e.className=c; if(h!=null) e.textContent=h; return e}
function lockLabel(ep){return "спойлер · серия "+ep}
window.SF={get read(){return read}, eps:EPS, lock:lockLabel, img:function(src){return IMGMAP[src]?lookImg(IMGMAP[src]):src}, people:function(){return P}, person:function(id){modal(id)}, portraits:function(){people(); if(openId) modal(openId)}, eggTotal:function(){return Object.keys(EGGS).length}};

/* episode bar */
function bar(){
  var box=document.getElementById("ep-btns"); box.innerHTML="";
  for(var i=1;i<=NEP;i++){(function(i){var b=el("button","ep-btn",String(i)); b.type="button"; var t=i<=read?"Серия "+i+": "+EPS[i]:"Серия "+i; b.title=t; b.setAttribute("aria-pressed",String(i===read)); b.setAttribute("aria-label",t); b.onclick=function(){setRead(i)}; box.appendChild(b)})(i)}
  document.getElementById("ep-name").textContent="«"+EPS[read]+"»";
  var nt=document.getElementById("ep-note"); if(nt){nt.hidden=read<=DONE; nt.textContent="улики с "+(DONE+1)+"-й серии ещё собираем"}
  var cur=box.children[read-1]; if(cur&&box.scrollWidth>box.clientWidth) box.scrollLeft=cur.offsetLeft-box.clientWidth/2+cur.offsetWidth/2;
}
function setRead(n){read=n; chosen=true; try{localStorage.setItem(KEY,String(n))}catch(e){} apply(); var g=document.getElementById("ep-gate"); if(!g) return; if(!lookChosen){showLooks()} else g.hidden=true}
function showLooks(){
  var g=document.getElementById("ep-gate"); document.getElementById("ep-step").hidden=true; document.getElementById("look-step").hidden=false; g.hidden=false;
  var box=document.getElementById("look-groups"); box.innerHTML="";
  Object.keys(LOOKS).forEach(function(id){var L=LOOKS[id]; var grp=el("div","look-g"); grp.appendChild(el("h3","",L.name)); var row=el("div","look-row");
    L.opts.forEach(function(o){var b=el("button","look-opt"); b.type="button"; b.setAttribute("aria-pressed",String((looks[id]||L.def)===o.k)); var im=el("img"); im.src=(id==="nadin"&&NADIN_IMG[o.k+"_"+hair()])||o.img; im.alt=L.name+": "+o.label; b.appendChild(im); b.appendChild(el("span","",o.label)); b.onclick=function(){looks[id]=o.k; showLooks()}; row.appendChild(b)});
    grp.appendChild(row);
    if(id==="nadin"){grp.appendChild(el("h4","look-sub","Цвет волос")); var hr=el("div","chips"); HAIR.forEach(function(h){var b=el("button","chip-btn",h.label); b.type="button"; b.setAttribute("aria-pressed",String(hair()===h.k)); b.onclick=function(){looks.nadinHair=h.k; showLooks()}; hr.appendChild(b)}); grp.appendChild(hr)}
    box.appendChild(grp)});
  document.getElementById("look-done").focus({preventScroll:true});
}
document.getElementById("look-done").onclick=function(){Object.keys(LOOKS).forEach(function(id){if(!looks[id]) looks[id]=LOOKS[id].def}); if(!looks.nadinHair) looks.nadinHair=hair(); lookChosen=true; try{localStorage.setItem(LKEY,JSON.stringify(looks))}catch(e){} document.getElementById("ep-gate").hidden=true; document.getElementById("ep-step").hidden=false; document.getElementById("look-step").hidden=true; apply()};
document.getElementById("look-open").onclick=showLooks;
function famImgs(){document.querySelectorAll("img[data-fam]").forEach(function(i){var src=(FAM[i.getAttribute("data-fam")]||{})[eth()]; if(src){i.src=src; i.hidden=false} else i.hidden=true})}
var TLKEY="sentfor_tl", tlMode="ep", EGKEY="sentfor_eggs_v2", eggs={};
try{tlMode=localStorage.getItem(TLKEY)||"ep"}catch(e){}
try{eggs=JSON.parse(localStorage.getItem(EGKEY)||"{}")||{}}catch(e){eggs={}}
if(TEST) try{var RE=(location.search.match(/[?&]reegg=([\w,]+)/)||[])[1]; if(RE){var RK=RE==="new"?Object.keys(EGGS).filter(function(k){return EGGS[k].new}):RE.split(",");
  RK.forEach(function(k){localStorage.setItem("sentfor_reegg_"+k,"1"); delete eggs[k]}); localStorage.setItem(EGKEY,JSON.stringify(eggs))}}catch(e){}
window.SFeggGot=function(k){try{if(localStorage.getItem("sentfor_reegg_"+k)) return false}catch(e){} return !!eggs[k]};
function rv(x){return Array.isArray(x)?ver(x):x}
function ver(a){var r=a[0][1]; a.forEach(function(v){if(v[0]<=read) r=v[1]}); return r}
function timeline(){
  var box=document.getElementById("tl"); if(!box) return; box.innerHTML="";
  var mb=document.getElementById("tl-mode"); mb.innerHTML="";
  [["ep","По сериям"],["real","Как было на самом деле"]].forEach(function(m){var b=el("button","chip-btn",m[1]); b.type="button"; b.setAttribute("aria-pressed",String(tlMode===m[0])); b.onclick=function(){tlMode=m[0]; try{localStorage.setItem(TLKEY,tlMode)}catch(e){} timeline(); famImgs()}; mb.appendChild(b)});
  document.getElementById("tl-note").textContent=tlMode==="ep"?"Так, как всё узнавала Надин, серия за серией.":"Те же события, но в том порядке, в каком они на самом деле произошли.";
  var vis=TL.filter(function(e){return e.ep<=read});
  var real=vis.slice().sort(function(a,b){return a.o-b.o});
  var list=tlMode==="ep"?vis.slice().sort(function(a,b){return a.ep-b.ep||a.o-b.o}):real;
  var lastEp=0;
  list.forEach(function(e){
    if(tlMode==="ep"&&e.ep!==lastEp){lastEp=e.ep; var c=el("div","ep-card"); c.appendChild(el("span","num","Серия "+e.ep)); c.appendChild(el("h3","",EPS[e.ep])); if(EPA[e.ep]) c.appendChild(el("p","",EPA[e.ep])); box.appendChild(c)}
    var a=el("article","ev"+(e.hot?" hot":"")); if(tlMode==="real") a.appendChild(el("span","n",String(real.indexOf(e)+1).padStart(2,"0"))); a.appendChild(el("span","when",ver(e.when)));
    if(e.img){var im=el("img"); im.loading="lazy"; im.src=e.img; im.alt=e.alt||"";  if(e.fam) im.setAttribute("data-fam",e.fam); a.appendChild(im)}
    a.appendChild(el("p","",ver(e.txt)));
    if(e.egg){var g=EGGS[e.egg], b=el("button","egg"+(eggs[e.egg]?" found":""),g.text); b.type="button"; b.setAttribute("aria-label","Что-то нацарапано на стене"); b.onclick=function(){findEgg(e.egg)}; a.appendChild(b)}
    box.appendChild(a)});
  if(read<NEP){var n=el("div","ep-card next"); n.appendChild(el("span","num","Серия "+(read+1)+" и дальше")); n.appendChild(el("h3","","Ещё не прочитано")); n.appendChild(el("p","","События появятся здесь, когда отметишь серию сверху.")); box.appendChild(n)}
}
document.querySelectorAll("button.egg[data-egg]").forEach(function(b){b.onclick=function(){findEgg(b.getAttribute("data-egg"))}});
function eggsUI(){
  document.querySelectorAll("button.egg[data-egg]").forEach(function(b){b.classList.toggle("found",!!eggs[b.getAttribute("data-egg")])});
  var av=eggAvail(), tot=av.length, got=av.filter(function(k){return eggs[k]}).length;
  var m=document.getElementById("egg-meter"); if(m){m.querySelector("b").textContent=got+" / "+tot; var dots=m.querySelector(".em-dots"); dots.innerHTML=""; av.filter(function(k){return eggs[k]}).concat(av.filter(function(k){return !eggs[k]})).forEach(function(k){var d=el("i",eggs[k]?"on":""); dots.appendChild(d)}); m.setAttribute("aria-label","Пасхалки: найдено "+got+" из "+tot)}
  var lst=document.getElementById("egg-list"); if(lst){lst.innerHTML=""; av.forEach(function(k){var g=EGGS[k], li=el("li",eggs[k]?"got":""); li.appendChild(el("b","",eggs[k]?g.title:"???")); li.appendChild(el("span","",eggs[k]?g.msg:g.hint)); if(eggs[k]&&g.link){var a=el("a","egg-link","▶ Слушать"); a.href=g.link; a.target="_blank"; a.rel="noopener"; li.appendChild(a)} lst.appendChild(li)});
    var nyOn=document.documentElement.classList.contains("sf-ny"), more=Object.keys(EGGS).filter(function(k){return (EGGS[k].ep||1)>read&&(!EGGS[k].test||TEST)&&(!EGGS[k].ny||nyOn)}).length; var mm=document.getElementById("egg-more"); if(mm){mm.hidden=more<=0; mm.textContent="Ещё "+more+" откроются в следующих сериях."}}
  var rs=document.getElementById("egg-reset"); if(rs){rs.hidden=!Object.keys(eggs).length; rs.classList.remove("sure"); rs.textContent="Сбросить находки"}
  var c=document.getElementById("egg-count"); if(c) c.innerHTML="Пасхалок найдено: <b>"+got+"</b> из "+tot;
  document.querySelectorAll("[data-egg-card]").forEach(function(d){d.classList.toggle("found",!!eggs[d.getAttribute("data-egg-card")])});
}
(function(){var rs=document.getElementById("egg-reset"); if(!rs) return;
  rs.addEventListener("click",function(e){e.stopPropagation(); if(!rs.classList.contains("sure")){rs.classList.add("sure"); rs.textContent="Точно? Нажми ещё раз"; return}
    eggs={}; try{localStorage.removeItem(EGKEY); localStorage.removeItem("sentfor_unk")}catch(x){} eggsUI()})})();
function eggAvail(){var ny=document.documentElement.classList.contains("sf-ny"); return Object.keys(EGGS).filter(function(k){return (EGGS[k].ep||1)<=read&&(!EGGS[k].until||read<EGGS[k].until)&&(!EGGS[k].ny||ny||eggs[k])&&(!EGGS[k].test||TEST)})}
function findEgg(k){
  if(!EGGS[k]) return; try{localStorage.removeItem("sentfor_reegg_"+k)}catch(e){}
  if(document.querySelector(".toast")){setTimeout(function(){findEgg(k)},1500); return}
  var first=!eggs[k]; eggs[k]=1; try{localStorage.setItem(EGKEY,JSON.stringify(eggs))}catch(e){}
  eggsUI();
  var av=eggAvail(), got=av.filter(function(x){return eggs[x]}).length;
  var t=el("div","toast"); t.setAttribute("role","status"); t.appendChild(el("b","",first?"Пасхалка разблокирована!":EGGS[k].title));
  if(first) t.appendChild(el("span","toast-egg",EGGS[k].title));
  t.appendChild(document.createTextNode(EGGS[k].msg)); t.appendChild(el("span","toast-cnt","Пасхалок найдено: "+got+" из "+av.length));
  document.body.appendChild(t); setTimeout(function(){t.remove()},first?5200:4200);
  var m=document.getElementById("egg-meter"); if(first&&m){m.classList.remove("ping"); void m.offsetWidth; m.classList.add("ping")}
}

function versions(){
  var thS=document.getElementById("tab-theories"); if(thS) thS.classList.toggle("th-locked",read<19);
  document.querySelectorAll("[data-from],[data-until]").forEach(function(e){var f=e.getAttribute("data-from"), u=e.getAttribute("data-until"); e.classList.toggle("off",(f!==null&&+f>read)||(u!==null&&+u<=read))});
  document.querySelectorAll("[data-solved]").forEach(function(e){var m=+e.getAttribute("data-solved"), ok=m<=read; e.classList.toggle("solved",ok); var t=e.querySelector(".solved-tag"); if(ok&&!t){t=el("span","solved-tag","раскрыто · с."+m); e.insertBefore(t,e.firstChild)} else if(!ok&&t) t.remove();
  });
  document.querySelectorAll(".stickies li").forEach(function(e){var ok=e.classList.contains("solved"), has=[].some.call(e.querySelectorAll(".lead,.ans"),function(x){return !x.classList.contains("off")});
    var lbl=ok?"показать ответ":"подсказки", mb=e.querySelector(".q-more");
    if(!has){if(mb) mb.remove(); e.classList.remove("open"); return}
    if(!mb){mb=el("button","q-more",lbl); mb.type="button"; mb.setAttribute("aria-expanded","false"); mb.onclick=function(){var o=e.classList.toggle("open"); mb.setAttribute("aria-expanded",String(o)); mb.textContent=o?"свернуть":mb.getAttribute("data-l")}; e.appendChild(mb)}
    mb.setAttribute("data-l",lbl); if(!e.classList.contains("open")) mb.textContent=lbl;
  });
}
function apply(){ try{document.dispatchEvent(new Event("sf:read"))}catch(e){} timeline(); eggsUI(); famImgs(); var ln=document.getElementById("lb-nadin"), ld=document.getElementById("lb-dex"); if(ln) ln.src=lookImg("nadin"); if(ld) ld.src=lookImg("dex");
  bar();
  document.querySelectorAll("[data-ep]").forEach(function(e){var ep=+e.getAttribute("data-ep"); var l=ep>read; e.classList.toggle("locked",l); if(l) e.setAttribute("data-lock",lockLabel(ep)); else e.removeAttribute("data-lock"); e.setAttribute("aria-hidden",l?"true":"false")});
  versions(); people(); if(window.SFvibe) window.SFvibe(); if(window.SFmx) window.SFmx(); if(window.SFtapeMarks) window.SFtapeMarks(); if(window.SFcork) window.SFcork(); if(openId) modal(openId);
}

/* people grid */
function people(){
  var g0=document.getElementById("people"), gp=document.getElementById("people-past"), pw=document.getElementById("past-wrap"); g0.innerHTML=""; if(gp) gp.innerHTML="";
  var anyPast=false;
  P.forEach(function(p,i){
    var isPast=p.past&&read>=p.past; var g=(isPast&&gp)?gp:g0; if(p.past&&p.ep>read&&p.ep>=p.past) return; if(isPast) anyPast=true;
    var locked=p.ep>read;
    var b=el("button","person"+(locked?" plocked":"")); b.type="button"; b.setAttribute("data-id",p.id);
    var fig=el("figure","pol");
    if(imgOf(p)&&!locked){var im=el("img"); im.loading="lazy"; im.src=imgOf(p); im.alt=rv(p.n);  fig.appendChild(im)} else {var bl=(!locked&&FAM[p.id])?el("div","blank fam",""):el("div","blank",locked?"✕":"?"); bl.setAttribute("aria-hidden","true"); fig.appendChild(bl)}
    if(p.dead&&!locked&&read>=p.dead){fig.appendChild(el("span","stamp dead","мёртв"))} else if(p.stamp&&!locked&&(p.se||p.ep)<=read&&!(p.su&&read>=p.su)){fig.appendChild(el("span","stamp "+p.stamp[0],p.stamp[1]))}
    if(p.stamp2&&!locked&&p.stamp2[0]<=read&&!(p.stamp2[3]&&read>=p.stamp2[3])){fig.appendChild(el("span","stamp s2 "+p.stamp2[1],p.stamp2[2]))}
    if(p.qm&&!locked&&read>=p.qm) fig.appendChild(el("span","qmark","?"));
    fig.appendChild(el("figcaption","",locked?"???":rv(p.n)));
    b.appendChild(fig);
    var known=p.f.filter(function(x){return x[0]<=read}).length;
    b.appendChild(el("span","pmeta",locked?("появится в серии "+p.ep):(rv(p.role)+" · фактов: "+known+(known<p.f.length?" + спойлеры":""))));
    if(locked){b.disabled=true; b.setAttribute("aria-label","Скрыто до серии "+p.ep)} else b.onclick=function(){modal(p.id)};
    g.appendChild(b);
  });
  if(pw) pw.hidden=!anyPast;
  var ph=document.getElementById("present-h"); if(ph) ph.hidden=!anyPast;
}

/* modal */
var openId=null, lastFocus=null, revealed={};
var oliN=0;
function modal(id){
  var p=BY[id]; if(!p) return; openId=id;
  var m=document.getElementById("pmodal"), c=document.getElementById("pm-body");
  if(m.hidden) lastFocus=document.activeElement;
  c.innerHTML="";
  var top=el("div","pm-top");
  var fig=el("figure","pol pm-pol"); if(imgOf(p)){var im=el("img"); im.src=imgOf(p); im.alt=rv(p.n); fig.appendChild(im); if(p.qm&&read>=p.qm){var qq=el("span","qmark","?"); qq.style.fontSize="70px"; fig.appendChild(qq)}} else {var bl=FAM[p.id]?el("div","blank fam",""):el("div","blank","?"); fig.appendChild(bl)}
  if(p.dead&&read>=p.dead) fig.appendChild(el("span","stamp dead","мёртв")); else if(p.stamp&&(p.se||p.ep)<=read&&!(p.su&&read>=p.su)) fig.appendChild(el("span","stamp "+p.stamp[0],p.stamp[1]));
  if(p.stamp2&&p.stamp2[0]<=read&&!(p.stamp2[3]&&read>=p.stamp2[3])) fig.appendChild(el("span","stamp s2 "+p.stamp2[1],p.stamp2[2]));
  if(id==="olivia"&&read>=21&&BY.sylvia&&fig.querySelector("img")){oliN++; if(oliN===1){var oim=fig.querySelector("img"), real=oim.src; oim.src=imgOf(BY.sylvia); fig.classList.add("pm-twin");
    fig.onclick=function(){if(!fig.classList.contains("pm-twin")) return; fig.classList.remove("pm-twin"); fig.classList.add("pm-flick"); setTimeout(function(){oim.src=real},180); setTimeout(function(){fig.classList.remove("pm-flick"); if(window.SFegg) SFegg("sestra")},700)}}}
  top.appendChild(fig);
  var hd=el("div","pm-hd"); var h=el("h3","pm-name",rv(p.n)); h.id="pm-title"; hd.appendChild(h); hd.appendChild(el("p","pm-role",rv(p.role))); hd.appendChild(el("p","pm-first","Впервые: серия "+p.ep+" «"+EPS[p.ep]+"»"));
  top.appendChild(hd); c.appendChild(top);
  var list=el("ol","pm-facts");
  p.f.forEach(function(x,k){
    if(x[3]&&read>=x[3]) return;
    var li=el("li","pm-fact"+(x[2]?" k-"+x[2]:"")); var key=id+":"+k; var lk=x[0]>read&&!revealed[key];
    var hdr=el("span","pm-ep","С."+x[0]); if(x[2]&&TAG[x[2]]){hdr.appendChild(el("span","pm-tag t-"+x[2],(x[2]==="v"&&p.fem)?"её версия":TAG[x[2]]))} li.appendChild(hdr);
    var t=el("span","pm-text",x[1]); li.appendChild(t);
    if(x[4]&&!lk){var jl=el("a","jump pm-jump","Необъяснимое →"); jl.href="#"+x[4]; jl.setAttribute("data-jump",x[4]); li.appendChild(jl)}
    if(lk){li.classList.add("flocked"); var r=el("button","pm-reveal","Спойлер из серии "+x[0]+". Показать"); r.type="button"; r.onclick=function(){revealed[key]=true; li.classList.remove("flocked"); r.remove();
      if(x[4]){var jl2=el("a","jump pm-jump","Необъяснимое →"); jl2.href="#"+x[4]; jl2.setAttribute("data-jump",x[4]); li.appendChild(jl2)}
      li.tabIndex=-1; try{li.focus({preventScroll:true})}catch(e){}}; li.appendChild(r)}
    list.appendChild(li);
  });
  if(p.f.length){c.appendChild(el("h4","pm-sub","Что известно по сериям")); c.appendChild(list);}
  if(p.tg){var tg=el("div","pm-tg"); tg.appendChild(el("h4","pm-sub","Её Телеграм-канал")); tg.appendChild(el("p","pm-tg-intro",p.tg.intro));
    var pb=el("button","pm-phone-btn"); pb.type="button"; pb.innerHTML='<span class="ic">📱</span><span><b>Телефон Сидни</b><i>17 постов · 7–20 марта</i></span>'; pb.onclick=function(){if(window.SFphone) window.SFphone()}; tg.appendChild(pb);
    var a=el("a","pm-tg-link","Открыть настоящий канал →"); a.href=p.tg.url; a.target="_blank"; a.rel="noopener"; tg.appendChild(a); c.appendChild(tg)}
  if(p.egg&&p.egg[0]<=read&&EGGS[p.egg[1]]){var eg=el("button","egg pm-egg",EGGS[p.egg[1]].text); eg.type="button"; eg.setAttribute("aria-label","Что-то написано на краю досье"); eg.onclick=function(){findEgg(p.egg[1])}; c.appendChild(eg)}
  var rel=p.rel.map(function(r){var id2=Array.isArray(r)?r[0]:r, e2=Array.isArray(r)?r[1]:0, o=BY[id2]; return o&&o.ep<=read&&e2<=read?o:null}).filter(Boolean);
  if(false&&rel.length){c.appendChild(el("h4","pm-sub","Связан с")); var rb=el("div","pm-rel"); rel.forEach(function(r){var b=el("button","chip-btn",rv(r.n)); b.type="button"; b.onclick=function(){modal(r.id)}; rb.appendChild(b)}); c.appendChild(rb)}
  if(window.SFdossierHook) try{SFdossierHook(id,c)}catch(e){}
  m.hidden=false; document.body.classList.add("noscroll");
  document.getElementById("pm-close").focus();
}
window.SFclose=function(){if(openId) close()};
function close(){var m=document.getElementById("pmodal"); m.hidden=true; document.body.classList.remove("pm-top"); openId=null; document.body.classList.remove("noscroll"); if(lastFocus&&lastFocus.focus) lastFocus.focus()}
document.getElementById("pm-close").onclick=close;
document.getElementById("pmodal").addEventListener("click",function(e){if(e.target.id==="pmodal") close()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&openId) close()});

/* first visit gate */
var gate=document.getElementById("ep-gate");
if(!chosen){
  var gb=document.getElementById("gate-btns");
  for(var i=1;i<=NEP;i++){(function(i){var b=el("button","gate-btn",""); b.type="button"; b.setAttribute("aria-label","Серия "+i); b.appendChild(el("b","",String(i))); var t=el("span","",EPS[i]); t.setAttribute("aria-hidden","true"); b.appendChild(t); b.onclick=function(){setRead(i)}; gb.appendChild(b)})(i)}
  gate.hidden=false;
}

/* tabs */
(function(){var TK="sentfor_tab", cur="people"; try{cur=localStorage.getItem(TK)||"people"}catch(e){}
  var btns=[].slice.call(document.querySelectorAll(".tab")), secs=[].slice.call(document.querySelectorAll("section[data-tab]"));
  var keep=null; if(!secs.some(function(x){return x.getAttribute("data-tab")===cur})){keep=cur; cur="people"} /* вкладку карты создаёт map.js позже — запомненную не затираем */
  function show(k,scroll){cur=k; try{if(keep&&!scroll){} else localStorage.setItem(TK,k); keep=null}catch(e){} document.body.classList.toggle("tab-ts1",k==="ts1");
    secs.forEach(function(x){x.hidden=x.getAttribute("data-tab")!==k});
    btns.forEach(function(b){var on=b.getAttribute("data-tab")===k; b.setAttribute("aria-selected",String(on)); b.tabIndex=on?0:-1; if(on&&b.scrollIntoView) b.parentNode.scrollLeft=b.offsetLeft-b.parentNode.clientWidth/2+b.offsetWidth/2});
    if(k==="threads"&&window.SFcork) setTimeout(window.SFcork,0);
    if(scroll){var bar=document.querySelector(".epbar"), sec=document.getElementById("tab-"+k); var vis=bar.offsetHeight-(parseFloat(bar.style.getPropertyValue("--epc"))||0); /* на телефоне видна только строка вкладок */ var top=sec.getBoundingClientRect().top+scrollY-vis-16; if(scrollY>top) window.scrollTo({top:top})}}
  btns.forEach(function(b,i){b.onclick=function(){show(b.getAttribute("data-tab"),true)}; b.onkeydown=function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0; if(d){var n=btns[(i+d+btns.length)%btns.length]; n.focus(); n.click()}}});
  show(cur,false); var t0=document.getElementById("tab0"); if(t0) t0.remove();
})();

/* для доски следователя (js/inv.js): герои, открытые до выбранной серии */
window.SFinvPeople=function(){
  function nm(v){if(!Array.isArray(v)) return v; var o=v[0][1]; v.forEach(function(x){if(x[0]<=read) o=x[1]}); return o}
  return P.filter(function(p){return p.ep<=read}).map(function(p){return {ref:"p:"+p.id,src:imgOf(p)||"",label:nm(p.n),ep:p.ep}})};
window.SFdossier=function(id){if(BY[id]) modal(id)};
window.SFapply=apply; window.SFegg=findEgg; window.SFeggsUI=function(){eggsUI()};
apply();
})();
