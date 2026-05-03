(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
  const root = document.body.dataset.root || '';
  const img = name => root + 'assets/images/' + name;
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const lessonModules = [
    {
      tag:'Module 1', title:'Computer Basics', status:'Completed', image:'course-computer.png',
      objective:'Recognize the main parts of a computer and explain what each part does.',
      topics:['System unit, monitor, keyboard, mouse, speaker, printer, and storage devices','Input, process, output, and storage cycle','Safe computer use: clean hands, proper shutdown, and cable safety'],
      activity:'Label the parts of a desktop computer and explain which part you use for typing, pointing, viewing, and printing.'
    },
    {
      tag:'Module 2', title:'Keyboard and Mouse Skills', status:'Completed', image:'course-productivity.png',
      objective:'Use the keyboard and mouse with confidence for everyday computer tasks.',
      topics:['Left click, double click, right click, drag and drop','Typing posture, spacing, backspace, delete, shift, caps lock, and enter','Keyboard shortcuts: Ctrl+C, Ctrl+V, Ctrl+S, Ctrl+Z'],
      activity:'Type a short paragraph, save it, copy one sentence, paste it below, and undo one action.'
    },
    {
      tag:'Module 3', title:'File Management', status:'Current lesson', image:'course-office.png',
      objective:'Create folders, name files clearly, copy or move files, and prepare project outputs for review.',
      topics:['Folders and subfolders for organized work','Clear file names with date, activity name, and learner name','Copy, move, rename, delete, restore, and back up files'],
      activity:'Create a folder named Digital Skills Output with subfolders for Lessons, Activities, Projects, and Certificates.'
    },
    {
      tag:'Module 4', title:'Operating System Fundamentals', status:'Upcoming', image:'course-internet.png',
      objective:'Navigate basic settings, search for apps, adjust volume, connect Wi-Fi, and use help tools.',
      topics:['Desktop, taskbar, Start menu, settings, notifications, and search','Opening, minimizing, maximizing, and closing windows','Basic troubleshooting: restart, check Wi-Fi, check cables, and ask for help'],
      activity:'Find a system setting, adjust the volume, connect to Wi-Fi, and write the steps you followed.'
    }
  ];
  const courseCatalog = [
    {
      title:'Basic Computer Literacy', lessons:8, quiz:'8-question knowledge check', reflection:'How can computer literacy help you in school, work, or community life?', project:'Organized folder structure with screenshot or document evidence.'
    },
    {
      title:'Digital Citizenship', lessons:7, quiz:'Online safety scenario quiz', reflection:'What online habit will you improve to become a safer digital citizen?', project:'One-page digital citizenship guide for new internet users.'
    },
    {
      title:'Internet and Email Basics', lessons:6, quiz:'Search and email basics quiz', reflection:'How can email and internet research help you communicate better?', project:'Professional sample email with attachment and clear subject line.'
    },
    {
      title:'Productivity Tools', lessons:9, quiz:'Documents, spreadsheet, and presentation quiz', reflection:'Which productivity tool will help your daily tasks most?', project:'Simple spreadsheet or document solving a real-life task.'
    }
  ];

  function replaceText(){
    $$('button,a,span').forEach(el=>{ if(el.textContent.trim()==='Accessibility') el.textContent='Accessibility'; });
  }

  function enhanceHeaders(){
    $$('.dash-hero').forEach(hero=>{
      hero.classList.add('v5-centered-hero');
      const h1 = hero.querySelector('h1');
      if(h1 && !h1.dataset.v5Clean){ h1.dataset.v5Clean='true'; h1.innerHTML = h1.innerHTML.replace(/\.$/,''); }
    });
    $$('.btn').forEach(btn=>btn.classList.add('v5-spaced-btn'));
  }

  function renderLessonStudio(){
    $$('[data-lesson-content]').forEach(mount=>{
      mount.innerHTML = `<section class="lesson-studio">
        <article class="lesson-video-card">
          <div class="video-preview"><img src="${img('course-computer.png')}" alt="Basic Computer Literacy lesson preview"><button class="play-button" type="button" onclick="NUCLICKS.toast('Video preview played.')">▶</button></div>
          <div class="lesson-meta"><span class="status pending">Current Lesson</span><h2>File Management: organize digital work like a professional</h2><p>This lesson teaches beginner learners how to create folders, use clear file names, copy and move files, and prepare final project evidence that faculty can review.</p><div class="hero-actions"><button class="btn btn-gold" onclick="NUCLICKS.toast('Lesson marked complete.')">Mark Lesson Complete</button><a class="btn btn-ghost" href="assessment.html">Take Knowledge Check</a></div></div>
        </article>
        <section class="lesson-grid-v5">
          ${lessonModules.map((m,i)=>`<article class="lesson-tile"><img src="${img(m.image)}" alt="${m.title}" style="height:150px;width:100%;object-fit:cover;border-radius:18px;margin-bottom:16px"><span class="status ${i<2?'completed':i===2?'pending':'under-review'}">${m.status}</span><h3>${m.tag}: ${m.title}</h3><p><b>Objective:</b> ${m.objective}</p><ul>${m.topics.map(t=>`<li>${t}</li>`).join('')}</ul><div class="empty-state" style="min-height:auto;margin-top:16px;text-align:left"><h3>Practice Activity</h3><p>${m.activity}</p></div></article>`).join('')}
        </section>
        <article class="card lesson-reading"><span class="eyebrow">Real learner content</span><h2>File management routine learners can follow</h2><p>Start with one main folder for your course. Inside it, create separate folders for <b>Lessons</b>, <b>Activities</b>, <b>Projects</b>, and <b>Certificates</b>. Save files with names that include the date, activity title, and your name. Example: <b>2026-04-File-Management-Practice-Aira-Santos.docx</b>.</p><div class="practice-steps"><div><b>01</b><span>Create the main course folder</span></div><div><b>02</b><span>Add organized subfolders</span></div><div><b>03</b><span>Rename files clearly</span></div><div><b>04</b><span>Back up final output</span></div></div></article>
      </section>`;
    });
  }

  function renderCourseOverview(){
    const overview = page === 'course-overview.html' ? $('.dash-main') : null;
    if(!overview || overview.dataset.v5Overview) return;
    overview.dataset.v5Overview = 'true';
    const panel = document.createElement('section');
    panel.className = 'card content-library-v5';
    panel.innerHTML = `<span class="eyebrow">Initial learning content</span><h2>What learners will actually study</h2><div class="lesson-grid-v5">${courseCatalog.map(c=>`<article class="lesson-tile"><h3>${c.title}</h3><p><b>${c.lessons} lessons</b> • ${c.quiz}</p><div class="module-list"><div class="module-item"><b>Reflection</b><span>${c.reflection}</span></div><div class="module-item"><b>Final Project</b><span>${c.project}</span></div></div></article>`).join('')}</div>`;
    overview.appendChild(panel);
  }

  function renderBuilderStudio(){
    $$('[data-learning-path]').forEach(mount=>{
      if(page !== 'learning-path-builder.html' && page !== 'modules.html' && page !== 'course-overview.html') return;
      mount.innerHTML = `<div class="learning-studio"><div class="builder-toolbar"><div><span class="eyebrow">Drag-and-drop preview</span><h3>Basic Computer Literacy Learning Path</h3></div><button class="btn btn-gold btn-small" type="button" onclick="NUCLICKS.toast('Learning path draft saved.')">Save Draft</button></div>${lessonModules.map((m,i)=>`<article class="builder-card-v5"><div class="step-num">${String(i+1).padStart(2,'0')}</div><div><span class="content-tag">${m.tag}</span><h3>${m.title}</h3><p>${m.objective}</p><ul>${m.topics.slice(0,2).map(t=>`<li>${t}</li>`).join('')}</ul></div><span class="status ${i<2?'completed':i===2?'pending':'under-review'}">${m.status}</span></article>`).join('')}<article class="builder-card-v5"><div class="step-num">05</div><div><span class="content-tag">Completion Rules</span><h3>Quiz + Reflection + Final Project + Certificate</h3><p>Learner must pass the quiz, submit reflection for faculty review, submit the final project, receive feedback, earn a badge, and unlock the verified certificate.</p></div><span class="status approved">Required</span></article></div>`;
    });
    $$('[data-content-types]').forEach(m=>{ const types=[['VL','Video Lesson','Embed or upload a video lesson.'],['RP','Reading Page','Add readable text content.'],['DF','Downloadable File','Attach PDF, DOCX, XLSX, ZIP.'],['QZ','Quiz','Add auto-scored questions.'],['SR','Self-Reflection','Add essay prompt for review.'],['FP','Final Project','Collect file, Drive, or GitHub link.'],['EL','External Link','Link to safe resources.'],['SV','Survey','Collect learner evaluation.'],['CR','Certificate Rule','Set unlock requirements.']]; m.innerHTML = `<div class="content-type-grid">${types.map(t=>`<button class="content-type-card" type="button" onclick="NUCLICKS.toast('${t[1]} added to outline.')"><span>${t[0]}</span><b>${t[1]}</b><small>${t[2]}</small></button>`).join('')}</div>`; });
  }

  function addAssessmentPreview(){
    const main = page === 'assessment.html' ? $('.assessment-layout') : null;
    if(!main || main.dataset.v5Assessment) return;
    main.dataset.v5Assessment='true';
    const guide = document.createElement('section');
    guide.className='card quiz-preview-card';
    guide.innerHTML = `<span class="eyebrow">Before you answer</span><h2>Review these important ideas</h2><div class="lesson-grid-v5"><article><h3>Folder</h3><p>A folder groups related files so they are easy to find.</p></article><article><h3>Backup</h3><p>A second copy protects your work if the original file is lost.</p></article><article><h3>Clear filename</h3><p>Use date, activity, and name so faculty can identify your output.</p></article><article><h3>File extension</h3><p>Extensions such as .docx, .xlsx, .pdf, and .png describe file type.</p></article></div>`;
    main.prepend(guide);
  }

  function improveReflectionAndProject(){
    if(page === 'self-reflection.html'){
      const form = $('[data-reflection-form]');
      if(form && !form.dataset.v5Guide){ form.dataset.v5Guide='true'; const div=document.createElement('div'); div.className='empty-state'; div.style.textAlign='left'; div.innerHTML='<h3>Answer guide</h3><p>Use this structure: 1) what you learned, 2) where you will use it, 3) what challenge you experienced, and 4) what skill you want to improve next. Minimum: 150 words.</p>'; form.insertBefore(div, form.querySelector('.field:nth-of-type(2)')); }
    }
    if(page === 'final-project.html'){
      const form = $('[data-project-form]');
      if(form && !form.dataset.v5Guide){ form.dataset.v5Guide='true'; const div=document.createElement('div'); div.className='empty-state'; div.style.textAlign='left'; div.innerHTML='<h3>Final project checklist</h3><p>Submit a clear file, Drive link, GitHub repository, or external project link. Make sure your file opens, has a meaningful filename, and includes notes explaining what digital skill you demonstrated.</p>'; form.insertBefore(div, form.querySelector('.form-row')); }
    }
  }

  function improveAdminAnalytics(){
    const analytics = $('[data-admin-analytics]');
    if(!analytics || analytics.dataset.v5Analytics) return;
    analytics.dataset.v5Analytics='true';
    const wrap = analytics.closest('.card');
    if(wrap){ wrap.classList.add('v5-analytics-panel'); }
  }

  function init(){
    replaceText(); enhanceHeaders(); renderLessonStudio(); renderCourseOverview(); renderBuilderStudio(); addAssessmentPreview(); improveReflectionAndProject(); improveAdminAnalytics();
    document.documentElement.dataset.nuclicksVersion = 'v5-uiux-content';
  }
  document.addEventListener('DOMContentLoaded', init);
})();
