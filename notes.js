// Study notes for the Notes panel, newest first. To add one, put a new object at the top of NOTES.
// In a note's html, k('word') makes Korean you can tap to hear; k('word','said') adds → [said].
(function(){
const k=(w,s)=>'<span class="kr"><button type="button" class="kw" data-say="'+w+'">'+w+'</button>'+(s?' → ['+s+']':'')+'</span>';
const rn=(en,ko)=>en+'<small>'+ko+'</small>';

// Block-layout figure: each region is [x,y,w,h,letter,kind]; kind c = consonant, v = vowel.
const BL=[
  ['가',[[0,0,38,70,'ㄱ','c'],[41,0,29,70,'ㅏ','v']]],
  ['고',[[0,0,70,40,'ㄱ','c'],[0,43,70,27,'ㅗ','v']]],
  ['과',[[0,0,42,40,'ㄱ','c'],[0,43,42,27,'ㅗ','v'],[45,0,25,70,'ㅏ','v']]],
  ['각',[[0,0,38,40,'ㄱ','c'],[41,0,29,40,'ㅏ','v'],[0,43,70,27,'ㄱ','c']]],
  ['곡',[[0,0,70,22,'ㄱ','c'],[0,25,70,18,'ㅗ','v'],[0,46,70,24,'ㄱ','c']]],
  ['곽',[[0,0,42,22,'ㄱ','c'],[0,25,42,18,'ㅗ','v'],[45,0,25,43,'ㅏ','v'],[0,46,70,24,'ㄱ','c']]]
];
const HEAD=['ㅏ type','ㅗ type','ㅘ type'];
const fig='<svg class="nfig" viewBox="0 0 330 222" role="img" aria-label="The six block layouts: 가 고 과 on top, 각 곡 곽 below">'
  +HEAD.map((h,i)=>'<text x="'+(55+i*110)+'" y="13" class="fh">'+h+'</text>').join('')
  +BL.map(([s,rs],i)=>{
    const x0=20+(i%3)*110,y0=i<3?22:126;
    return rs.map(([x,y,w,h,l,t])=>'<rect x="'+(x0+x)+'" y="'+(y0+y)+'" width="'+w+'" height="'+h+'" rx="4" class="r'+t+'"/><text x="'+(x0+x+w/2)+'" y="'+(y0+y+h/2)+'" class="t'+t+'">'+l+'</text>').join('')
      +'<text x="'+(x0+35)+'" y="'+(y0+86)+'" class="fs">'+s+'</text>';
  }).join('')+'</svg>';

// Study stages, in order. do: html lines; decks: app deck ids drilled in that stage; exit: plain-text checks.
window.STAGES=[
{name:'Hangul, effortless',short:'Read and write without thinking',note:'read-write-fast',
 decks:['let','s1','s2','s3','fin'],
 do:['Drill these decks until runs are clean and fast.','Learn the 7 final sounds and the sound changes (note below).','Type on 두벌식; write blocks on grid paper.'],
 exit:['Unseen passage aloud: smooth, sound changes right','두벌식 without looking','Any block in the right layout without thinking']},
{name:'Survival Korean',short:'Polite basics · TOPIK I level 2',
 decks:['m1'],
 do:['TOPIK 1 group: 45 decks of 20 words, starters first. Its Review mix keeps old words fresh.','Grammar: particles, 이에요/예요, -아요/어요 (present and past), 안 / -지 않다, -고 싶다, -(으)ㄹ 수 있다, both number systems and counters.','Japanese shortcut: 은/는 = は, 이/가 = が, 을/를 = を, 에 = に, 에서 = で, 도 = も, 의 = の. Sino-Korean words track kanji: 학교 = 学校, 도서관 = 図書館.'],
 exit:['140+ / 200 on a TOPIK I past paper (no need to sit TOPIK I)']},
{name:'Linking sentences',short:'Reasons, conditions, contrasts',
 decks:['m2'],
 do:['TOPIK 2 group: 43 decks, the rest of TOPIK’s own beginner list.','Grammar: -아서/어서, -(으)니까, -(으)면, -지만, -는데, -(으)ㄹ 거예요, noun modifiers -(으)ㄴ / -는 / -(으)ㄹ.','Daily: slow Korean audio; read short graded texts aloud.'],
 exit:['90+ / 300 on a timed TOPIK II past paper (my checkpoint)']},
{name:'TOPIK 3',short:'120+ / 300 on TOPIK II · the goal',
 decks:['m3'],
 do:['TOPIK 3 group: 59 decks of intermediate words.','Grammar: -기 때문에, -게 되다, -는 것 같다, -아/어야 하다, -다고 하다 (reported speech).','Writing: Q51–52 fill-in sentences; Q53, a 200–300 character chart description on the grid answer sheet.','Only the total counts. One split that works: 50 listening + 50 reading + 20 writing = 120.'],
 exit:['120+ on two timed past papers in a row','Then sit the real TOPIK II']},
{name:'TOPIK 4 (optional)',short:'Only for a Korean-taught program',
 decks:[],
 do:['Yonsei grad school also takes English test scores, so this is only for a Korean-taught program or a Korean-route scholarship.','Q53 at full marks, Q54 essay (600–700 characters), news listening, academic reading.'],
 exit:['150+ / 300 on timed past papers']}
];
window.STAGE_FOOT='Official cutoffs: TOPIK I level 2 = 140 / 200; TOPIK II level 3 = 120, level 4 = 150 (of 300). Free past papers and audio at topik.go.kr. Other checkpoints are my suggestions.';

window.NOTES=[
{id:'read-write-fast',title:'Reading and writing fast',date:'2026-12-14',html:
'<p class="lead">Goal: read Hangul aloud fast and right, write and type it without thinking. Then vocabulary.</p>'

+'<h3>The limit</h3><ul>'
+'<li><b>Text → sound</b> follows rules. Master it now.</li>'
+'<li><b>Sound → text</b> needs vocabulary: spelling follows the word. '+k('빗')+' '+k('빚')+' '+k('빛')+' all sound [빋]. '+k('같이')+' and '+k('가치')+' both sound [가치].</li>'
+'<li>Some readings are per word: '+k('물고기','물꼬기')+' but '+k('불고기','불고기')+'.</li>'
+'</ul><p>Now: decoding, handwriting, typing. Dictation comes with vocab.</p>'

+'<h3>Reading fast</h3><ol>'
+'<li><b>Blocks, not letters.</b> Like kana: one glance per syllable. Say it before you type, then tap the speaker to check.</li>'
+'<li><b>Sound changes.</b> The table below.</li>'
+'<li><b>Read aloud with a check.</b> Loanwords first ('+k('컴퓨터')+' = computer), then read along with audio, then time one passage (syllables per minute) and reread it.</li>'
+'</ol>'

+'<h3>Final consonants: 7 sounds</h3>'
+'<p>ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ. The rest collapse: '+k('옷','옫')+', '+k('앞','압')+', '+k('부엌','부억')+'.</p>'

+'<h3>Sound changes <span>tap to hear</span></h3>'
+'<table><tr><th>Rule</th><th>Change</th><th>Example</th></tr>'
+[[rn('Liaison','연음'),'Final moves to a next vowel',k('한국어','한구거')],
  [rn('Nasal','비음화'),'ㄱㄷㅂ + ㄴㅁ → ㅇㄴㅁ',k('합니다','함니다')],
  [rn('Aspiration','격음화'),'ㄱㄷㅂㅈ + ㅎ → ㅋㅌㅍㅊ',k('축하','추카')],
  [rn('Tensing','경음화'),'After ㄱㄷㅂ: plain → tense',k('학교','학꾜')],
  [rn('Lateral','유음화'),'ㄴ next to ㄹ → ㄹ',k('신라','실라')],
  [rn('Palatal','구개음화'),'ㄷㅌ + 이 → 지, 치',k('같이','가치')],
  [rn('ㅎ drop','ㅎ 탈락'),'Final ㅎ + vowel → silent',k('좋아요','조아요')]]
  .map(r=>'<tr><td>'+r.join('</td><td>')+'</td></tr>').join('')
+'</table><p>They cross spaces too: '+k('옷 한 벌','오탄벌')+'.</p>'

+'<h3>Writing</h3>'
+'<p><b>Handwriting.</b> Each block fills one square. The vowel picks the layout:</p>'+fig
+'<p class="src">Apricot: consonant · Pink: vowel</p>'
+'<ul><li>Strokes go top → bottom, left → right.</li><li>Square grid paper (원고지) keeps the proportions honest.</li></ul>'
+'<p><b>Typing.</b> 두벌식 layout: consonants under the left hand, vowels under the right. Type in reading order; the keyboard builds the block. Use 두벌식 on your phone too, not 천지인, so you learn one map.</p>'

+'<h3>Done when</h3><ul class="chk">'
+'<li>You read an unseen passage aloud, smoothly, with the sound changes right</li>'
+'<li>You type 두벌식 without looking</li>'
+'<li>You write any block in the right layout without thinking</li>'
+'</ul><p>Then: vocabulary, with dictation (받아쓰기).</p>'

+'<p class="src">Sources: 국립국어원 표준 발음법 (final sounds, sound changes); Samuels (1979), The method of repeated readings, The Reading Teacher 32(4).</p>'
}
];
})();
