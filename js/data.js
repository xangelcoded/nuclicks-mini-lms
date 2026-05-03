
window.NUC_DATA = {
  users: [
    {name:'Aira Santos', email:'learner@nuclicks.edu', password:'password123', role:'learner', status:'Approved', community:'Brgy. 3, Lipa City', contact:'0917 100 2026', focus:'Basic Computer Literacy'},
    {name:'Prof. Mika Reyes', email:'faculty@nuclicks.edu', password:'password123', role:'faculty', status:'Approved', community:'NU Lipa CSIT', contact:'0917 200 2026', focus:'Class facilitation and learner feedback'},
    {name:'Angel Admin', email:'admin@nuclicks.edu', password:'password123', role:'admin', status:'Approved', community:'NU Lipa', contact:'0917 300 2026', focus:'Program administration and reporting'},
    {name:'Leo Cruz', email:'leo.champion@example.com', password:'password123', role:'faculty', status:'Pending', community:'Community Champion', contact:'0917 400 2026', focus:'Community class support'},
    {name:'Ben Dela Cruz', email:'ben@example.com', password:'password123', role:'learner', status:'Pending', community:'Brgy. 6', contact:'0917 500 2026', focus:'Internet and email basics'}
  ],
  courses: [
    {id:'basic-computer-literacy', title:'Basic Computer Literacy', category:'Foundation', level:'Beginner', duration:'6 hours', image:'course-computer.png', short:'Master computer basics, file management, keyboard and mouse skills, and operating system fundamentals.', progress:72, enrolled:128, rating:'4.9', outcomes:['Identify computer parts and functions','Use keyboard and mouse confidently','Create, copy, move, and organize files','Navigate Windows folders and settings'], modules:['Computer Basics','Keyboard and Mouse Skills','File Management','Operating System Fundamentals'], reflection:'How can computer literacy help you in school, work, or community life?', project:'Create a clean folder structure and submit a screenshot or document explaining your file organization.'},
    {id:'digital-citizenship', title:'Digital Citizenship', category:'Safety', level:'Beginner', duration:'5 hours', image:'course-citizenship.png', short:'Learn safe, smart, and respectful online behavior, privacy protection, and cyber awareness.', progress:45, enrolled:96, rating:'4.8', outcomes:['Recognize common online risks','Protect privacy and personal data','Practice respectful online behavior','Use technology responsibly'], modules:['Online Safety','Privacy Protection','Cyber Awareness','Respectful Online Behavior'], reflection:'What online habit will you improve to become a safer digital citizen?', project:'Prepare a one-page digital citizenship guide for new internet users.'},
    {id:'internet-email-basics', title:'Internet and Email Basics', category:'Online Skills', level:'Beginner', duration:'4 hours', image:'course-internet.png', short:'Browse the web, search effectively, create email messages, attach files, and organize your inbox.', progress:58, enrolled:84, rating:'4.7', outcomes:['Search the web safely','Create and send emails','Attach files','Manage inbox folders'], modules:['Web Browsing','Search Skills','Email Basics','Attachments and Inbox'], reflection:'How can email and internet research help you communicate better?', project:'Send a sample professional email with an attached document.'},
    {id:'productivity-tools', title:'Productivity Tools', category:'Office Skills', level:'Beginner', duration:'7 hours', image:'course-productivity.png', short:'Use documents, spreadsheets, and presentations for everyday school, work, and community tasks.', progress:32, enrolled:73, rating:'4.8', outcomes:['Format documents','Use basic spreadsheet formulas','Create a simple presentation','Export files properly'], modules:['Document Basics','Spreadsheet Basics','Presentation Basics','Exporting and Sharing'], reflection:'Which productivity tool do you think will be most useful for your daily tasks?', project:'Submit a spreadsheet or document output that solves a simple real-life task.'}
  ],
  submissions: [
    {learner:'Aira Santos', course:'Basic Computer Literacy', type:'Self-Reflection', status:'Pending', score:'-', date:'Apr 16, 2026'},
    {learner:'Ben Dela Cruz', course:'Digital Citizenship', type:'Self-Reflection', status:'Needs Revision', score:'-', date:'Apr 15, 2026'},
    {learner:'Aira Santos', course:'Productivity Tools', type:'Final Project', status:'Under Review', score:'-', date:'Apr 14, 2026'},
    {learner:'Cara Mendoza', course:'Internet and Email Basics', type:'Final Project', status:'Graded', score:'94%', date:'Apr 13, 2026'}
  ],
  notifications: [
    {title:'Self-reflection submitted', body:'Your answer is now pending faculty review.', tag:'Pending'},
    {title:'Project review updated', body:'Your final project moved to Under Review.', tag:'Under Review'},
    {title:'Certificate ready', body:'Basic Computer Literacy certificate can now be printed.', tag:'Completed'}
  ],
  reports: [
    {label:'Total Learners', value:'500+', change:'Community reach'},
    {label:'Completion Rate', value:'92%', change:'Training target'},
    {label:'Average Quiz Score', value:'91%', change:'Strong performance'},
    {label:'Certificates Issued', value:'400', change:'Recognition records'}
  ],
  analytics: [
    {label:'Pending Approvals', value:'12', percent:32, note:'Learners and champions waiting'},
    {label:'Pending Reflections', value:'18', percent:58, note:'Faculty review queue'},
    {label:'Pending Final Projects', value:'9', percent:38, note:'Submission review queue'},
    {label:'Survey Satisfaction', value:'4.8/5', percent:96, note:'Learner feedback average'},
    {label:'Certificates Issued', value:'400', percent:82, note:'Generated recognition records'},
    {label:'Faculty Grading Activity', value:'87%', percent:87, note:'Reviewed this cycle'}
  ],
  courseActivity: [
    {label:'Basic Computer Literacy', value:92},
    {label:'Digital Citizenship', value:78},
    {label:'Internet and Email Basics', value:71},
    {label:'Productivity Tools', value:64}
  ],
  impact: [
    {value:'500+', label:'Community learners supported'},
    {value:'12', label:'Digital learning modules'},
    {value:'30', label:'Faculty champions'},
    {value:'400', label:'Certificates issued'},
    {value:'92%', label:'Completion rate'},
    {value:'4.8/5', label:'Learner satisfaction'}
  ],
  quiz: [
    {question:'Which part of the computer lets you type letters and numbers?', options:['Keyboard','Monitor','Speaker','Printer'], answer:0, explanation:'The keyboard is used to type text, numbers, and commands.'},
    {question:'What is the best reason to create folders?', options:['To make files harder to find','To organize related files in one place','To delete all files automatically','To make the computer slower'], answer:1, explanation:'Folders group related files so they are easier to find and manage.'},
    {question:'Which filename is the clearest for a class output?', options:['document1.docx','finalfinal.docx','2026-04-File-Management-Aira-Santos.docx','new file.docx'], answer:2, explanation:'A clear filename includes the date, activity, and learner name.'},
    {question:'What is a backup?', options:['A second copy of an important file','A deleted file','A broken computer','A random password'], answer:0, explanation:'A backup protects important work if the original file is lost or damaged.'},
    {question:'Which action makes another copy of a file without removing the original?', options:['Move','Copy','Delete','Format'], answer:1, explanation:'Copy creates a duplicate while keeping the original file.'},
    {question:'Which file extension is commonly used for spreadsheets?', options:['.jpg','.xlsx','.mp3','.png'], answer:1, explanation:'.xlsx is commonly used for spreadsheet files.'},
    {question:'What should you do before submitting a final project file?', options:['Rename it clearly and check it opens','Delete all folders','Use a blank filename','Send without checking'], answer:0, explanation:'Always verify the file name, content, and file access before submission.'},
    {question:'Which is safest for storing important project outputs?', options:['Only one copy on a shared computer','A clear folder plus a backup copy','No folder at all','A random download folder only'], answer:1, explanation:'Organized folders and backups reduce the risk of losing work.'}
  ],
  certificates: [
    {id:'NUC-2026-BCL-0001', status:'Verified', learner:'Aira Santos', course:'Basic Computer Literacy', badge:'Basic Computer Literacy Badge', date:'April 30, 2026', issuer:'NUCLICKS Community Extension Program / NU Lipa'},
    {id:'NUC-2026-DC-0002', status:'Verified', learner:'Ben Dela Cruz', course:'Digital Citizenship', badge:'Digital Citizenship Badge', date:'May 12, 2026', issuer:'NUCLICKS Community Extension Program / NU Lipa'},
    {id:'NUC-2026-OLD-0003', status:'Revoked', learner:'Sample Learner', course:'Retired Training Record', badge:'Retired Badge', date:'March 20, 2026', issuer:'NUCLICKS Community Extension Program / NU Lipa'}
  ],
  badges: [
    {name:'Basic Computer Literacy Badge', category:'Foundation', image:'badge.png', course:'Basic Computer Literacy', issuer:'NUCLICKS Community Extension Program', date:'April 30, 2026', verification:'NUC-BDG-BCL-0001', evidence:'Lessons completed, quiz passed, reflection graded, final project approved.', description:'Awarded for demonstrating foundational computer use, file management, and operating system skills.'},
    {name:'Digital Citizenship Badge', category:'Safety', image:'badge.png', course:'Digital Citizenship', issuer:'NUCLICKS Community Extension Program', date:'May 12, 2026', verification:'NUC-BDG-DC-0002', evidence:'Quiz, reflection, and online safety project completed.', description:'Awarded for safe, responsible, and respectful participation in digital spaces.'}
  ]
};


window.NUC_REAL_CONTENT = {
  lessons: [
    {module:'Module 1: Computer Basics', lessons:[
      {title:'Parts of a Computer', summary:'Identify the monitor, system unit, keyboard, mouse, storage, ports, and common input/output devices.', activity:'Point to each computer part and explain what it does in one sentence.'},
      {title:'Turning a Computer On and Off Safely', summary:'Practice the correct power button, login, shutdown, restart, and sleep procedures.', activity:'Write the difference between shutdown, restart, and sleep.'},
      {title:'Desktop and Windows Navigation', summary:'Recognize desktop icons, taskbar, Start menu, search, notification area, and window controls.', activity:'Open two apps, resize them, switch between them, and close them properly.'}
    ]},
    {module:'Module 2: Keyboard and Mouse Skills', lessons:[
      {title:'Mouse Actions', summary:'Practice click, double-click, right-click, drag, drop, scroll, select, and hover.', activity:'Create a folder by right-clicking, then rename it using the mouse and keyboard.'},
      {title:'Keyboard Essentials', summary:'Use letters, numbers, Shift, Caps Lock, Backspace, Enter, Tab, Ctrl, Alt, and arrow keys.', activity:'Type a short paragraph and correct mistakes using Backspace and arrow keys.'},
      {title:'Common Shortcuts', summary:'Use Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+Z, Ctrl+S, and Alt+Tab for everyday work.', activity:'Copy text from one document to another and save the file with a clear name.'}
    ]},
    {module:'Module 3: File Management', lessons:[
      {title:'Folders and File Names', summary:'Create clear folders and use meaningful file names with dates, topics, and learner names.', activity:'Make a folder named NUCLICKS_Basic_Computer_Literacy and organize three sample files inside.'},
      {title:'Copy, Move, Rename, and Delete', summary:'Learn the difference between copy and move, safe renaming, and using Recycle Bin.', activity:'Copy a file to a backup folder, rename it, then restore a deleted practice file from Recycle Bin.'},
      {title:'Backups and Submission Preparation', summary:'Prepare a final output with a clear folder, backup copy, and screenshot/document evidence.', activity:'Submit a screenshot of your organized folder structure with a short explanation.'}
    ]},
    {module:'Module 4: Operating System Fundamentals', lessons:[
      {title:'Settings and Personalization', summary:'Find basic settings such as display, Wi-Fi, sound, time, language, and accessibility.', activity:'Change screen brightness and explain why accessibility settings are helpful.'},
      {title:'Safe Computer Use', summary:'Practice safe browsing, careful downloads, password privacy, and respectful shared computer use.', activity:'List three rules for using a shared community computer safely.'}
    ]}
  ],
  quizQuestions: [
    {q:'Which device is mainly used to type letters and numbers?', a:'Keyboard', choices:['Monitor','Keyboard','Speaker','Router']},
    {q:'What is the main purpose of folders?', a:'To organize related files', choices:['To make files disappear','To organize related files','To slow the computer','To replace passwords']},
    {q:'What keyboard shortcut is commonly used to save a file?', a:'Ctrl + S', choices:['Ctrl + X','Ctrl + S','Alt + F4','Ctrl + P']},
    {q:'Which file name is best for a submitted activity?', a:'2026-04-File-Management-Aira-Santos.docx', choices:['new.docx','finalfinal.docx','2026-04-File-Management-Aira-Santos.docx','untitled']},
    {q:'What is a backup?', a:'An extra copy of important files', choices:['A broken file','An extra copy of important files','A deleted folder','A screen setting']},
    {q:'What should learners do before submitting a final project?', a:'Check the file opens and has a clear name', choices:['Delete the file','Use a random file name','Check the file opens and has a clear name','Send without reviewing']}
  ],
  reflections: [
    'Describe one computer skill you learned and how you can use it at home, school, work, or in the community.',
    'Explain how proper file naming and folder organization can help you avoid losing important documents.',
    'Write one digital habit you will practice to become a safer and more responsible computer user.'
  ],
  finalProject: {
    title:'Organized Digital Folder Portfolio',
    instructions:'Create a folder structure for a learner portfolio with subfolders for Lessons, Activities, Reflection, Final Project, and Certificate. Add sample files, rename them clearly, and submit a screenshot plus a short explanation.',
    accepted:['PNG or JPG screenshot','PDF or DOCX explanation','Google Drive link','GitHub repository link for advanced learners'],
    rubric:[['Completeness',30],['Correct use of digital tools',25],['File/link submission quality',20],['Organization and clarity',15],['Reflection and explanation',10]]
  }
};
