const slugify = value => String(value || '').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,64);

const labels = new Set(['description','category','level','duration','introduction','section','key points','scenario question','scenario options','scenario answer','scenario explanation','quiz question','quiz options','quiz answer','quiz explanation','reflection','activity','video']);

function parseBlock(lines) {
  const fields = {};
  const sections = [];
  let current = null;
  for (const raw of lines) {
    const line = raw.trim();
    const match = line.match(/^([A-Za-z ]+):\\s*(.*)$/);
    const key = match?.[1]?.trim().toLowerCase();
    if (match && labels.has(key)) {
      current = { key, value: match[2] || '' };
      if (key === 'section') {
        sections.push({ heading: current.value || 'Lesson section', body: '' });
        current.section = sections[sections.length - 1];
      } else if (key === 'key points' || key === 'scenario options' || key === 'quiz options') {
        fields[key] = [];
      } else {
        fields[key] = current.value;
      }
      continue;
    }
    if (!current || !line) continue;
    if (current.key === 'section') current.section.body += (current.section.body ? '\\n' : '') + line;
    else if (['key points','scenario options','quiz options'].includes(current.key)) {
      if (/^[-*•]\\s*/.test(line)) fields[current.key].push(line.replace(/^[-*•]\\s*/, ''));
      else fields[current.key].push(line);
    } else fields[current.key] = (fields[current.key] ? fields[current.key] + '\\n' : '') + line;
  }
  return { fields, sections };
}

function answerIndex(value, options) {
  if (!value) return 0;
  const text = String(value).trim();
  const letter = text.match(/^([A-D])/i);
  if (letter) return Math.max(0, Math.min(options.length - 1, letter[1].toUpperCase().charCodeAt(0) - 65));
  const number = Number(text);
  if (Number.isInteger(number) && number >= 1 && number <= options.length) return number - 1;
  const found = options.findIndex(option => option.toLowerCase() === text.toLowerCase());
  return found < 0 ? 0 : found;
}

export function parseCourseText(source) {
  const lines = String(source || '').replace(/\\r/g,'').split('\\n');
  const lessonStarts = [];
  lines.forEach((line,index) => { if (/^##\\s*Lesson\\s*:/i.test(line.trim())) lessonStarts.push(index); });
  if (!lessonStarts.length) throw new Error('Add at least one lesson using a heading like: ## Lesson: Staying safe online');
  const header = parseBlock(lines.slice(0, lessonStarts[0])).fields;
  const titleLine = lines.slice(0, lessonStarts[0]).find(line => /^#\\s*Course\\s*:/i.test(line.trim()));
  const title = titleLine ? titleLine.trim().replace(/^#\\s*Course\\s*:/i,'').trim() : '';
  if (!title) throw new Error('Add a course title using: # Course: Your course title');
  const lessons = lessonStarts.map((start,index) => {
    const end = lessonStarts[index+1] ?? lines.length;
    const heading = lines[start].trim().replace(/^##\\s*Lesson\\s*:/i,'').trim();
    if (!heading) throw new Error('Every lesson needs a title.');
    const {fields,sections} = parseBlock(lines.slice(start+1,end));
    const options = fields['scenario options'] || [];
    const quizOptions = fields['quiz options'] || [];
    const lesson = {
      title: heading,
      intro: fields.introduction || '',
      read: sections,
      keyPoints: fields['key points'] || [],
      reflection: fields.reflection || '',
    };
    if (fields.activity) lesson.activity = fields.activity;
    if (fields.video) lesson.videoSearch = fields.video;
    if (fields['scenario question'] && options.length >= 2) {
      lesson.scenario = { prompt: fields['scenario question'], options, answer: answerIndex(fields['scenario answer'],options), explanation: fields['scenario explanation'] || '' };
    }
    if (fields['quiz question'] && quizOptions.length >= 2) {
      lesson.quiz = { question: fields['quiz question'], options: quizOptions, answer: answerIndex(fields['quiz answer'],quizOptions), explanation: fields['quiz explanation'] || '' };
    }
    return lesson;
  });
  const id = slugify(title);
  if (!id) throw new Error('The course title needs at least one letter or number.');
  return {
    id, title, desc: header.description || '',
    category: header.category || 'Digital Skills',
    level: (header.level || 'BEGINNER').toUpperCase(),
    duration: header.duration || '2–3 hours',
    published: false, lessons
  };
}

export const courseWritingTemplate = `# Course: Staying Safe Online
Description: A practical introduction to recognising common online risks and making safer choices.
Category: Digital Skills
Level: BEGINNER
Duration: 2–3 hours

## Lesson: Recognising suspicious messages
Introduction:
Explain in simple language what suspicious messages are and why people should pause before responding.

Section: Warning signs
Describe unexpected requests, urgent language, unfamiliar links and requests for private information. Use a relatable example.

Section: How to check a message
Explain how to verify a message using an official app, website or trusted contact.

Key points:
- Pause before responding to unexpected requests.
- Check through a separate trusted channel.
- Never share passwords or one-time codes.

Scenario question: You receive a message saying your account will close unless you click a link. What should you do?
Scenario options:
- Click the link immediately.
- Open the official app or website yourself to check.
- Forward the link to friends.
Scenario answer: B
Scenario explanation: Checking independently avoids relying on a link in an unexpected message.

Quiz question: What is the safest way to check an unexpected account warning?
Quiz options:
- Reply to the message.
- Use the official app or website.
- Share your password with the sender.
Quiz answer: B
Quiz explanation: Use a trusted channel you access independently.

Activity:
Write down two warning signs you would look for in an unexpected message.

Reflection:
What would help you pause and verify before responding next time?

Video: How to recognise suspicious messages`;

export function formatCourseAsText(course) {
  const out = [
    '# Course: ' + (course.title || ''),
    'Description: ' + (course.desc || ''),
    'Category: ' + (course.category || 'Digital Skills'),
    'Level: ' + (course.level || 'BEGINNER'),
    'Duration: ' + (course.duration || '2–3 hours'), ''
  ];
  (course.lessons || []).forEach((lesson,index) => {
    out.push('## Lesson: ' + (lesson.title || 'Lesson ' + (index+1)), '');
    if (lesson.intro) out.push('Introduction:',lesson.intro,'');
    (lesson.read || []).forEach(section => out.push('Section: ' + (section.heading || 'Lesson section'),section.body || '',''));
    if (lesson.keyPoints?.length) out.push('Key points:',...lesson.keyPoints.map(x=>'- '+x),'');
    if (lesson.scenario) out.push('Scenario question: '+lesson.scenario.prompt,'Scenario options:',...lesson.scenario.options.map((x,i)=>'- '+x),'Scenario answer: '+String.fromCharCode(65+(lesson.scenario.answer||0)),'Scenario explanation: '+(lesson.scenario.explanation||''),'');
    if (lesson.quiz) out.push('Quiz question: '+lesson.quiz.question,'Quiz options:',...lesson.quiz.options.map((x,i)=>'- '+x),'Quiz answer: '+String.fromCharCode(65+(lesson.quiz.answer||0)),'Quiz explanation: '+(lesson.quiz.explanation||''),'');
    if (lesson.activity) out.push('Activity:',lesson.activity,'');
    if (lesson.reflection) out.push('Reflection:',lesson.reflection,'');
    if (lesson.videoSearch) out.push('Video:',lesson.videoSearch,'');
  });
  return out.join('\\n');
}
