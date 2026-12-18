import rawUnits from './parsedTextbook.json';
import { Story, TransformTask, TrueFalseItem } from '../types/reading';

interface RawUnit {
  id: string;
  sem: 'V' | 'VI' | 'VIII';
  title: string;
  author: string;
  topic: string;
  paragraphs: string[];
  notes: string[];
  questions: string[];
  discuss: string[];
  trueFalse: string[];
}

const UNIT_VOCAB: Record<string, string[]> = {
  'unit-01': ['sorter', 'envelope', 'jealousy', 'dismissed', 'unemployed', 'departure'],
  'unit-02': ['engineer', 'calculations', 'agreeable', 'mastered', 'bluff'],
  'unit-03': ['hospitality', 'application', 'earnestness', 'discharge'],
  'unit-04': ['merchant', 'discipline', 'confinement', 'motionless'],
  'unit-05': ['burglar', 'vault', 'honest', 'warden', 'amazement'],
  'unit-06': ['operator', 'unmarried', 'snatch', 'silence'],
  'unit-07': ['stepmother', 'resentful', 'exaggerate', 'consolation'],
  'unit-08': ['beard', 'whiskers', 'shyness', 'psychology'],
  'unit-09': ['painter', 'fence', 'sculptor', 'exhibit'],
  'unit-10': ['studio', 'dealer', 'gallery', 'laughter'],
  'unit-11': ['drunkard', 'commotion', 'bitterness', 'rescue'],
  'unit-12': ['hospitable', 'diamond', 'embarrassment', 'vanished'],
  'unit-13': ['portrait', 'resemblance', 'statuettes', 'prosecute'],
  'unit-14': ['proprietor', 'canaries', 'doves', 'perplexed'],
  'unit-15': ['blackout', 'accountant', 'guitar', 'antenna'],
  'unit-16': ['autograph', 'novelist', 'manuscripts', 'indifference'],
  'unit-17': ['verger', 'vicar', 'resignation', 'invest'],
  'unit-18': ['courtship', 'stipulation', 'gallant', 'conventional'],
  'unit-19': ['planters', 'widow', 'footprints', 'suspicion'],
  'unit-20': ['fables', 'grasshopper', 'industrious', 'blackmail'],
  'unit-21': ['infirmary', 'livelihood', 'indisposition', 'recollection'],
  'unit-22': ['pathos', 'broker', 'peevish', 'patience'],
  'unit-23': ['cabin', 'intolerable', 'pearls', 'imitation'],
  'unit-24': ['medicine', 'transactions', 'landscape', 'deception'],
  'unit-25': ['safari', 'embezzlement', 'conscience', 'coincidence'],
  'part2-rikki': ['mongoose', 'curiosity', 'veranda', 'paralyzed'],
  'part2-fisherman': ['mermaid', 'ivory', 'soul', 'bridegroom'],
  'part2-blue-jar': ['mystery', 'evidence', 'hallucination', 'porcelain'],
  'part2-geryon': ['sect', 'sanctuary', 'warrant', 'syringe'],
  'part2-blue-lenses': ['bandages', 'surgeon', 'lenses', 'sacrifice'],
  'part2-last-inch': ['sharks', 'aqualung', 'throttle', 'horizon'],
};

const UNIT_TRANSFORMS: Record<string, TransformTask> = {
  'unit-01': {
    sentence: 'Ainsley — пошта сұрыптаушысы',
    method: 'transcription',
    hint: 'Жалқы есімді транскрипциялау + қызмет атауы',
  },
  'unit-02': {
    sentence: 'Richards used ambition to impress directors.',
    method: 'word-order',
    hint: 'Қазақ тілінде баяндауыш сөйлем соңында орналасады',
  },
  'unit-03': {
    sentence: 'Their hospitality was of utmost importance to me.',
    method: 'word-order',
    hint: 'Ағылшын бейтарап тіркесін қазақ синтаксисіне бейімдеу',
  },
  'unit-04': {
    sentence: 'Zabinski was Alec’s cross.',
    method: 'explicatory',
    hint: '«Cross» (машақат/бас ауруы) сөзін мағыналық түсіндірмемен аудару',
  },
  'unit-05': {
    sentence: 'Jimmy Valentine — Джимми Валентин',
    method: 'transcription',
    hint: 'Ағылшын жалқы есімдерін қазақ орфографиясына түсіру',
  },
  'unit-06': {
    sentence: 'They stood in silence.',
    method: 'calque',
    hint: 'Тұрақты тіркестің тікелей баламасы — үнсіз тұрды',
  },
  'unit-07': {
    sentence: 'She wanted to win a badge of honour.',
    method: 'calque',
    hint: '«Құрмет белгісі» — сөзбе-сөз калькалық балама',
  },
  'unit-08': {
    sentence: 'human defence mechanisms — адамның қорғаныс тетіктері',
    method: 'calque',
    hint: 'Психологиялық терминді калька тәсілімен аудару',
  },
  'unit-09': {
    sentence: 'Monsieur Roland / Lautisse — Месье Ролан / Лотисс',
    method: 'transcription',
    hint: 'Француз-ағылшын есімдерін дыбыстық транскрипциямен беру',
  },
  'unit-10': {
    sentence: 'Bill had a one-man show.',
    method: 'explicatory',
    hint: '«One-man show» терминін «жеке көрме» деп мағыналық ашу',
  },
  'unit-11': {
    sentence: 'The boy kept squeezing politely out of his way.',
    method: 'word-order',
    hint: 'Іс-қимыл мен пысықтауыштардың орнын қазақ тіліне сай өзгерту',
  },
  'unit-12': {
    sentence: 'He bowed towards the princess.',
    method: 'explicatory',
    hint: 'Әлеуметтік-мәдени ишараны толық жеткізу',
  },
  'unit-13': {
    sentence: 'the Warbeck Titian — Уорбек топтамасындағы Тициан картинасы',
    method: 'explicatory',
    hint: 'Эллипсисті толықтырып түсіндірме аударма жасау',
  },
  'unit-14': {
    sentence: 'At hard labour — ауыр түзеу еңбегінде',
    method: 'explicatory',
    hint: 'Құқықтық реалияны қазақша мағынасымен ашу',
  },
  'unit-15': {
    sentence: 'The TV Blackout — телехабардың тоқтап қалуы',
    method: 'explicatory',
    hint: '«Blackout» ұғымын контекстке сай түсіндіріп аудару',
  },
  'unit-16': {
    sentence: 'a best-selling novelist — бестселлер авторы (танымал жазушы)',
    method: 'transcription',
    hint: '«Бестселлер» сөзін транскрипция/транслитерация арқылы беру',
  },
  'unit-17': {
    sentence: 'verger — шіркеу қызметкері (қауымдастық шырақшысы)',
    method: 'explicatory',
    hint: 'Мәдени реалияны түсіндіріп аудару',
  },
  'unit-18': {
    sentence: 'One is a sahib — сахиб (мырза) дәрежесіндегі адам',
    method: 'transcription',
    hint: 'Үнді-ағылшын реалиясын транскрипциямен сақтау',
  },
  'unit-19': {
    sentence: 'Footprints in the Jungle — Джунглидегі аяқ іздері',
    method: 'calque',
    hint: 'Атауды тікелей лексикалық сәйкестікпен аудару',
  },
  'unit-20': {
    sentence: 'every family has a black sheep — әр әулеттің бір тентегі бар',
    method: 'explicatory',
    hint: 'Идиоманы сөзбе-сөз емес, қазақша баламалы мағынамен беру',
  },
  'unit-21': {
    sentence: 'to keep body and soul together — жан бағу, күн көру',
    method: 'explicatory',
    hint: 'Тұрақты тіркесті бейнелі мағынасы арқылы аудару',
  },
  'unit-22': {
    sentence: 'There are limits to human patience.',
    method: 'word-order',
    hint: 'Бар болу құрылымын қазақ тілінің сөз тәртібіне көшіру',
  },
  'unit-23': {
    sentence: 'Mr. Know-All — Бәрінбілгіш мырза',
    method: 'calque',
    hint: 'Біріккен лақап есімді сөзжасамдық калькамен аудару',
  },
  'unit-24': {
    sentence: "Art for Heart's Sake — Жан рақаты үшін өнер",
    method: 'explicatory',
    hint: '«Art for art’s sake» аллюзиясын сөз ойынын сақтай отырып аудару',
  },
  'unit-25': {
    sentence: 'Wager with Destiny — Тағдырмен бәстесу',
    method: 'calque',
    hint: 'Тура мағыналық сәйкестікпен калька жасау',
  },
  'part2-rikki': {
    sentence: 'Rikki-Tikki-Tavi — Рикки-Тикки-Тави',
    method: 'transcription',
    hint: 'Ономатопоэтикалық жалқы есімді транскрипциялау',
  },
  'part2-fisherman': {
    sentence: 'Her body was as white as ivory.',
    method: 'calque',
    hint: 'Тұрақты көркем теңеуді калька түрінде жеткізу',
  },
  'part2-blue-jar': {
    sentence: 'the blue jar — көк құмыра',
    method: 'calque',
    hint: 'Тікелей лексикалық сәйкестік',
  },
  'part2-geryon': {
    sentence: 'The Flock of Geryon — Герионның отары',
    method: 'transcription',
    hint: 'Мифологиялық жалқы есімді (Geryon) транскрипциялау',
  },
  'part2-blue-lenses': {
    sentence: 'You will see more clearly than ever before.',
    method: 'word-order',
    hint: 'Салыстырмалы құрылым мен етістікті соңына орналастыру',
  },
  'part2-last-inch': {
    sentence: 'It is the last inch that is important.',
    method: 'word-order',
    hint: 'Эмфатикалық «It is... that» құрылымын қазақша интонацияға бейімдеу',
  },
};

const UNIT_TF: Record<string, TrueFalseItem[]> = {
  'unit-01': [
    { id: 'u1-tf1', statement: 'Ainsley read Dicky’s letters before throwing them into the fire.', answer: false, explanation: 'Жалған: Ол алғашқы хатты оқымастан отқа тастады.' },
    { id: 'u1-tf2', statement: 'Adela often gave reason for jealousy.', answer: false, explanation: 'Жалған: Ол өте адал жар және жақсы ана болды.' },
    { id: 'u1-tf3', statement: 'The postmaster dismissed Ainsley after seeing him climb out of a window.', answer: true, explanation: 'Шын: Пошта бастығы оны терезеден шығып бара жатқанда көріп, жұмыстан шығарды.' },
    { id: 'u1-tf4', statement: 'Uncle Tom changed his will because Adela never answered his two letters.', answer: true, explanation: 'Шын: Адела жауап жазбағандықтан, Том ағай мұрасын ауруханаларға қалдырды.' },
  ],
  'unit-02': [
    { id: 'u2-tf1', statement: 'Richards was skilled at using a slide rule and arithmetic.', answer: false, explanation: 'Жалған: Ол логарифмдік сызғышты қолдана алмайтын.' },
    { id: 'u2-tf2', statement: 'Richards confidently improvised answers to Mr. Prosset’s questions.', answer: true, explanation: 'Шын: Ол Проссеттің сұрақтарына еш мүдірмей жауап берді.' },
    { id: 'u2-tf3', statement: 'Richards eventually became vice-president and director of Panamerica Steel.', answer: true, explanation: 'Шын: Ол кейін компанияның вице-президенті болды.' },
  ],
  'unit-03': [
    { id: 'u3-tf1', statement: 'The narrator had plenty of money when he arrived in Boston.', answer: false, explanation: 'Жалған: Оның қалтасында небәрі 6 доллары ғана болды.' },
    { id: 'u3-tf2', statement: 'He learned to ride a bicycle in a couple of hours in order to teach beginners.', answer: true, explanation: 'Шын: Ол бірнеше сағат ішінде өзі үйреніп алып, басқаларды оқыта бастады.' },
  ],
  'unit-04': [
    { id: 'u4-tf1', statement: 'Zabinski had previous experience as a semiprofessional boxer.', answer: true, explanation: 'Шын: Забинский жартылай кәсіби боксшы болып шықты.' },
    { id: 'u4-tf2', statement: 'Lieutenant Barr won the match fairly without any hidden weight.', answer: false, explanation: 'Жалған: Барр қолғабының ішіне 10 центтік тиындар бумасын салып алған.' },
  ],
  'unit-05': [
    { id: 'u5-tf1', statement: 'Jimmy Valentine opened a shoe-store in Elmore under the name Ralph Spencer.', answer: true, explanation: 'Шын: Ол Ральф Спенсер деген атпен аяқ киім дүкенін ашты.' },
    { id: 'u5-tf2', statement: 'Detective Ben Price arrested Jimmy right after the child was rescued.', answer: false, explanation: 'Жалған: Бен Прайс оны танымағандай кейіп танытып кетіп қалды.' },
  ],
  'unit-06': [
    { id: 'u6-tf1', statement: 'Guy and Ralph originally intended to play a joke on Ray Buffin.', answer: true, explanation: 'Шын: Олар Рэйге әзіл жасап, аноним хат жіберуді ойластырған.' },
    { id: 'u6-tf2', statement: 'Grace had never met Ray before writing the letter.', answer: false, explanation: 'Жалған: Олар жас кездерінде таныс болған, Рэй оған үйленгісі келген.' },
  ],
  'unit-07': [
    { id: 'u7-tf1', statement: 'Fran won the badge of honour at summer camp by telling no untruths.', answer: true, explanation: 'Шын: Ол жаз бойы шындықты айтып, құрмет белгісін жеңіп алды.' },
    { id: 'u7-tf2', statement: 'Her stepmother immediately believed Fran and gave her the pony.', answer: false, explanation: 'Жалған: Өгей шешесі сенбей, Фрэн белгіні бақшаға көміп тастады.' },
  ],
  'unit-08': [
    { id: 'u8-tf1', statement: 'The bearded stranger grew a beard because he had fought in the war.', answer: false, explanation: 'Жалған: Ол ұялшақтығын жеңу үшін психологиялық тәжірибе ретінде өсірген.' },
    { id: 'u8-tf2', statement: 'He watched his dinner partner’s eyes to tell if food landed on his beard.', answer: true, explanation: 'Шын: Ол қарсы отырған адамның көзқарасына қарап біліп отырған.' },
  ],
  'unit-09': [
    { id: 'u9-tf1', statement: 'Lautisse painted the author’s vegetable garden fence white.', answer: true, explanation: 'Шын: Ол таңғы асқа да қарамай, бақша қоршауын ақ бояумен бояды.' },
    { id: 'u9-tf2', statement: 'The author sold all 30 sections of the fence to the museum.', answer: false, explanation: 'Жалған: Ол 29 бөлігін сатып, 30-шысын қонақ бөлмесіне іліп қойды.' },
  ],
  'unit-10': [
    { id: 'u10-tf1', statement: 'Garrad mistook a paint-stained floor protector board for a modern abstract painting.', answer: true, explanation: 'Шын: Дилер еден қорғайтын тақтайды заманауи абстрактілі картина деп ойлады.' },
    { id: 'u10-tf2', statement: 'Leila told Garrad the full truth about the board immediately.', answer: false, explanation: 'Жалған: Лейла оны ыңғайсыз жағдайға қалдырмау үшін шындықты айтпады.' },
  ],
  'unit-11': [
    { id: 'u11-tf1', statement: 'Other passengers stepped in early to protect the Filipino youth.', answer: false, explanation: 'Жалған: Басқа жолаушылар араша түспей, үнсіз бақылап тұрды.' },
    { id: 'u11-tf2', statement: 'The young man was traveling to Oakland to visit his sick brother.', answer: true, explanation: 'Шын: Ол Оклендке науқас бауырын көруге бара жатқан.' },
  ],
  'unit-12': [
    { id: 'u12-tf1', statement: 'Uncle Octavian insisted that all twelve guests empty their pockets.', answer: false, explanation: 'Жалған: Октавиан ағай қонақтарды тінтуге үзілді-кесілді тыйым салды.' },
    { id: 'u12-tf2', statement: 'Octavian compensated the princess himself and never gave a dinner party again.', answer: true, explanation: 'Шын: Ол шығынды өзі өтеп, өмірінің соңына дейін қонақасы бермеді.' },
  ],
  'unit-13': [
    { id: 'u13-tf1', statement: 'Deborah resembled a four-hundred-year-old portrait by Titian.', answer: true, explanation: 'Шын: Дебора Тициан салған 400 жылдық портреттен аумайтын.' },
    { id: 'u13-tf2', statement: 'Deborah helped Aubrey steal the Degas statuettes on purpose.', answer: false, explanation: 'Жалған: Оны алдап назар аударту үшін пайдаланған, ол бәрін айна тәрізді әйнектен көріп қойды.' },
  ],
  'unit-14': [
    { id: 'u14-tf1', statement: 'The stranger spent ten years at hard labour to earn five dollars.', answer: true, explanation: 'Шын: Ол он жыл ауыр еңбекпен 5 доллар жинаған.' },
    { id: 'u14-tf2', statement: 'After buying the two doves, he took them home in the cage.', answer: false, explanation: 'Жалған: Дүкеннен шыға салысымен екі көгершінді бостандыққа жіберді.' },
  ],
  'unit-15': [
    { id: 'u15-tf1', statement: 'Bufkins did not know that his eldest daughter Susie had married a year ago.', answer: true, explanation: 'Шын: Ол теледидар көрумен отырып, қызының тұрмысқа шыққанын да білмеген.' },
    { id: 'u15-tf2', statement: 'Bufkins was still working as a car salesman during the blackout.', answer: false, explanation: 'Жалған: Ол екі жыл бұрын бухгалтер болып ауысып кеткен еді.' },
  ],
  'unit-16': [
    { id: 'u16-tf1', statement: 'Clifford discovered that Julia’s best-selling novel was actually his own first manuscript.', answer: true, explanation: 'Шын: Ол кітаптың өзінің ең алғашқы қолжазбасы екенін анықтады.' },
    { id: 'u16-tf2', statement: 'Clifford had read his wife’s book before the reporters arrived.', answer: false, explanation: 'Жалған: Ол кітапты бұрын оқымаған болатын.' },
  ],
  'unit-17': [
    { id: 'u17-tf1', statement: 'The vicar dismissed Foreman because he could neither read nor write.', answer: true, explanation: 'Шын: Жаңа пастор сауатсыздығы үшін оны жұмыстан босатты.' },
    { id: 'u17-tf2', statement: 'Edward Foreman opened ten successful tobacco shops.', answer: true, explanation: 'Шын: Он жыл ішінде ол он дүкен ашып, байып кетті.' },
    { id: 'u17-tf3', statement: 'Foreman lied to the bank manager about knowing how to read.', answer: false, explanation: 'Жалған: Ол тек қолын қоя алатынын, ал оқи алмайтынын ашық айтты.' },
  ],
  'unit-18': [
    { id: 'u18-tf1', statement: 'Captain Forestier worked in India as a car-washer before marrying Eleanor.', answer: true, explanation: 'Шын: Үндістанда ол гаражда көлік жуушы болған.' },
    { id: 'u18-tf2', statement: 'Forestier died while saving his wife’s dog from a burning villa.', answer: true, explanation: 'Шын: Ол нағыз джентльмен екенін дәлелдемек болып өртке кірді.' },
  ],
  'unit-19': [
    { id: 'u19-tf1', statement: 'Bronson was robbed of all his coolies’ wages when murdered.', answer: true, explanation: 'Шын: Қылмыс орнында ақшасы болмаған, алайда іздер досымен сөйлесіп тұрғанын көрсетті.' },
    { id: 'u19-tf2', statement: 'Cartwright married Mrs. Bronson shortly after Bronson’s death.', answer: true, explanation: 'Шын: Көп ұзамай Картрайт Бронсонның жесіріне үйленді.' },
  ],
  'unit-20': [
    { id: 'u20-tf1', statement: 'George Ramsay worked tirelessly every day while Tom lived off charm and borrowing.', answer: true, explanation: 'Шын: Джордж тынымсыз еңбек етті, ал Том сауық-сайранмен жүрді.' },
    { id: 'u20-tf2', statement: 'Tom ended up poor and dependent on George at age fifty.', answer: false, explanation: 'Жалған: Том бай әйелге атастырылып, жарты миллион фунт мұраға ие болды.' },
  ],
  'unit-21': [
    { id: 'u21-tf1', statement: 'Dr. Stephens moved to Seville in Spain and lived a happy though modest life.', answer: true, explanation: 'Шын: Севильяда ол бай болмаса да, өмірге риза бақытты ғұмыр кешті.' },
    { id: 'u21-tf2', statement: 'His wife loved Spain and stayed with him there permanently.', answer: false, explanation: 'Жалған: Оның әйелі Испанияны ұнатпай, Кэмберуэллге қайтып кетті.' },
  ],
  'unit-22': [
    { id: 'u22-tf1', statement: 'Roger deliberately found faults with every house so the wedding would be delayed.', answer: true, explanation: 'Шын: Ол үйленуді кейінге қалдыру үшін әр үйден мін тауып отырды.' },
    { id: 'u22-tf2', statement: 'Ruth eventually lost patience and married someone else.', answer: true, explanation: 'Шын: Екі жылдан кейін Руттың төзімі таусылып, басқа адамға тұрмысқа шықты.' },
  ],
  'unit-23': [
    { id: 'u23-tf1', statement: 'Mr. Kelada admitted he was mistaken in order to protect Mrs. Ramsay.', answer: true, explanation: 'Шын: Інжу нағыз болса да, миссис Рамсейдің өтінішін көзінен оқып, өзін жеңілгендей көрсетті.' },
    { id: 'u23-tf2', statement: 'The pearls on Mrs. Ramsay’s chain were cheap imitation.', answer: false, explanation: 'Жалған: Мистер Келада інжудің нағыз екенін бірден білді.' },
  ],
  'unit-24': [
    { id: 'u24-tf1', statement: 'Ellsworth won the Lathrop Prize purely because of his exceptional artistic skill.', answer: false, explanation: 'Жалған: Ол жүлдені алу үшін Лэтроп галереясын сатып алған еді.' },
    { id: 'u24-tf2', statement: 'Doctor Caswell recommended art to keep Ellsworth away from risky business deals.', answer: true, explanation: 'Шын: Дәрігер оны қаржылық күйзелістен сақтау үшін сурет салуды ұсынды.' },
  ],
  'unit-25': [
    { id: 'u25-tf1', statement: 'Anderson discovered that Barton received $50,000 from his aunt’s will, not by theft.', answer: true, explanation: 'Шын: Заңгер Бартонның 50 мың долларды тәтесінің мұрасынан алғанын түсіндірді.' },
    { id: 'u25-tf2', statement: 'Anderson survived the gorilla attack because he had accidentally locked himself inside the steel cage.', answer: true, explanation: 'Шын: Ол болат тордың ішінде болғандықтан аман қалды.' },
  ],
  'part2-rikki': [
    { id: 'p2r-tf1', statement: 'Rikki-tikki-tavi followed Nagaina underground into her hole and defeated her.', answer: true, explanation: 'Шын: Ол кобраның ізіне түсіп, інге кіріп жеңіп шықты.' },
    { id: 'p2r-tf2', statement: 'Darzee’s wife refused to help Rikki-tikki distract Nagaina.', answer: false, explanation: 'Жалған: Дарзидің жұбайы қанаты сынғандай кейіп танытып, Нагайнаны алдап алып кетті.' },
  ],
  'part2-fisherman': [
    { id: 'p2f-tf1', statement: 'The Mermaid asked the Fisherman to send away his human soul so she could love him.', answer: true, explanation: 'Шын: Су перісі оған адам жанынан бас тартуды шарт етті.' },
    { id: 'p2f-tf2', statement: 'The Mermaid’s singing drove all the fish away from his nets.', answer: false, explanation: 'Жалған: Оның әнін тыңдауға барлық балық жиналатын.' },
  ],
  'part2-blue-jar': [
    { id: 'p2b-tf1', statement: 'Dr. Lavington and Felise staged the supernatural mystery to steal Uncle George’s valuable blue jar.', answer: true, explanation: 'Шын: Лавингтон мен Фелиз қымбат фарфор құмыраны иемдену үшін спектакль ұйымдастырды.' },
    { id: 'p2b-tf2', statement: 'Jack’s watch was running five minutes slow compared to Lavington’s.', answer: false, explanation: 'Жалған: Джек сағаты 5 минут алда жүріп тұрған.' },
  ],
  'part2-geryon': [
    { id: 'p2g-tf1', statement: 'Miss Carnaby pretended to break with Poirot in the restaurant because she saw Lipscomb watching them.', answer: true, explanation: 'Шын: Ол артта отырған тыңшыны көріп, шұғыл қорғаныс рөлін ойнады.' },
    { id: 'p2g-tf2', statement: 'Dr. Andersen injected harmless vitamins during the festival.', answer: false, explanation: 'Жалған: Ол есірткі мен қауіпті бактерия дақылдарын еккен.' },
  ],
  'part2-blue-lenses': [
    { id: 'p2bl-tf1', statement: 'The temporary lenses made Marda West see animal heads on the people around her.', answer: true, explanation: 'Шын: Уақытша линзалар адамдардың басын жануар кейпінде көрсетті.' },
    { id: 'p2bl-tf2', statement: 'At the very end, Marda West saw herself as a lion in the hand-mirror.', answer: false, explanation: 'Жалған: Ол айнадан өзін құрбандық алдындағы момын киік (doe) кейпінде көрді.' },
  ],
  'part2-last-inch': [
    { id: 'p2li-tf1', statement: 'Ten-year-old Davy had to pilot and land the plane himself after sharks injured his father.', answer: true, explanation: 'Шын: Акулалар әкесін жаралаған соң, он жасар Дэви ұшақты өзі басқарып қондырды.' },
    { id: 'p2li-tf2', statement: 'Ben told Davy that the last inch before touching the ground did not matter.', answer: false, explanation: 'Жалған: Ол дәл соңғы дюймнің ең маңызды сәт екенін үйретті.' },
  ],
};

const UNIT_SCENES: Record<
  string,
  { image?: string; caption: string; alt: string }
> = {
  'unit-01': {
    image: '/assets/aistudio/IMG_2572_09a7f75d.jpeg',
    caption: 'Пошта үстелі, Австралияға жолданған хат бумалары мен жез шам',
    alt: 'Жез үстел шамының астында жіппен байланған ескі хат бумалары, сиясауыт және қалам',
  },
  'unit-02': {
    image: '/src/assets/images/success_story_office_1797590496171.jpg',
    caption: 'Болат көпір сызбалары, логарифмдік сызғыш және инженер кеңсесі',
    alt: '1930 жылдардағы инженерлік үстел, жез шам, көпір сызбалары және логарифмдік сызғыш',
  },
  'unit-03': {
    caption: 'Бостон көшесінің шамы, велосипед дөңгелегі, қойын дәптер және 6 доллар тиын',
    alt: 'Велосипед дөңгелегі, көше шамы мен қойын дәптер бейнеленген көрініс',
  },
  'unit-04': {
    caption: 'Бокс рингінің арқаны, былғары қолғаптар және раунд қоңырауы',
    alt: 'Бокс рингі, қызыл және қоңыр былғары қолғаптар мен жез қоңырау',
  },
  'unit-05': {
    image: '/assets/aistudio/IMG_2574_80366c1b.jpeg',
    caption: 'Жасыл банкир шамы, былғары чемодандағы шебер құралдары мен сейф',
    alt: 'Жасыл банкир шамы, ашық былғары чемодандағы шебер құралдары, кілттер мен сейф',
  },
  'unit-06': {
    caption: 'Пошта бөлімшесінің мөрлі хаттары мен телеграф аппараты',
    alt: 'Сургуч мөрі басылған конверттер мен ескі телеграф кілті',
  },
  'unit-07': {
    caption: 'Жазғы лагерь шыршалары мен алтын «Құрмет белгісі» ордені',
    alt: 'Орман фонындағы алтын жұлдызды құрмет белгісі',
  },
  'unit-08': {
    caption: 'Шырақ жарығындағы кешкі ас үстелі, қол айна және психология дәптері',
    alt: 'Жанған балауыз шам, күміс қол айна мен кітап',
  },
  'unit-09': {
    caption: 'Ақ бояу жағылған бақша қоршауы, палитра және жалпақ қылқалам',
    alt: 'Ақ түске боялған ағаш қоршау мен суретші палитрасы',
  },
  'unit-10': {
    caption: 'Галерея жарығындағы мольберт пен бояу дақтары түскен ағаш тақтай',
    alt: 'Мольберттегі абстрактілі бояу іздері бар тақтай',
  },
  'unit-11': {
    caption: 'Түнгі тұманды паром палубасы, теңіз толқыны мен айлақ шамы',
    alt: 'Түнгі кеме палубасының қоршауы мен маяк сәулесі',
  },
  'unit-12': {
    caption: 'Хрусталь люстра жарығындағы салтанатты дастархан және гауһар жүзік',
    alt: 'Салтанатты тарелка үстіндегі жарқыраған гауһар жүзік',
  },
  'unit-13': {
    caption: 'Төрт жүз жылдық Ренессанс портреті мен Дега биші мүсіншесі',
    alt: 'Алтын жақтаулы ескі портрет және қола биші мүсіні',
  },
  'unit-14': {
    caption: 'Ашық жез құс торы мен бостандыққа ұшып бара жатқан қос ақ көгершін',
    alt: 'Есігі ашық тор және аспанға көтерілген екі көгершін',
  },
  'unit-15': {
    caption: 'Сөнген ескі теледидар экраны мен отбасылық ошақтағы гитара',
    alt: 'Ескі теледидар жәшігі мен акустикалық гитара',
  },
  'unit-16': {
    caption: 'Жазушының ескі баспа машинасы мен алғашқы роман қолжазбасы',
    alt: 'Баспа машинасы, парақтар мен қолжазба бумасы',
  },
  'unit-17': {
    image: '/assets/aistudio/IMG_2575_7e3136a8.jpeg',
    caption: 'Лондон көшесіне қарайтын темекі дүкені, есеп кітабы мен тиындар',
    alt: 'Ескі темекі дүкенінің сөресі, ағаш қораптар, тиындар, есеп дәптері және Лондон көшесі',
  },
  'unit-18': {
    caption: 'Өртке оранған жерортатеңіздік вилла мен мырзаның цилиндр қалпағы',
    alt: 'Вилла сұлбасы, от жалыны мен цилиндр қалпақ',
  },
  'unit-19': {
    image: '/src/assets/images/jungle_footprints_study_1797590496476.jpg',
    caption: 'Жаңбырлы Малайя джунглиі, жеделхат, ұлғайтқыш әйнек және аяқ ізі',
    alt: 'Джунгли терезесінің алдындағы үстел, керосин шам, жеделхат пен аяқ ізінің сызбасы',
  },
  'unit-20': {
    caption: 'Адал еңбек пен мерекелік өмірді өлшейтін жез таразы мен фужер',
    alt: 'Жез таразы мен шампан фужері',
  },
  'unit-21': {
    caption: 'Испаниядағы Севилья аркасы, зәйтүн бұтағы және дәрігер сөмкесі',
    alt: 'Шуақты испан аркасы, зәйтүн жапырақтары мен былғары дәрігер сөмкесі',
  },
  'unit-22': {
    caption: 'Лондондағы кірпіш үйдің есігі мен еркіндік сыйлаған жез кілт',
    alt: 'Ескі Лондон үйінің есігі мен үлкен жез кілт',
  },
  'unit-23': {
    image: '/src/assets/images/know_all_pearls_1797590497386.jpg',
    caption: 'Мұхит лайнерінің каютасы, інжу алқа мен жолаушылар тізімі',
    alt: 'Кеме иллюминаторы жанындағы үстел, көк барқыт қораптағы інжу алқа мен үлкейткіш',
  },
  'unit-24': {
    caption: 'Лэтроп галереясының жүлдесі, абстрактілі кенеп және дәрігер стетоскопы',
    alt: 'Медаль лентасы бар картина мен медициналық стетоскоп',
  },
  'unit-25': {
    caption: 'Африка саваннасының күн батуы, акация және болат сейф жәшігі',
    alt: 'Күн батысындағы акация ағашы мен болат сақтау жәшігі',
  },
  'part2-rikki': {
    image: '/src/assets/images/rikki_tikki_veranda_1797590498014.jpg',
    caption: 'Үндістандағы тас веранда, жарық шам, ағаш таяқ және қырағы мангуст',
    alt: 'Түнгі баққа қарайтын тас веранда, ілулі шам мен сергек мангуст',
  },
  'part2-fisherman': {
    image: '/src/assets/images/fisherman_moonlit_cove_1797590499312.jpg',
    caption: 'Ай сәулесі түскен теңіз жағалауы, балықшы ауы, піл сүйегінен тарақ',
    alt: 'Толқынды теңіз жағасындағы балықшы үстелі, шам, ау, қабыршақтар мен ақ тарақ',
  },
  'part2-blue-jar': {
    image: '/assets/aistudio/IMG_2573_e47d04d0.jpeg',
    caption: 'Шырақ жарығындағы көк фарфор құмыра, қалта сағаты мен эскиз',
    alt: 'Ағаш үстел үстіндегі көк қытай фарфор құмырасы, жанған балауыз шам, акварель суреті және шәй шыныаяқ',
  },
  'part2-geryon': {
    caption: 'Тұманды ағылшын саяжайы, дәрі құтылары және Пуароның қалта сағаты',
    alt: 'Тұманды үй сұлбасы, шыны құтылар мен қалта сағаты',
  },
  'part2-blue-lenses': {
    caption: 'Клиника терезесі, көгілдір әйнекті көзілдірік және қол айна',
    alt: 'Көк линзалы көзілдірік пен айна',
  },
  'part2-last-inch': {
    image: '/src/assets/images/last_inch_desert_1797590500684.jpg',
    caption: 'Қызыл теңіз жағалауы, ұшақ есігі, компас, карта және су асты маскасы',
    alt: 'Ұшақтың ашық есігінен көрінетін шөл мен теңіз, жәшік үстіндегі компас, карта мен акваланг маскасы',
  },
};

export const STORIES: Story[] = (rawUnits as RawUnit[]).map((u) => {
  const scene = UNIT_SCENES[u.id];
  return {
    id: u.id,
    semester: u.sem,
    title: u.title,
    author: u.author,
    topic: u.topic,
    image: scene?.image,
    imageCaption: scene?.caption,
    imageAlt: scene?.alt,
    paragraphs: u.paragraphs,
    notes: u.notes,
    vocab: UNIT_VOCAB[u.id] || [],
    transform: UNIT_TRANSFORMS[u.id] || {
      sentence: u.title,
      method: 'calque',
      hint: 'Негізгі аударма тәсілін анықтаңыз',
    },
    questions: u.questions,
    discuss: u.discuss,
    trueFalse: UNIT_TF[u.id] || [],
  };
});
