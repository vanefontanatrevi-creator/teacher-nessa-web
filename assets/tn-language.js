(() => {
 'use strict';
 const url = new URL(location.href);
 let saved;
 try { saved = localStorage.getItem('tn-language'); } catch (_) {}
 const chosen = url.searchParams.get('lang');
 const language = chosen === 'en' || chosen === 'es' ? chosen : saved === 'en' ? 'en' : 'es';
 const english = language === 'en';
 if (chosen === 'en' || chosen === 'es') try { localStorage.setItem('tn-language', chosen); } catch (_) {}
 document.documentElement.lang = language;
 const phrases = {
  'Inglés · 1.º ESO':'English · 1st-year ESO','Inglés · 2.º ESO':'English · 2nd-year ESO',
  'Inglés · Ambos cursos':'English · Both years','Materiales comunes · 1.º y 2.º ESO':'Shared resources · Both years',
  'Inglés 1.º ESO':'English · 1st-year ESO','Inglés 2.º ESO':'English · 2nd-year ESO','Inglés 1.º y 2.º':'English · Both years',
  'Gramática':'Grammar','Vocabulario':'Vocabulary','Canciones':'Songs','Rúbricas':'Rubrics',
  'Ver póster original: ':'View original poster: ','Ver material original: ':'View original resource: ','Vista previa de ':'Preview of ',
  'PÓSTER ORIGINAL':'ORIGINAL POSTER','ABRIR PÓSTER ↗':'OPEN POSTER ↗','Póster: ':'Poster: ',
  'Póster original: ':'Original poster: ','Ampliar póster original: ':'Enlarge original poster: ',
  'Póster original Teacher Nessa: ':'Original Teacher Nessa poster: ','Abrir original ↗':'Open original ↗',
  'Actividad para el aula.':'Classroom activity.','Material disponible':'Resource available',
  'Recurso original revisado y disponible para uso educativo.':'Original resource, checked and available for educational use.',
  'Póster original disponible para uso educativo.':'Original poster available for educational use.',
  'Abrir archivo original.':'Open the original file.','Abrir archivo original ↗':'Open original file ↗','Ver letra / material ↗':'Open lyrics / resource ↗',
  'Recursos visuales':'Visual resources',' recursos visuales':' visual resources',' resultados':' results',
  'Póster':'Poster','Vídeo':'Video','Abrir':'Open','Reproducir ':'Play ','canción':'song',
  'Canción de Teacher Nessa':'Teacher Nessa song','Canción educativa de Teacher Nessa.':'An educational song by Teacher Nessa.',
  'Canción y recurso musical para aprender inglés.':'A song for learning English.',
  '♫ AUDIO / VÍDEO ORIGINAL':'♫ ORIGINAL AUDIO / VIDEO','✦ LETRA O ACTIVIDAD MUSICAL':'✦ LYRICS OR MUSIC ACTIVITY',
  'Sin grupo asignado · revisar en el editor':'No class assigned','PENDIENTE DE CLASIFICAR':'NOT YET ASSIGNED',
  'Ficha ':'Resource ','Escuchar ':'Listen to ','audio sin clasificar':'audio without a class',
  'Todavía no hay materiales publicados en esta colección.':'No materials have been published in this collection yet.',
  'Las letras y los audios revisados aparecerán aquí al publicarlos desde tu editor.':'Lyrics and recordings will appear here once they have been checked and published.',
  ' de ':' out of ',' preguntas.':' questions.',' preguntas · ':' questions · ',
 };
 const settingsEN = {
  intro:'Hi, I’m Teacher Nessa. Here you’ll find English grammar, vocabulary, reading, games and songs for 1st- and 2nd-year ESO. The 1st-year Atención Educativa activities stay in Spanish.',
  resource_intro:'Browse visual resources, games, readings, worksheets, rubrics and songs by year. The Atención Educativa materials are in Spanish.',
  notice:'Free educational resources. Materials are checked for copyright and privacy before publication.',
  resources_footer_note:'English resources include worksheets, rubrics and songs. Atención Educativa is in Spanish. We do not publish school administration documents or private student information.',
  music_pending_note:'Recordings will appear here after the track and class have been checked.',
  music_disclaimer:'Only checked recordings appear here. You can also find lyrics and music posters in the resource library.',
  hero_line1:'Learn English',hero_line2_pre:'',hero_line2_highlight:'with music,',hero_line3_pre:'',hero_line3_highlight:'creativity',hero_line4:'and heart',
  hero_primary_cta:'Explore materials',hero_music_cta:'Music club',
  nav_home:'Home',nav_first:'English · 1st-year ESO',nav_second:'English · 2nd-year ESO',nav_music:'Songs ♫',
  resources_title_first:'Learn and create',resources_title_second:'with Teacher Nessa.',
  resources_count_label:'materials',resources_hint:'Try searching for “Present Perfect”, “slang” or “rubric”.',
  resources_search_placeholder:'What would you like to learn today?',
  resources_only_download:'Show downloadable resources only',resources_show_more:'Show more materials ↓',
  resources_empty:'No published resources match those filters. Try another word or year group.',
  filter_all_courses:'All years',filter_1eso:'English · 1st-year ESO',filter_2eso:'English · 2nd-year ESO',filter_ambos:'Both years',
  filter_all_kinds:'All types',filter_grammar:'Grammar',filter_vocabulary:'Vocabulary',filter_songs:'Songs',filter_rubrics:'Rubrics',
  resource_card_included:'FILE INCLUDED',resource_card_play:'PLAY',resource_card_view:'VIEW RESOURCE ↗',resource_group_count:'resources',
  music_intro:'Songs, raps and videos to practise English and talk about feelings.',music_tag:'♫ MUSIC FOR THE CLASSROOM',
  music_group_1a:'1st-year ESO A',music_group_1b:'1st-year ESO B',music_group_1c:'1st-year ESO C',music_group_2a:'2nd-year ESO A',music_group_2b:'2nd-year ESO B',music_group_general:'Shared resources',
  quiz_title_first:'A little challenge.',quiz_title_second:'Ready?',quiz_intro:'Try a short interactive English activity.',
  quiz_reset:'Start again ↻',quiz_complete_title:'Challenge complete! ✨',quiz_score_prefix:'You got',quiz_good:'Well done. Every attempt counts.',
  quiz_correct:'✅ Correct!',quiz_wrong:'💡 Not quite…',quiz_question_label:'Question',quiz_next:'Next question',quiz_result:'See your result',
  footer_description:'English for 1st- and 2nd-year ESO: grammar, vocabulary, songs and rubrics. Atención Educativa for 1st-year ESO is in Spanish.',
  footer_explore:'Explore',footer_follow:'Follow me',footer_music:'Songs',footer_copyright:'© Teacher Nessa · Educational project · 2026',
  footer_editor:'My editor and music panel',
  detail_usage_label:'Classroom use',detail_file_label:'Reference file',detail_download:'Download file ↗',detail_extra_download:'Download also:',
  detail_note:'Free for educational use. Third-party materials and internal documents require additional permission and review.',
  gallery_hero_first:'Learn it. Sing it.',gallery_hero_second:'Make it yours.',
  gallery_hero_intro:'Hi, I’m Teacher Nessa. Explore grammar, vocabulary, reading, speaking and songs for 1st- and 2nd-year ESO.',
  gallery_hero_cta_resources:'Explore materials ↗',gallery_hero_cta_music:'Explore the songs ♫',
  gallery_visual_first:'Learn and create',gallery_visual_second:'with Teacher Nessa.',
  gallery_visual_intro:'Use explanations, examples and visual resources to practise and revise. Choose your year group to get started.',
  gallery_activities_first:'Practise, read',gallery_activities_second:'and discover.',
  gallery_activities_intro:'Find activities, games, readings, worksheets and rubrics. The Atención Educativa resources are in Spanish.',
  gallery_activities_summary:'See worksheets, readings, games and rubrics',
  gallery_music_intro:'Songs, lyrics and musical activities for practising English.',
  gallery_music_cta:'See my songs and lyrics ♫',gallery_music_note:'Play the songs or open the lyrics and activities for class.',
  gallery_footer_text:'Teaching with music & heart · Learn, create and sing together.',
 };
 const posterDescriptions={
  'POSTER-20':'A visual guide to revising English before class exercises and tests.',
  'POSTER-23':'An illustrated summary of grammar structures and examples.',
  'POSTER-24':'Grammar practice in an adventure setting.',
  'POSTER-27':'A revision poster for 1st-year ESO.',
  'POSTER-34':'A poster for revising travel and animal vocabulary and grammar.',
  'POSTER-19':'English mediation practice with animals, travel and past tenses.',
  'POSTER-21':'An adventure poster for practising travel and animal vocabulary.',
  'POSTER-25':'Visual prompts for an animal-themed mediation and speaking activity.',
  'POSTER-28':'A poster linking animal and travel vocabulary with grammar practice.',
  'POSTER-29':'Recall and revise vocabulary for animals and travel.',
  'POSTER-31':'An illustrated set of key words for animals and travel.',
  'POSTER-32':'Visually organised English vocabulary and expressions for animals and travel.',
 };
 const tr = value => english ? phrases[value] ?? value : value;
 function localiseSettings(src) { return english ? {...src,...settingsEN} : src; }
 function localiseEntries(src) {
  return english ? src.map(item => {
   if(item.level==='ATENCION')return item;
   const translated=window.TN_EN_CATALOGUE?.[item.id]||[];
   return {...item,_originalTitle:item.title,_originalDescription:item.description,
    title:item.title_en||translated[0]||item.title,
    description:item.description_en||posterDescriptions[item.id]||translated[1]||item.description,
    course_label:tr(item.course_label),access:tr(item.access)};
  }) : src;
 }
 const staticTexts=[
  ['.gallery-nav','Gallery ✦'],['.original-gallery-banner p','Explore grammar, vocabulary, reading, visual activities and music by year group.'],
  ['.original-gallery-banner .btn','Open the library ↗'],['#temporadas-titulo','Halloween and Christmas'],
  ['.season-intro','Posters, worksheets and activities for each celebration, organised by year.'],
  ['.season-jump a[href="#navidad"]','Christmas ↓'],['#navidad-titulo','Christmas'],
  ['.sitehead .back','← Home'],['.filter[data-level="all"]','All'],['.filter[data-level="1ESO"]','English · 1st-year ESO'],
  ['.filter[data-level="2ESO"]','English · 2nd-year ESO'],['.filter[data-level="AMBOS"]','Both years'],
  ['#emptyPosters','There are no visual materials for this selection yet. Try the worksheets and readings below.'],
  ['#dialogTitle','Original poster'],['#originalLink','Open original ↗'],['.closing-links a[href^="index.html"]','Back to the home page ↗'],
  ['.closing-links a[href^="editar.html"]','Open the editor ↗'],['#recursos .search-field .sr-only','Search materials'],
 ];
 const attrs=[
  ['#menuBtn','aria-label','Open navigation'],['#menuLinks','aria-label','Main navigation'],
  ['[aria-label="Teacher Nessa, ir al inicio"]','aria-label','Teacher Nessa, go to the home page'],
  ['.filters[aria-label="Filtrar por curso"]','aria-label','Filter by year'],['.filters[aria-label="Filtrar por tipo"]','aria-label','Filter by type'],
  ['#recursos .search-field input','aria-label','Search materials'],['.filter-row','aria-label','Filter posters by year'],
  ['#posterSearch','aria-label','Search posters by title or description'],['#posterSearch','placeholder','Search Calpurnia, animals, relative pronouns…'],
  ['#zoomDialog','aria-label','Enlarged original poster'],['#closeDialog','aria-label','Close'],['#closeDetail','aria-label','Close resource'],
  ['.season-jump','aria-label','Jump to a celebration'],['.tn-photo-image','alt','Teacher Nessa with headphones and her pink microphone'],
  ['#tnOwnerPhoto','alt','Photograph of Teacher Nessa'],['#tnHeroCustomArt','alt','Teacher Nessa illustration'],
  ['.art-svg','aria-label','Illustration of a pink microphone, black glasses, a notebook and stars for Teacher Nessa'],
  ['.vinyl','aria-label','Decorative vinyl record'],['a[data-edit="footer_editor"]','title','Review original songs and open the editor'],
 ];
 function install(){
  const controls=document.querySelector('[data-tn-language]');
  if(controls){
   controls.setAttribute('aria-label',english?'Website language':'Idioma de la web');
   controls.querySelectorAll('a[data-lang]').forEach(a=>{
    const target=new URL(location.href);target.searchParams.set('lang',a.dataset.lang);a.href=target.href;
    a.setAttribute('aria-current',a.dataset.lang===language?'true':'false');
   });
  }
  document.querySelectorAll('#atencion,[data-edit="nav_values"],[data-edit="filter_atencion"],[data-edit="filter_values"],[data-gallery-edit="gallery_hero_cta_attention"],a.filter[href="#atencion"]').forEach(el=>el.lang='es');
  if(!english)return;
  for(const [sel,value] of staticTexts)document.querySelectorAll(sel).forEach(el=>el.textContent=value);
  for(const [sel,a,v] of attrs)document.querySelectorAll(sel).forEach(el=>el.setAttribute(a,v));
  for(const a of document.querySelectorAll('a[href]')){
   const href=a.getAttribute('href');
   if(/^(?:index|galeria)\.html(?:[?#]|$)/i.test(href)){
    const dest=new URL(href,location.href);dest.searchParams.set('lang','en');a.href=dest.href;
   }
  }
 }
 function quiz(items){
  if(!english)return items;
  const why={
   'I have ___ finished my homework.':'Just describes something that happened very recently: I have just finished.',
   'Have you done the exercise ___?':'Yet is usually used in questions and negatives: Have you done it yet?',
   'She has lived here ___ 2020.':'Since introduces the starting point of an action: since 2020.'
  };
  return items.map(q=>({...q,why:q.why_en||why[q.q]||q.why}));
 }
 document.addEventListener('DOMContentLoaded',install,{once:true});
 window.TN_LANGUAGE={language,english,tr,settings:localiseSettings,entries:localiseEntries,quiz};
})();
