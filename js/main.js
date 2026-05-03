
(function(){
  const DATA = window.NUC_DATA || {courses:[], users:[], submissions:[], reports:[], notifications:[], certificates:[], badges:[]};
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
  const root = document.body.dataset.root || '';
  const path = location.pathname.split('/').pop() || 'index.html';
  const roleArea = location.pathname.includes('/learner/') ? 'learner' : location.pathname.includes('/faculty/') ? 'faculty' : location.pathname.includes('/admin/') ? 'admin' : 'public';
  const avatarMap = {learner:'avatar-learner.png', faculty:'avatar-faculty.png', admin:'avatar-admin.png'};
  const roleLabel = {learner:'Learner', faculty:'Champion', admin:'Admin'};
  const dashboardPath = {learner:'learner/dashboard.html', faculty:'faculty/dashboard.html', admin:'admin/dashboard.html'};
  const loginPresets = {
    learner:{email:'learner@nuclicks.edu', password:'password123'},
    faculty:{email:'faculty@nuclicks.edu', password:'password123'},
    admin:{email:'admin@nuclicks.edu', password:'password123'}
  };
  const roleHeaderLinks = {
    learner:[['Dashboard','learner/dashboard.html'],['My Courses','learner/my-courses.html'],['Journey','learner/dashboard.html#journey'],['Badge Wallet','learner/badge-wallet.html'],['Profile','learner/profile.html']],
    faculty:[['Dashboard','faculty/dashboard.html'],['Classes','faculty/classes.html'],['Review Queue','faculty/reflection-review.html'],['Learning Path','faculty/learning-path-builder.html'],['Profile','faculty/profile.html']],
    admin:[['Dashboard','admin/dashboard.html'],['Approvals','admin/user-approval.html'],['Analytics','admin/dashboard.html#analytics'],['Reports','admin/reports.html'],['Profile','admin/profile.html']]
  };
  const publicLinks = [
    ['Home','index.html'],['About','pages/about.html'],['Courses','pages/courses.html'],['How it works','pages/how-it-works.html'],['Certificates','pages/certificates.html'],['Verify','pages/verify-certificate.html'],['Contact','pages/contact.html']
  ];
  const journeySteps = ['Register','Approved','Enroll','Learn','Quiz','Reflection','Final Project','Feedback','Badge','Certificate'];
  const statusClass = s => String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  function img(name){ return root + 'assets/images/' + name; }
  function getUsers(){ return JSON.parse(localStorage.getItem('nuc_users') || JSON.stringify(DATA.users || [])); }
  function setUsers(users){ localStorage.setItem('nuc_users', JSON.stringify(users)); }
  function getSession(){ return JSON.parse(localStorage.getItem('nuc_session') || 'null'); }
  function setSession(u){ localStorage.setItem('nuc_session', JSON.stringify(u)); }
  function signout(){ localStorage.removeItem('nuc_session'); location.href = root + 'pages/login.html'; }
  function avatarFor(user){ return img(avatarMap[user?.role] || 'avatar-learner.png'); }
  function active(href){ return location.pathname.endsWith(href.split('/').pop()) ? 'active' : ''; }
  function toast(msg){ const t=$('#toast'); if(!t) return alert(msg); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2800); }

  function nav(){
    const mount = $('[data-nav]'); if(!mount) return;
    const session = getSession();
    const links = session ? (roleHeaderLinks[session.role] || publicLinks) : publicLinks;
    const actions = session
      ? `<span class="role-chip">${roleLabel[session.role]}</span><a class="account-pill" href="${root}${session.role}/profile.html"><img src="${avatarFor(session)}" alt="${roleLabel[session.role]} avatar"><span><b>${session.name || roleLabel[session.role]}</b><small>Profile</small></span></a><button class="nav-signout" data-signout>Sign out</button>`
      : `<a class="btn-ghost" href="${root}pages/login.html">Login</a><a class="btn btn-gold" href="${root}pages/register.html">Register</a>`;
    mount.outerHTML = `<a class="skip-link" href="#main">Skip to content</a><header class="site-header"><nav class="nav-shell" aria-label="Main navigation"><a class="brand" href="${root}index.html"><img src="${img('logo.png')}" alt="NUCLICKS logo"><span class="brand-text">NU CLICKS<small>Skills for a digital future</small></span></a><button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button><div class="nav-panel" id="navPanel"><div class="nav-links">${links.map(([label,href])=>`<a class="${active(href)}" href="${root}${href}">${label}</a>`).join('')}</div><div class="nav-actions">${actions}</div><div class="nav-utilities"><button class="accessibility-trigger" data-open-a11y aria-label="Open accessibility settings"><span aria-hidden="true">Accessibility</span></button></div></div></nav></header>`;
  }
  function footer(){
    const mount = $('[data-footer]'); if(!mount) return;
    mount.outerHTML = `<footer class="footer"><div class="container footer-grid"><div><img class="footer-logo" src="${img('logo.png')}" alt="NUCLICKS"><p>NUCLICKS Mini LMS is a community-based learning platform for computer literacy training.</p><p>Prepared for the NU Lipa CSIT community extension program.</p></div><div><h4>Platform</h4><a href="${root}pages/courses.html">Courses</a><a href="${root}pages/learners.html">For Learners</a><a href="${root}pages/champions.html">For Champions</a><a href="${root}pages/verify-certificate.html">Verify Certificate</a></div><div><h4>Support</h4><a href="${root}pages/help-center.html">Help Center</a><a href="${root}pages/faq.html">FAQ</a><a href="${root}pages/privacy.html">Privacy Policy</a><a href="${root}pages/terms.html">Terms of Use</a></div><div><h4>Project</h4><a href="${root}pages/roadmap.html">Roadmap</a><a href="${root}pages/design-system.html">Design System</a><a href="${root}pages/system-architecture.html">System Architecture</a><a href="${root}offline.html">Offline Page</a></div></div><div class="footer-bottom">© 2026 NUCLICKS Mini LMS. All rights reserved.</div></footer>`;
  }

  function openModal(html){ let m=$('#modalRoot'); if(!m){m=document.createElement('div');m.id='modalRoot';m.className='modal-backdrop';document.body.appendChild(m)} m.innerHTML=`<div class="modal">${html}<div class="hero-actions"><button class="btn btn-gold" data-close-modal>Close</button></div></div>`; m.classList.add('open'); m.setAttribute('aria-hidden','false'); }
  function closeModal(){ const m=$('#modalRoot'); if(m){m.classList.remove('open'); m.setAttribute('aria-hidden','true');} }
  function accessibilityModal(){
    openModal(`<span class="eyebrow">Accessibility Settings</span><h2>Make NUCLICKS easier to use</h2><p>Adjust readability, contrast, motion, and language labels. These controls are designed for beginner-friendly community learning.</p><div class="accessibility-grid"><button class="preference-card" data-a11y="text"><b>Text Size</b><span>Increase text size</span></button><button class="preference-card" data-a11y="contrast"><b>Contrast</b><span>High contrast mode</span></button><button class="preference-card" data-a11y="motion"><b>Motion</b><span>Reduce animations</span></button><button class="preference-card" data-language-toggle><b>Language</b><span>English / Filipino labels</span></button></div><div class="empty-state"><h3>Keyboard navigation help</h3><p>Use Tab to move through links and forms, Enter to activate buttons, and Esc or Close to exit modals.</p></div>`);
  }
  function applyPrefs(){
    const pref = JSON.parse(localStorage.getItem('nuc_a11y') || '{}');
    document.body.classList.toggle('text-large', !!pref.text);
    document.body.classList.toggle('high-contrast', !!pref.contrast);
    document.body.classList.toggle('reduce-motion', !!pref.motion);
  }
  function togglePref(key){ const pref=JSON.parse(localStorage.getItem('nuc_a11y')||'{}'); pref[key]=!pref[key]; localStorage.setItem('nuc_a11y',JSON.stringify(pref)); applyPrefs(); toast('Interface preference updated.'); }

  function bindGlobal(){
    document.addEventListener('click', (e)=>{
      if(e.target.closest('#navToggle')){ const p=$('#navPanel'); if(p){p.classList.toggle('open'); $('#navToggle').setAttribute('aria-expanded', p.classList.contains('open'));} }
      if(e.target.closest('[data-signout]')) signout();
      if(e.target.closest('[data-print]')) window.print();
      if(e.target.closest('[data-close-modal]')) closeModal();
      if(e.target.closest('[data-open-a11y]')) accessibilityModal();
      const a = e.target.closest('[data-a11y]'); if(a) togglePref(a.dataset.a11y);
      if(e.target.closest('[data-language-toggle]')) toggleLanguage();
      const draft = e.target.closest('[data-save-draft]'); if(draft) saveDraft(draft.dataset.saveDraft, draft.dataset.source || 'textarea');
      const copy = e.target.closest('[data-copy]'); if(copy) navigator.clipboard?.writeText(copy.dataset.copy).then(()=>toast('Copied to clipboard.'));
    });
    document.addEventListener('input', (e)=>{ if(e.target.matches('[data-word-source]')) updateWordCounter(e.target); });
    document.addEventListener('submit', (e)=>{
      const f=e.target;
      if(f.matches('[data-demo-form]')){ e.preventDefault(); toast(f.dataset.message || 'Saved successfully.'); }
      if(f.matches('[data-profile-form]')) handleProfileSave(e);
      if(f.matches('[data-verify-form]')) handleVerify(e);
      if(f.matches('[data-reflection-form]')) handleReflectionSubmit(e);
      if(f.matches('[data-project-form]')) handleProjectSubmit(e);
      if(f.matches('[data-quiz-form]')) handleQuizSubmit(e);
    });
  }
  function toggleLanguage(){
    const filipino = document.body.classList.toggle('filipino-labels');
    const pairs = {Register:'Magparehistro', Login:'Mag-login', 'Continue Course':'Ipagpatuloy', 'Submit Reflection':'Ipasa ang Reflection', 'Submit Project':'Ipasa ang Project', 'Print Certificate':'I-print ang Certificate', 'Pending Review':'Naghihintay ng Review', 'Needs Revision':'Kailangang I-revise'};
    $$('[data-i18n]').forEach(el=>{ const base=el.dataset.i18n; el.textContent = filipino ? (pairs[base]||base) : base; });
    toast(filipino?'Filipino labels enabled.':'English labels enabled.');
  }

  function sidebarLinks(area){
    const maps = {
      learner:[['Dashboard','dashboard.html'],['Browse courses','browse-courses.html'],['My courses','my-courses.html'],['Course overview','course-overview.html'],['Lessons','course-content.html'],['Modules','modules.html'],['Assessment','assessment.html'],['Quiz results','quiz-results.html'],['Self-reflection','self-reflection.html'],['Reflection status','self-reflection-status.html'],['Final project','final-project.html'],['Project status','final-project-status.html'],['Feedback','feedback.html'],['Certificates','certificates.html'],['Badge wallet','badge-wallet.html'],['Notifications','notifications.html'],['Profile','profile.html']],
      faculty:[['Dashboard','dashboard.html'],['Classes','classes.html'],['Create class','create-class.html'],['Class details','class-details.html'],['Course builder','course-builder.html'],['Learning path','learning-path-builder.html'],['Upload content','upload-content.html'],['Content library','content-library.html'],['Learner progress','progress.html'],['Assessment records','assessment-records.html'],['Reflection review','reflection-review.html'],['Project review','project-review.html'],['Feedback center','feedback.html'],['Notifications','notifications.html'],['Profile','profile.html']],
      admin:[['Dashboard','dashboard.html'],['User approval','user-approval.html'],['Manage learners','manage-learners.html'],['Champions','manage-champions.html'],['Roles','role-management.html'],['Courses','course-management.html'],['Learning paths','learning-path-management.html'],['Lessons','lesson-management.html'],['Materials','material-library.html'],['Assessments','assessment-management.html'],['Reflections','reflection-management.html'],['Final projects','project-management.html'],['Classes','class-management.html'],['Program study','program-of-study.html'],['Evaluation','evaluation.html'],['Survey','survey.html'],['Certificates','certificate-management.html'],['Badges','badge-management.html'],['Reports','reports.html'],['Notifications','notifications.html'],['Settings','settings.html'],['Audit logs','audit-logs.html'],['Backup','backup-maintenance.html'],['Profile','profile.html']]
    };
    return maps[area] || [];
  }
  function sidebar(area){
    const session = getSession();
    const user = (session && session.role===area) ? session : DATA.users.find(u=>u.role===area) || DATA.users[0] || {};
    return `<aside class="sidebar"><div class="user-card"><img src="${avatarFor(user)}" alt="${roleLabel[area]||'User'} avatar"><div><h3>${user.name || roleLabel[area]}</h3><p>${roleLabel[area]||'User'} workspace</p><span class="status approved">${user.status || 'Approved'}</span></div></div><nav class="side-nav" aria-label="${roleLabel[area]} dashboard navigation">${sidebarLinks(area).map(([label,href])=>`<a class="side-link ${path===href?'active':''}" href="${href}">${label}</a>`).join('')}</nav><button class="side-link side-signout" data-signout>Sign out</button></aside>`;
  }
  function initDash(){ $$('[data-sidebar]').forEach(el=>{ el.outerHTML = sidebar(el.dataset.sidebar || roleArea); }); }

  function renderLessonContent(){
    $$('[data-lesson-content]').forEach(m=>{
      m.innerHTML = `<div class="lesson-shell">
        <section class="lesson-video-card"><div class="video-preview"><img src="${img('course-computer.png')}" alt="Basic computer literacy lesson preview"><button class="play-button" type="button" onclick="NUCLICKS.toast('Video preview played.')">▶</button></div><div class="lesson-meta"><span class="status completed">Module 3</span><h2>File Management: organize your digital work</h2><p>In this lesson, learners practice creating folders, naming files clearly, copying files, moving files, and keeping important documents easy to find.</p><div class="hero-actions"><button class="btn btn-gold" onclick="NUCLICKS.toast('Lesson marked complete.')">Mark lesson complete</button><a class="btn btn-ghost" href="assessment.html">Take quiz</a></div></div></section>
        <section class="grid grid-2"><article class="card lesson-card"><span class="eyebrow">Learning objectives</span><h2>By the end, you can:</h2><div class="feature-list compact-list"><span>Create folders for school, work, and personal files</span><span>Use clear filenames with dates and descriptions</span><span>Copy, move, rename, and delete files safely</span><span>Back up important files to a USB drive or cloud folder</span></div></article><article class="card lesson-card"><span class="eyebrow">Key terms</span><h2>Important vocabulary</h2><div class="module-list"><div class="module-item"><b>Folder</b><span>A container for related files</span></div><div class="module-item"><b>File extension</b><span>.docx, .xlsx, .pdf, .jpg</span></div><div class="module-item"><b>Backup</b><span>A second copy for safety</span></div><div class="module-item"><b>Cloud storage</b><span>Online storage such as Google Drive</span></div></div></article></section>
        <section class="card lesson-reading"><span class="eyebrow">Reading guide</span><h2>Simple file organization routine</h2><p>Start by creating one main folder for your activity, such as <b>NUCLICKS Basic Computer Literacy</b>. Inside it, create subfolders for <b>Lessons</b>, <b>Activities</b>, <b>Projects</b>, and <b>Certificates</b>. Save files using meaningful names like <b>2026-04-File-Management-Practice-Aira-Santos.docx</b>. This makes your work easier to find and easier for faculty to review.</p><div class="practice-steps"><div><b>01</b><span>Create a main folder</span></div><div><b>02</b><span>Add lesson and project subfolders</span></div><div><b>03</b><span>Rename files clearly</span></div><div><b>04</b><span>Back up your final output</span></div></div></section>
        <section class="grid grid-3"><article class="card mini-lesson"><h3>Practice task</h3><p>Create a folder named <b>Digital Skills Output</b> and organize three sample files inside it.</p></article><article class="card mini-lesson"><h3>Downloadable material</h3><p>File Management Practice Sheet.pdf</p><button class="btn btn-ghost btn-small" onclick="NUCLICKS.toast('Sample PDF download prepared.')">Preview resource</button></article><article class="card mini-lesson"><h3>Next step</h3><p>Complete the knowledge check before writing your self-reflection.</p><a class="btn btn-gold btn-small" href="assessment.html">Start assessment</a></article></section>
      </div>`;
    });
  }
  function renderQuiz(){
    $$('[data-quiz]').forEach(m=>{
      const q = DATA.quiz || [];
      m.innerHTML = `<form class="quiz-form" data-quiz-form>${q.map((item,i)=>`<fieldset class="quiz-question"><legend><span>${String(i+1).padStart(2,'0')}</span>${item.question}</legend>${item.options.map((o,j)=>`<label class="quiz-option"><input type="radio" name="q${i}" value="${j}" required><span>${o}</span></label>`).join('')}<p class="quiz-explanation" hidden>${item.explanation}</p></fieldset>`).join('')}<div class="quiz-footer"><div><b>Passing score:</b> 80% • <b>Questions:</b> ${q.length}</div><button class="btn btn-gold">Submit assessment</button></div></form>`;
    });
  }
  function handleQuizSubmit(e){
    e.preventDefault();
    const form=e.target; const q=DATA.quiz||[]; let score=0;
    q.forEach((item,i)=>{ const chosen=form.querySelector(`input[name="q${i}"]:checked`); const wrap=form.querySelectorAll('.quiz-question')[i]; if(chosen && Number(chosen.value)===item.answer){score++; wrap.classList.add('correct');} else {wrap.classList.add('incorrect');} const exp=wrap.querySelector('.quiz-explanation'); if(exp) exp.hidden=false; });
    const percent=Math.round(score/q.length*100);
    const footer=form.querySelector('.quiz-footer'); footer.innerHTML=`<div class="quiz-result"><h2>${percent>=80?'You passed the assessment.':'Keep practicing and try again.'}</h2><p>Score: <b>${percent}%</b> • Correct answers: ${score}/${q.length}</p><div class="progress"><span style="width:${percent}%"></span></div><div class="hero-actions"><a class="btn btn-gold" href="self-reflection.html">Continue to reflection</a><button class="btn btn-ghost" type="button" onclick="location.reload()">Retake quiz</button></div></div>`;
    toast(`Assessment submitted. Score: ${percent}%.`);
  }

  function courseCard(c){
    return `<article class="card course-card" data-category="${c.category}"><img class="course-img" src="${img(c.image)}" alt="${c.title}"><div class="course-body"><div class="badges"><span class="badge gold">${c.category}</span><span class="badge">${c.level}</span><span class="badge">${c.duration}</span></div><h3>${c.title}</h3><p>${c.short}</p><div class="progress" aria-label="Course progress"><span style="width:${c.progress}%"></span></div><p><b>${c.progress}%</b> sample progress • ${c.enrolled} learners</p><div class="hero-actions"><a class="btn btn-gold btn-small" href="${root}pages/course-details.html?course=${c.id}">View Course</a><a class="btn btn-ghost btn-small" href="${root}learner/course-overview.html">Open LMS</a></div></div></article>`;
  }
  function renderCourses(){ $$('[data-courses]').forEach(mount=>{ const n = Number(mount.dataset.limit || document.body.dataset.courseLimit || 0); const list = n ? DATA.courses.slice(0,n) : DATA.courses; mount.innerHTML = list.map(c=>courseCard(c)).join('') || emptyState('No courses available yet.','New course cards will appear here after they are published.'); }); }
  function filterCourses(category, btn){ $$('.tab').forEach(t=>t.classList.remove('active')); if(btn) btn.classList.add('active'); $$('[data-category]').forEach(card=>{ card.style.display = category==='all'||card.dataset.category===category ? '' : 'none'; }); }
  function renderCourseDetail(){
    const mount = $('[data-course-detail]'); if(!mount) return;
    const params = new URLSearchParams(location.search); const course = DATA.courses.find(c=>c.id===params.get('course')) || DATA.courses[0];
    mount.innerHTML = `<section class="page-hero" style="--page-bg:url('${img(course.image)}')"><div class="container"><span class="eyebrow">Course Details</span><h1>${course.title}</h1><p class="lead">${course.short}</p><div class="hero-actions"><a class="btn btn-gold" href="${root}pages/register.html">Register for Course</a><a class="btn btn-ghost" href="${root}learner/course-overview.html">Preview LMS Flow</a></div></div></section><section class="section"><div class="container grid grid-2"><div class="card"><h2>Learning Outcomes</h2><div class="feature-list" style="grid-template-columns:1fr">${course.outcomes.map(o=>`<span>${o}</span>`).join('')}</div></div><div class="card"><h2>Course Structure</h2><div class="module-list">${course.modules.map((m,i)=>`<div class="module-item"><b>Module ${i+1}: ${m}</b><span class="status ${i<2?'completed':'pending'}">${i<2?'Ready':'Upcoming'}</span></div>`).join('')}<div class="module-item"><b>Quiz Assessment</b><span class="status pending">Required</span></div><div class="module-item"><b>Self-Reflection Essay</b><span class="status pending">Faculty Checked</span></div><div class="module-item"><b>Final Project</b><span class="status pending">Submission</span></div></div></div></div></section>`;
  }

  function renderJourney(){
    $$('[data-journey]').forEach(mount=>{
      const current = Number(mount.dataset.current || 3);
      mount.innerHTML = `<div class="journey-map" role="list" aria-label="Learner journey">${journeySteps.map((step,i)=>`<button class="journey-step ${i<current?'done':''} ${i===current?'current':''}" data-step="${i}" type="button" role="listitem"><span>${String(i+1).padStart(2,'0')}</span><b>${step}</b><small>${i<current?'Completed':i===current?'Current step':'Upcoming'}</small></button>`).join('')}</div>`;
      mount.querySelectorAll('.journey-step').forEach(btn=>btn.addEventListener('click',()=>{ mount.dataset.current=btn.dataset.step; renderJourney(); toast(btn.querySelector('b').textContent + ' selected.'); }));
    });
  }
  function renderImpact(){
    $$('[data-impact]').forEach(m=>{ m.innerHTML = DATA.impact.map(x=>`<div class="impact-card"><b>${x.value}</b><span>${x.label}</span></div>`).join(''); });
  }
  function renderStats(){ $$('[data-report-stats]').forEach(mount=>{ mount.innerHTML = DATA.reports.map(r=>`<div class="stat"><b>${r.value}</b><br>${r.label}<p>${r.change}</p></div>`).join(''); }); }
  function renderAdminAnalytics(){
    $$('[data-admin-analytics]').forEach(m=>{
      m.innerHTML = `<div class="analytics-grid">${DATA.analytics.map(a=>`<div class="analytics-card"><div><span>${a.label}</span><b>${a.value}</b></div><div class="mini-bar"><i style="width:${a.percent}%"></i></div><small>${a.note}</small></div>`).join('')}</div>`;
    });
    $$('[data-admin-course-bars]').forEach(m=>{ m.innerHTML = DATA.courseActivity.map(c=>`<div class="bar-row"><span>${c.label}</span><div class="chart-bar"><i style="width:${c.value}%"></i></div><b>${c.value}%</b></div>`).join(''); });
  }
  function renderUsersTable(){
    const users = getUsers();
    $$('[data-users-table]').forEach(mount=>{ mount.innerHTML = users.map(u=>`<tr><td>${u.name}</td><td>${u.email}</td><td>${roleLabel[u.role]||u.role}</td><td><span class="status ${u.status==='Approved'?'approved':'pending'}">${u.status}</span></td><td><button class="btn btn-gold btn-small" onclick="NUCLICKS.approveUser('${u.email}')">Approve</button> <button class="btn btn-ghost btn-small" onclick="NUCLICKS.toast('Decline action saved for ${u.name}.')">Decline</button></td></tr>`).join(''); });
    $$('[data-pending-count]').forEach(e=>e.textContent=users.filter(u=>u.status==='Pending').length);
  }
  function approveUser(email){ const users=getUsers().map(u=>u.email===email?{...u,status:'Approved'}:u); setUsers(users); renderUsersTable(); toast('Account approved successfully.'); }
  function renderSubmissions(){ $$('[data-submissions]').forEach(mount=>{ const type=mount.dataset.type; const list=type?DATA.submissions.filter(s=>s.type.toLowerCase().includes(type)):DATA.submissions; mount.innerHTML = list.map(s=>`<tr><td>${s.learner}</td><td>${s.course}</td><td>${s.type}</td><td><span class="status ${statusClass(s.status)}">${s.status}</span></td><td>${s.score}</td><td>${s.date}</td><td><button class="btn btn-gold btn-small" onclick="NUCLICKS.openReview('${s.learner}','${s.type}','${s.status}')">Review</button></td></tr>`).join('') || `<tr><td colspan="7">${emptyState('No pending submissions.','All learner submissions have been reviewed.')}</td></tr>`; }); }
  function renderNotifications(){ $$('[data-notifications]').forEach(m=>{m.innerHTML = DATA.notifications.map(n=>`<div class="card"><span class="status ${statusClass(n.tag)}">${n.tag}</span><h3>${n.title}</h3><p>${n.body}</p></div>`).join('') || emptyState('No notifications yet.','Updates about approvals, reviews, and certificates will appear here.');}); }
  function openReview(name,type,status){ openModal(`<span class="eyebrow">Faculty Review</span><h2>${type}</h2><p><b>${name}</b> currently has status <span class="status ${statusClass(status)}">${status}</span>.</p>${rubricHtml()}<form data-demo-form data-message="Review saved." class="form-box"><div class="field"><label>Faculty Feedback</label><textarea rows="5" placeholder="Write constructive feedback for the learner..."></textarea></div><div class="hero-actions"><button class="btn btn-ghost" type="button" onclick="NUCLICKS.toast('Marked as reviewed.')">Mark Reviewed</button><button class="btn btn-ghost" type="button" onclick="NUCLICKS.toast('Revision request prepared.')">Request Revision</button><button class="btn btn-gold">Mark as Graded</button></div></form>`); }
  function rubricHtml(){ return `<div class="rubric-wrap"><h3>Structured Grading Rubric</h3><table class="rubric-table"><thead><tr><th>Criteria</th><th>Points</th><th>Score</th></tr></thead><tbody><tr><td>Completeness</td><td>30</td><td><input value="28"></td></tr><tr><td>Correct use of digital tools</td><td>25</td><td><input value="23"></td></tr><tr><td>Submission quality</td><td>20</td><td><input value="18"></td></tr><tr><td>Organization and clarity</td><td>15</td><td><input value="14"></td></tr><tr><td>Reflection and explanation</td><td>10</td><td><input value="9"></td></tr></tbody></table></div>`; }
  function renderLearningPath(){
    $$('[data-learning-path]').forEach(mount=>{
      const c=DATA.courses[0];
      mount.innerHTML = `<div class="builder-board pro-builder"><div class="builder-toolbar"><div><span class="eyebrow">Course outline</span><h3>Basic Computer Literacy</h3></div><button class="btn btn-gold btn-small" type="button" onclick="NUCLICKS.toast('Module draft saved.')">Save Outline</button></div><div class="module-builder"><div class="module-header"><span class="drag-handle">⋮⋮</span><div><h3>Module 1: Computer Basics</h3><p>Foundation lessons before the learner takes the first knowledge check.</p></div><span class="status completed">Published</span></div><div class="builder-item"><span>Video Lesson</span><b>Lesson 1: Parts of a Computer</b><small>8 min video</small></div><div class="builder-item"><span>Reading Page</span><b>Lesson 2: Keyboard and Mouse</b><small>Beginner guide</small></div><div class="builder-item"><span>Quiz</span><b>Computer Basics Check</b><small>10 questions • 80% passing score</small></div><div class="builder-item"><span>Self-Reflection</span><b>What skill did you learn?</b><small>Minimum 150 words</small></div></div><div class="module-builder"><div class="module-header"><span class="drag-handle">⋮⋮</span><div><h3>Module 2: File Management</h3><p>Practice output, file organization, and evidence collection.</p></div><span class="status pending">Draft</span></div><div class="builder-item"><span>Downloadable File</span><b>Practice folder guide.pdf</b><small>Resource</small></div><div class="builder-item"><span>External Link</span><b>Keyboard practice activity</b><small>Opens in new tab</small></div><div class="builder-item"><span>Final Project</span><b>Organized folder submission</b><small>File, Drive link, or GitHub link</small></div><div class="builder-item"><span>Certificate Rule</span><b>Unlock after quiz, reflection, and graded project</b><small>Completion rule</small></div></div></div>`;
    });
    $$('[data-content-types]').forEach(m=>{ const types=['Video Lesson','Reading Page','Downloadable File','Quiz','Self-Reflection','Final Project','External Link','Survey','Certificate Rule']; m.innerHTML = `<div class="content-type-grid">${types.map(t=>`<button class="content-type-card" type="button" onclick="NUCLICKS.toast('${t} added to course outline.')"><span>${t.split(' ').map(w=>w[0]).join('').slice(0,2)}</span><b>${t}</b><small>Add to learning path</small></button>`).join('')}</div>`; });
  }

  function loadDrafts(){ $$('[data-draft-key]').forEach(el=>{ const key=el.dataset.draftKey; const val=localStorage.getItem('nuc_draft_'+key); if(val && !el.value) el.value=val; if(el.matches('[data-word-source]')) updateWordCounter(el); }); $$('[data-draft-form]').forEach(form=>{ const raw=localStorage.getItem('nuc_draft_'+form.dataset.draftForm); if(!raw) return; try{ const data=JSON.parse(raw); Object.entries(data).forEach(([name,value])=>{ const field=form.querySelector(`[name="${name}"]`); if(field && field.type !== 'file') field.value=value; }); }catch(e){} }); }
  function saveDraft(key, sourceSel){ const source = sourceSel==='form' ? document.querySelector(`[data-draft-form="${key}"]`) : document.querySelector(`[data-draft-key="${key}"]`); let value=''; if(source?.tagName==='FORM'){ value=JSON.stringify(Object.fromEntries(new FormData(source).entries())); } else { value=source?.value || ''; } localStorage.setItem('nuc_draft_'+key,value); toast('Draft saved. You can continue later.'); }
  function updateWordCounter(textarea){ const words = textarea.value.trim().split(/\s+/).filter(Boolean).length; const target = document.querySelector(`[data-word-count="${textarea.dataset.wordSource}"]`); if(target){ const min=Number(textarea.dataset.minWords || 150); target.innerHTML = `<b>${words}</b> words / minimum ${min} ${words>=min?'<span class="status approved">Ready</span>':'<span class="status pending">Keep writing</span>'}`; } }
  function handleReflectionSubmit(e){ e.preventDefault(); const text=e.target.querySelector('[data-word-source]'); const words=text.value.trim().split(/\s+/).filter(Boolean).length; const min=Number(text.dataset.minWords||150); if(words<min){ toast(`Please write at least ${min} words before submitting.`); return; } localStorage.removeItem('nuc_draft_reflection'); toast('Self-reflection submitted. Status: Pending review.'); }
  function handleProjectSubmit(e){ e.preventDefault(); localStorage.removeItem('nuc_draft_project'); toast('Final project submitted. Status: Under Review.'); }

  function renderProfile(){
    const area = roleArea === 'public' ? 'learner' : roleArea; const u = getSession() || DATA.users.find(x=>x.role===area) || DATA.users[0] || {};
    $$('[data-profile-avatar]').forEach(e=>e.src=avatarFor(u)); $$('[data-profile-name]').forEach(e=>e.value=u.name||''); $$('[data-profile-email]').forEach(e=>e.value=u.email||''); $$('[data-profile-role]').forEach(e=>e.value=roleLabel[u.role]||u.role||''); $$('[data-profile-status]').forEach(e=>e.value=u.status||''); $$('[data-profile-contact]').forEach(e=>e.value=u.contact||''); $$('[data-profile-community]').forEach(e=>e.value=u.community||''); $$('[data-profile-focus]').forEach(e=>e.value=u.focus||'Computer literacy and digital skills'); $$('[data-profile-notes]').forEach(e=>e.value=u.notes||''); $$('[data-profile-updated]').forEach(e=>e.textContent=u.updatedAt||'Not yet updated'); $$('[data-profile-display-name]').forEach(e=>e.textContent=u.name||'NUCLICKS User'); $$('[data-profile-display-role]').forEach(e=>e.textContent=roleLabel[u.role]||'User');
    $$('[data-profile-portfolio]').forEach(e=>{ e.innerHTML = `<div class="portfolio-grid"><div class="portfolio-card"><span>Enrolled Courses</span><b>3</b><p>Basic Computer Literacy, Digital Citizenship, Productivity Tools</p></div><div class="portfolio-card"><span>Completed Courses</span><b>1</b><p>Basic Computer Literacy</p></div><div class="portfolio-card"><span>Skills Gained</span><b>8</b><p>File management, keyboard skills, online safety, email basics</p></div><div class="portfolio-card"><span>Feedback History</span><b>4</b><p>Faculty comments and revision notes are tracked.</p></div></div>`; });
  }
  function handleProfileSave(e){ e.preventDefault(); const session=getSession(); if(!session){ toast('Please login before updating your profile.'); return; } const updated={...session,name:$('[data-profile-name]')?.value.trim()||session.name,email:$('[data-profile-email]')?.value.trim()||session.email,contact:$('[data-profile-contact]')?.value.trim()||'',community:$('[data-profile-community]')?.value.trim()||'',focus:$('[data-profile-focus]')?.value.trim()||'',notes:$('[data-profile-notes]')?.value.trim()||'',updatedAt:new Date().toLocaleString()}; const users=getUsers().map(u=>u.email===session.email?{...u,...updated}:u); setUsers(users); setSession(updated); renderProfile(); nav(); toast('Profile updated successfully.'); }

  function renderBadgeWallet(){ $$('[data-badge-wallet]').forEach(m=>{ m.innerHTML = `<div class="badge-wallet-grid">${DATA.badges.map(b=>`<article class="badge-wallet-card"><img src="${img(b.image)}" alt="${b.name}"><div><span class="badge gold">${b.category}</span><h3>${b.name}</h3><p>${b.description}</p><div class="module-list compact"><div class="module-item"><b>Course</b><span>${b.course}</span></div><div class="module-item"><b>Issuer</b><span>${b.issuer}</span></div><div class="module-item"><b>Date Earned</b><span>${b.date}</span></div><div class="module-item"><b>Verification ID</b><span>${b.verification}</span></div><div class="module-item"><b>Evidence</b><span>${b.evidence}</span></div></div></div></article>`).join('')}</div>`; }); }
  function handleVerify(e){ e.preventDefault(); const code=$('#certificateCode')?.value.trim().toUpperCase(); const result=$('[data-verify-result]'); if(!result) return; const cert=(DATA.certificates||[]).find(c=>c.id.toUpperCase()===code); if(cert){ result.innerHTML = `<div class="verified-card valid"><div class="qr-box"><span>QR</span></div><div><span class="status ${cert.status==='Revoked'?'rejected':'approved'}">${cert.status}</span><h2>${cert.status==='Revoked'?'Certificate Revoked':'Certificate Verified'}</h2><p><b>Certificate ID:</b> ${cert.id}</p><p><b>Issued to:</b> ${cert.learner}</p><p><b>Course:</b> ${cert.course}</p><p><b>Badge earned:</b> ${cert.badge}</p><p><b>Date issued:</b> ${cert.date}</p><p><b>Issued by:</b> ${cert.issuer}</p></div></div>`; } else { result.innerHTML = `<div class="verified-card invalid"><div class="qr-box invalid"><span>!</span></div><div><span class="status rejected">Invalid</span><h2>Certificate Not Found</h2><p>The certificate code does not match the sample verification registry. Check the code or contact the NUCLICKS administrator.</p></div></div>`; } }
  function renderDefaultVerify(){ const r=$('[data-verify-result]'); if(r && !r.innerHTML.trim()){ const cert=(DATA.certificates||[])[0]; r.innerHTML=`<div class="verified-card valid"><div class="qr-box"><span>QR</span></div><div><span class="status ${cert.status==='Revoked'?'rejected':'approved'}">${cert.status}</span><h2>Certificate Verification Preview</h2><p>Enter <b>${cert.id}</b> to preview the official verification card.</p><p><b>Issued by:</b> ${cert.issuer}</p></div></div>`; } }
  function emptyState(title,body){ return `<div class="empty-state"><h3>${title}</h3><p>${body}</p></div>`; }
  function renderSkeletons(){ $$('[data-skeleton]').forEach(m=>{ m.innerHTML = `<div class="skeleton-card"></div><div class="skeleton-card short"></div><div class="skeleton-card"></div>`; setTimeout(()=>m.innerHTML=emptyState(m.dataset.emptyTitle||'Nothing here yet.',m.dataset.emptyBody||'New records will appear in this section once available.'),900); }); }

  function fillLogin(role){ const p=loginPresets[role]; if(!p) return; $('#loginEmail').value=p.email; $('#loginPassword').value=p.password; toast(`${roleLabel[role]} credentials loaded.`); }
  function handleLogin(e){ e.preventDefault(); const email=$('#loginEmail').value.trim(); const pass=$('#loginPassword').value; const u=getUsers().find(x=>x.email===email && x.password===pass); if(!u) return toast('Invalid email or password.'); if(u.status!=='Approved') return toast('Your account is pending administrator approval.'); setSession(u); toast('Login successful. Redirecting...'); setTimeout(()=>{location.href = root + dashboardPath[u.role];},700); }
  function handleRegister(e){ e.preventDefault(); const name=$('#regName').value.trim(); const email=$('#regEmail').value.trim(); const password=$('#regPassword').value; const role=$('#regRole').value; const community=$('#regCommunity').value.trim(); const contact=$('#regContact')?.value.trim() || ''; const users=getUsers(); if(users.some(u=>u.email===email)) return toast('An account with this email already exists.'); users.push({name,email,password,role,status:'Pending',community,contact}); setUsers(users); toast('Registration submitted. Please wait for admin approval.'); e.target.reset(); }
  function requireRole(role){ const u=getSession(); if(!u){ toast('Please login first.'); setTimeout(()=>location.href=root+'pages/login.html',900); return; } if(u.role!==role){ toast('This page is for '+roleLabel[role]+'.'); setTimeout(()=>location.href=root+dashboardPath[u.role],900); } }
  function registerSW(){ if('serviceWorker' in navigator && !location.protocol.startsWith('file')) navigator.serviceWorker.register(root+'service-worker.js').catch(()=>{}); }
  function init(){
    document.body.style.setProperty('--hero-url', `url('${img('campus-wide.png')}')`); document.body.style.setProperty('--page-bg', `url('${img('campus-wide.png')}')`);
    applyPrefs(); nav(); footer(); bindGlobal(); initDash(); renderCourses(); renderCourseDetail(); renderJourney(); renderImpact(); renderStats(); renderAdminAnalytics(); renderUsersTable(); renderSubmissions(); renderNotifications(); renderLearningPath(); renderLessonContent(); renderQuiz(); renderProfile(); renderBadgeWallet(); renderDefaultVerify(); loadDrafts(); renderSkeletons(); registerSW();
  }
  window.NUCLICKS = {toast, filterCourses, approveUser, openReview, handleLogin, handleRegister, requireRole, renderUsersTable, renderCourses, fillLogin};
  document.addEventListener('DOMContentLoaded', init);
})();
