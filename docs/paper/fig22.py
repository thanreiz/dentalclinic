W,H=1700,1060
o=[];a=o.append
F='font-family="Times New Roman, Times, serif"'
a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" {F}>')
a('<defs><marker id="ar" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#000"/></marker></defs>')
a(f'<rect width="{W}" height="{H}" fill="#fff"/>')
def t(x,y,s,fs=22,b=False,anchor='start'):
    a(f'<text x="{x}" y="{y}" font-size="{fs}" text-anchor="{anchor}"{" font-weight=\"bold\"" if b else ""} fill="#000">{s}</text>')
def rect(x,y,w,h,fill='#fff',sw=1.5,rx=0):
    a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="#000" stroke-width="{sw}"/>')
def arrow(d,dash=False):
    a(f'<path d="{d}" fill="none" stroke="#000" stroke-width="1.8"{" stroke-dasharray=\"8 6\"" if dash else ""} marker-end="url(#ar)"/>')
IX,IW,PX,PW,OX,OW=30,500,610,480,1170,500
TOP,BOT=60,880
for x,w,n in((IX,IW,'INPUT'),(PX,PW,'PROCESS'),(OX,OW,'OUTPUT')):
    t(x+w/2,38,n,28,True,'middle')
    rect(x,TOP,w,BOT-TOP,'#fff',2)
# INPUT
def bl(x,y,lines,fs=21,lh=27):
    for i,l in enumerate(lines):
        t(x,y+i*lh,l,fs)
items=[
('System Requirements',['Hardware','• Laptop or desktop computer','• Smartphone for testing','• Internet connection','Software','• Next.js, React, TypeScript','• Tailwind CSS, MySQL 8, Node.js','• Meta Messenger Platform','• Email service, Git and GitHub']),
('Knowledge',['• Reviewed literature and studies','• Agile methodology','• Web development with Next.js and SQL']),
('Product Requirements Document',['• Functional and non-functional requirements','• Booking rules, scope, and limitations']),
('Other Related Documentation',['• Problem statement and objectives','• API contracts and design decisions']),
('Data',['• Patients, dentists, dentist schedules','• Services, chairs, and appointments'])]
y=TOP+15
for title,ls in items:
    h=44+len(ls)*27
    rect(IX+15,y,IW-30,h,'#f0f0f0',1.2)
    t(IX+30,y+30,title,22,True)
    bl(IX+30,y+60,ls)
    y+=h+10
# PROCESS
rect(PX+25,TOP+15,PW-50,34,'#fff',1.2)
t(PX+PW/2,TOP+39,'Agile Development, Iterations 0 to 6',21,True,'middle')
ph=['Analysis','Design','Implementation','Testing','Review and Maintenance']
bx,bw,bh=PX+70,PW-190,56
y=TOP+85
ys=[]
for i,p in enumerate(ph):
    rect(bx,y,bw,bh,'#f0f0f0',1.5,8)
    t(bx+bw/2,y+36,p,23,False,'middle')
    ys.append(y)
    if i<4: arrow(f'M{bx+bw/2},{y+bh} V{y+bh+34}')
    y+=bh+34
# return loop
lx=bx+bw+45
arrow(f'M{bx+bw},{ys[4]+bh/2} H{lx} V{ys[0]+bh/2} H{bx+bw+2}')
a(f'<text transform="translate({lx+30},{(ys[0]+ys[4])/2+bh/2}) rotate(90)" font-size="20" text-anchor="middle" fill="#000">Next iteration</text>')
# iteration list
y0=ys[4]+bh+45
t(PX+30,y0,'Iterations',22,True)
its=['0  Planning and problem definition','1  Requirements and literature','2  System design','3  Appointments, schedule, patient records','4  Notifications and attendance reports','5  Messenger bot, notices, and QA fixes','6  Final review and compiled paper']
for i,s in enumerate(its):
    t(PX+30,y0+30+i*27,s,20)
# OUTPUT
rect(OX+15,TOP+15,OW-30,120,'#fff',2.5)
t(OX+OW/2,TOP+55,'Molar &amp; Co.',32,True,'middle')
t(OX+OW/2,TOP+86,'A Web-Based Appointment Scheduling and',20,False,'middle')
t(OX+OW/2,TOP+110,'Attendance Tracking System for a Small Dental Clinic',20,False,'middle')
mods=['• Online appointment request form','• Staff booking with overlap check','• Schedule dashboard','• Patient records and visit history','• Messenger booking bot','• Email and Messenger notifications','• Attendance reports']
y=TOP+150
h=44+len(mods)*27
rect(OX+15,y,OW-30,h,'#f0f0f0',1.2)
t(OX+30,y+30,'System Modules',22,True)
bl(OX+30,y+60,mods)
y+=h+10
for title,ls in(('Documentation',['• Chapters 1 to 3 and appendices','• ERD, DFDs, flowchart, screen layouts']),('Test Results',['• Developer testing against requirements']),('Working Increment',['• Reviewed each iteration, then fed back'])):
    h=44+len(ls)*27
    rect(OX+15,y,OW-30,h,'#f0f0f0',1.2)
    t(OX+30,y+30,title,22,True)
    bl(OX+30,y+60,ls)
    y+=h+10
# flow arrows
arrow(f'M{IX+IW},{(TOP+BOT)/2} H{PX-3}')
arrow(f'M{PX+PW},{(TOP+BOT)/2} H{OX-3}')
# feedback
arrow(f'M{OX+OW/2},{BOT} V{BOT+70} H{IX+IW/2} V{BOT+3}',True)
a(f'<rect x="{W/2-260}" y="{BOT+50}" width="520" height="34" fill="#fff"/>')
t(W/2,BOT+75,'Feedback: each reviewed increment refines the next iteration',21,False,'middle')
a('</svg>')
open('fig2_2_conceptual_framework.svg','w').write('\n'.join(o))
