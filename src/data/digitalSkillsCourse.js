export const digitalSkillsCourse = {
 id:'digital-skills', level:'BEGINNER', category:'Digital skills', title:'Digital Skills in Practice', duration:'3–4 hours',
 desc:'Build confidence with everyday digital tasks: using devices, browsers, search, email, files, online forms and common digital services.',
 lessons:[
  {
   title:'Getting comfortable with your device',
   intro:'A device becomes useful when you know how to navigate it, adjust basic settings and find the tools you need. Start slowly and practise with ordinary tasks.',
   read:[
    {heading:'Know the main parts',body:'On a phone or tablet, learn the home screen, app icons, notifications, settings and back or navigation controls. On a computer, become familiar with the desktop, taskbar or dock, keyboard, mouse or touchpad, windows and menus.'},
    {heading:'Learn a few everyday controls',body:'Practise opening and closing an app, switching between open apps, adjusting volume and brightness, connecting to a trusted Wi-Fi network and locking your screen when you step away. The exact steps vary by device and operating system.'},
    {heading:'Keep your device usable',body:'Install operating-system and app updates from the device settings or official app store. Remove apps you no longer use, check available storage and ask a trusted person or consult the manufacturer guidance if a setting is unfamiliar.'}
   ],
   keyPoints:['Learn the home screen or desktop and the settings area.','Practise basic navigation and device controls.','Use official update and app sources.'],
   scenario:{prompt:'You want to change your phone language and cannot find the option. What is a sensible first step?',options:['Open the device Settings and look for Language or System options','Install an unknown app that promises to change everything','Share your account password with a stranger','Reset the phone immediately'],answer:0,explanation:'Device settings are the appropriate place to look for language and accessibility preferences. Menu names differ across devices.'},
   reflection:'Which device do you use most, and what one basic setting or control would you like to learn?',
   videoSearch:'smartphone computer basics navigating device settings beginner tutorial',
   quiz:{question:'Where would you normally look to change basic device preferences?',options:['A random website','The device Settings app or menu','A social media comment','An email attachment'],answer:1,explanation:'Device settings provide the controls for common preferences such as language, display and connectivity.'}
  },
  {
   title:'Using a web browser confidently',
   intro:'A browser is the application you use to visit websites. Learning a few browser basics makes online reading, research and everyday tasks easier.',
   read:[
    {heading:'Understand the browser window',body:'A browser usually has an address bar, tabs, navigation buttons, bookmarks and a menu. The address bar can be used to enter a website address or search for information.'},
    {heading:'Tabs, bookmarks and history',body:'Tabs let you keep more than one page open. Bookmarks help you return to useful websites. Browser history records pages visited on that browser; you can review it using the browser menu. Be mindful when using a shared device.'},
    {heading:'Downloads and browser care',body:'When you download a file, note where it is saved and whether you expected it. Do not open unexpected files just because a website offers them. Keep the browser updated and be cautious with pop-ups and permission requests.'}
   ],
   keyPoints:['Use the address bar to visit sites or search.','Tabs and bookmarks help organise browsing.','Only download files you expect and trust.'],
   scenario:{prompt:'A website unexpectedly opens several pop-up tabs claiming your device is infected. What should you do?',options:['Follow the pop-up instructions and install its tool','Close the suspicious tabs and use trusted device security guidance','Enter your email password into the pop-up','Share the warning with everyone'],answer:1,explanation:'Unexpected alarming pop-ups can be misleading. Close them without following their instructions and use trusted support channels if you remain concerned.'},
   reflection:'Which browser feature would help you most: tabs, bookmarks, history or downloads?',
   videoSearch:'web browser basics tabs address bar bookmarks downloads beginner',
   quiz:{question:'What is a bookmark useful for?',options:['Saving a website so you can return to it','Making a website private','Removing all internet risks','Replacing your browser'],answer:0,explanation:'A bookmark stores a link to a page for easier access later.'}
  },
  {
   title:'Searching for information effectively',
   intro:'Search engines can help you find answers, services and learning resources. The skill is not just searching; it is choosing useful search terms and evaluating what you find.',
   read:[
    {heading:'Write a clear search',body:'Use a few specific words that describe what you need. For example, add a place, date, organisation or type of service when relevant. If results are too broad, add more detail or try a different phrase.'},
    {heading:'Compare results',body:'Search results may include advertisements, official pages, news, opinions and outdated material. Look at the website name and address, publication date, author and evidence. For important matters, compare information with an official or trusted source.'},
    {heading:'Recognise limits',body:'A search engine does not verify every claim for you. Be especially careful with health, financial, legal and government-service information. Do not treat a high search ranking or a large number of shares as proof that something is true.'}
   ],
   keyPoints:['Use specific search terms.','Check the source, date and evidence.','Confirm important information through trusted sources.'],
   scenario:{prompt:'You need the official opening hours of a public office. Which result should you rely on first?',options:['A recent post from an unknown account','The office’s official website or verified public channel','An old discussion forum comment','A sponsored result with an unrelated address'],answer:1,explanation:'For service details, start with the organisation’s official website or verified public channel and check when the information was updated.'},
   reflection:'Think of something you recently searched for. How could you tell whether the result was reliable?',
   videoSearch:'how to search online effectively evaluate reliable sources digital literacy',
   quiz:{question:'Which is a useful way to assess an online claim?',options:['Count how many emojis it has','Check who published it, when and what evidence supports it','Trust it if it appears first','Assume a shared post is accurate'],answer:1,explanation:'The publisher, date and supporting evidence help you assess the reliability of information.'}
  },
  {
   title:'Creating and using email',
   intro:'Email is widely used for communication, account registration, school, work and receiving service updates. Learn how to send a clear message and manage your inbox.',
   read:[
    {heading:'Parts of an email',body:'An email normally has a recipient, subject line and message body. The To field identifies the main recipient. CC sends a copy to others; BCC sends a copy without showing those recipients to everyone else. Use these fields thoughtfully.'},
    {heading:'Write a clear message',body:'Use a subject that describes the purpose, greet the recipient, explain what you need in a few clear sentences and close politely. Check the recipient address and attachment before pressing Send.'},
    {heading:'Manage your inbox carefully',body:'You can reply, forward, archive and organise messages into folders or labels. Be cautious with unexpected attachments, links and requests for passwords or payment. Genuine service providers should not ask you to send your password by email.'}
   ],
   keyPoints:['Use a meaningful subject and clear message.','Check recipients and attachments before sending.','Treat unexpected links and requests for sensitive information cautiously.'],
   scenario:{prompt:'You receive an unexpected email saying your account will close unless you sign in through a link. What is the safer response?',options:['Open the link and enter your password immediately','Visit the service using its official app or address and check your account there','Reply with your password','Forward it to your contacts'],answer:1,explanation:'Avoid signing in through unexpected links. Navigate independently to the official service or contact its support through a known channel.'},
   reflection:'Who might you need to email for school, work or a service, and what would a clear subject line look like?',
   videoSearch:'how to use email send reply attach files beginner tutorial',
   quiz:{question:'What should you check before sending an email?',options:['Only the font colour','The recipient, subject, message and any attachment','Whether the recipient is online','How many emails are in your inbox'],answer:1,explanation:'A quick review helps prevent sending a message to the wrong person or forgetting an attachment.'}
  },
  {
   title:'Working with files and folders',
   intro:'Files hold your documents, photos, spreadsheets and other work. Folders help you organise them so you can find what you need later.',
   read:[
    {heading:'Files and file types',body:'A file is a saved item such as a document, image, audio recording or spreadsheet. Its name often includes an extension such as .pdf, .jpg or .docx, which gives a clue about its format. Use trusted applications to open files.'},
    {heading:'Create a simple folder system',body:'Use clear folder names such as School, Work or Personal. Give files descriptive names that include the topic or date when useful. Avoid keeping several confusing copies named final, final2 and final-new.'},
    {heading:'Save, move and back up',body:'Know where your device saves downloads and documents. Move files into the right folders and keep important work backed up using a trusted external drive or reputable cloud service. Check that a backup can actually be opened when you need it.'}
   ],
   keyPoints:['Files store information; folders organise files.','Use clear names and know where downloads are saved.','Back up important work and check that backups are usable.'],
   scenario:{prompt:'You download a school assignment but cannot find it later. What should you check first?',options:['The device Downloads folder or the browser’s download list','The phone call history','The screen brightness','Your social media profile'],answer:0,explanation:'Browsers commonly save downloaded files in a Downloads folder. The browser’s download list can also show the file location.'},
   reflection:'What three folders would make your files easier to organise?',
   videoSearch:'computer files and folders basics save rename move download beginner',
   quiz:{question:'What is the main purpose of a folder?',options:['To organise files','To connect to Wi-Fi','To send an email','To update an operating system'],answer:0,explanation:'Folders group related files and make them easier to locate.'}
  },
  {
   title:'Using cloud storage and online documents',
   intro:'Cloud services let you store or work with information using online systems. They can make it easier to access work from different devices and collaborate with others.',
   read:[
    {heading:'What cloud storage means',body:'Cloud storage keeps files on remote systems operated by a service provider. You access them through an app or browser using an account and an internet connection. Examples include online file drives and photo storage services.'},
    {heading:'Sharing and collaboration',body:'Some services let several people view or edit a document. Before sharing, check whether the link gives view or edit access, who can open it and whether the document contains private information. Give access only to people who need it.'},
    {heading:'Keep your account and files protected',body:'Use a strong, unique password and available multi-factor authentication. Review shared links and remove access when it is no longer needed. Understand the service’s storage limits, privacy settings and recovery options.'}
   ],
   keyPoints:['Cloud storage makes files available through an online account.','Check permissions before sharing documents or links.','Protect the account and review access regularly.'],
   scenario:{prompt:'You want a classmate to read your project but not change it. Which sharing permission should you choose?',options:['Viewer or read-only access','Editor access for everyone','Public access with no restrictions','Share your account password'],answer:0,explanation:'Viewer or read-only permission allows someone to view a document without editing it. Check the exact options offered by the service.'},
   reflection:'What kind of file might be useful to access from more than one device?',
   videoSearch:'cloud storage Google Drive OneDrive sharing permissions beginner tutorial',
   quiz:{question:'What should you check before sharing a cloud document?',options:['Only the document colour','Who can access it and what permission they have','Whether your device is charging','How many tabs are open'],answer:1,explanation:'Always review recipients and access permissions before sharing a document or link.'}
  },
  {
   title:'Completing online forms and using digital services',
   intro:'Many organisations use online forms for registrations, applications, bookings and requests. Take your time, provide accurate information and make sure you are using the genuine service.',
   read:[
    {heading:'Before you begin',body:'Check that you are on the official website or app. Read what the form is for, identify which fields are required and gather only the information you need. A secure connection alone does not prove that a website is genuine.'},
    {heading:'Complete and review the form',body:'Enter information carefully, follow the requested format and review your answers before submitting. Check names, contact details, dates and any uploaded documents. Do not provide information that appears unrelated to the service without understanding why it is requested.'},
    {heading:'After submitting',body:'Look for a confirmation message, reference number or email receipt. Save the confirmation safely if you may need it later. For payments, use the official payment process and verify the amount and recipient before approving.'}
   ],
   keyPoints:['Start from a known official website or app.','Provide accurate and necessary information only.','Review details and keep confirmation records.'],
   scenario:{prompt:'You are completing an online application and notice that the website address has a spelling that differs from the organisation’s known name. What should you do?',options:['Stop and navigate to the organisation through a known official source','Continue because the page looks professional','Enter your details to see what happens','Share the link with friends'],answer:0,explanation:'A lookalike address can be a warning sign. Stop and find the service through a trusted official source before entering information.'},
   reflection:'Which online form or service would you like to learn to use confidently?',
   videoSearch:'how to complete online forms safely digital services beginner guide',
   quiz:{question:'What should you do after completing an important online application?',options:['Close the page without checking','Review the details and keep the confirmation or reference number','Post your personal details publicly','Send your password to the organisation by email'],answer:1,explanation:'Reviewing the information and keeping a confirmation helps you track the application and correct mistakes if needed.'}
  }
 ],
 quiz:{question:'You need to upload a document to an online service. What is the best approach?',options:['Use any link sent to you and upload immediately','Verify the official service, check the requested file and review what information it contains','Upload all files on your device','Share your account password with the service operator'],answer:1,explanation:'Verify the service, provide only the requested document and check that it does not expose unnecessary personal information.'}
};