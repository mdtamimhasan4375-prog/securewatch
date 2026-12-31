"use strict";
/* SecureWatch — security guarding, CCTV and monitoring in Dhaka. All state stays in this browser. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const taka=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const store={get(k,d){try{const v=localStorage.getItem("securewatch_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("securewatch_"+k,JSON.stringify(v))}};
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg,bad){const t=document.createElement("div");t.className="toast"+(bad?" bad":"");t.textContent=msg;$("#toasts").appendChild(t);setTimeout(()=>t.remove(),4000)}
const refCode=p=>p+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
const stars=r=>"★★★★★".slice(0,Math.round(r))+"☆☆☆☆☆".slice(0,5-Math.round(r));
async function hashPw(pw,salt){const s=salt+"::"+pw;
  if(window.crypto&&crypto.subtle&&window.TextEncoder){try{const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return "sha256:"+[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}catch(e){}}
  let h1=5381,h2=52711;for(let i=0;i<s.length;i++){h1=((h1<<5)+h1+s.charCodeAt(i))>>>0;h2=((h2<<5)+h2+s.charCodeAt(i)*7)>>>0}
  return "fb:"+h1.toString(16)+h2.toString(16)}
const PROMOS={WATCH20:{off:.20,label:"20% off applied"},FIRSTWATCH:{off:.25,label:"25% first-booking discount applied"},SAFE10:{off:.10,label:"10% off applied"}};
const AREAS=["Gulshan","Banani","Baridhara","Dhanmondi","Uttara","Mirpur","Mohammadpur","Bashundhara R/A","Badda","Rampura","Malibagh","Motijheel","Old Dhaka","Jatrabari","Keraniganj","Savar","Gazipur Edge","Narayanganj Edge","Khilgaon","Shyamoli"];
const SVC=(id,name,cat,price,unit,rating,reviews,img,blurb,includes,steps)=>({id,name,cat,price,unit,rating,reviews,img,blurb,includes,steps});
const SERVICES=[
SVC("static-guarding","Static Security Guards","Guarding",22000,"per guard / month",4.9,486,"images/svc-guarding.jpg","Uniformed, vetted guards for apartment buildings, offices and shops — gate control, visitor logging and hourly patrol rounds with digital reports.",["Police-verified, uniformed guards","Visitor and vehicle entry log","Hourly patrol with checkpoint scans","Supervisor visit every week","Replacement guard within 4 hours"],["Free site survey and risk walk-through","Guard strength and shift plan agreed","Guards briefed on your site rules","Daily digital report to your phone"]),
SVC("cctv-installation","CCTV Design & Installation","CCTV & Systems",4500,"per camera installed",4.9,612,"images/svc-cctv.jpg","Camera placement designed around your blind spots, neat cabling, NVR setup and mobile viewing configured before we leave.",["4MP colour night-vision cameras","Neat concealed cabling","NVR with 30-day recording","Mobile app viewing setup","1-year installation warranty"],["Survey entry points and blind spots","Camera map and fixed quotation","Installation in one working day","App training for your team"]),
SVC("remote-monitoring","24/7 Remote Monitoring","Monitoring",6500,"per site / month",4.8,358,"images/svc-monitoring.jpg","Our Dhaka control room watches your cameras overnight and on holidays, verifies alarms and calls you and the nearest patrol within minutes.",["Live operator verification","Alarm and motion alerts","Call-down list escalation","Incident clips saved for 90 days","Monthly activity summary"],["Connect your existing cameras","Set alert zones and schedules","Agree escalation contacts","First-week tuning of false alarms"]),
SVC("access-control","Access Control & Biometrics","CCTV & Systems",18500,"per door installed",4.8,274,"images/svc-access.jpg","Fingerprint, face and card access for offices and factories, with attendance reports your HR team can export in one click.",["Fingerprint + card + PIN reader","Magnetic lock and exit button","Attendance and late reports","Anti-passback option","Battery backup for load-shedding"],["Count doors and staff flow","Reader and lock installation","Enrol staff fingerprints","HR report training"]),
SVC("night-patrol","Night Patrol & Checkpoint Rounds","Guarding",14500,"per site / month",4.7,231,"images/svc-patrol.jpg","Mobile patrol teams visit your premises through the night, scan checkpoints and photograph gates, locks and meter rooms.",["3–5 visits per night","GPS-stamped checkpoint scans","Gate and lock photographs","Immediate call on anything unusual","Morning patrol summary"],["Map checkpoints around your site","Agree visit windows","Patrol team briefed","Reports start the same night"]),
SVC("perimeter-protection","Perimeter & Boundary Protection","CCTV & Systems",32000,"per project from",4.8,189,"images/svc-perimeter.jpg","Boundary cameras, motion floodlights and intrusion beams for plots, godowns and factories with long or dark boundary walls.",["Long-range bullet cameras","Motion-activated floodlights","Infrared intrusion beams","Solar option for plots","Siren and phone alerts"],["Walk the full boundary line","Mark weak and dark stretches","Install cameras, lights and beams","Test every alert zone with you"]),
SVC("event-security","Event & Crowd Security","Guarding",3500,"per guard / day",4.9,204,"images/svc-event.jpg","Trained event teams for weddings, corporate programmes, exhibitions and political gatherings — entry screening, stage and VIP cover.",["Entry screening and wristbands","Stage and VIP protection","Crowd-flow marshals","Radio-linked team leaders","Female guards for family events"],["Event brief and venue walk-through","Team size and posts agreed","Guards arrive 2 hours early","Post-event incident summary"]),
SVC("corporate-security","Corporate & Office Security","Guarding",26000,"per guard / month",4.9,317,"images/svc-corporate.jpg","Reception-trained guards who greet clients professionally while controlling access, parking and after-hours movement in corporate offices.",["Reception and concierge duties","Visitor management system","Parking and lift control","Fire-drill trained","English-speaking team leaders"],["Office access audit","Post orders written with your admin","Guards selected and briefed","Monthly service review"]),
SVC("residential-security","Apartment & Housing Society Security","Guarding",19500,"per guard / month",4.8,402,"images/svc-residential.jpg","Gate guards, lift-lobby cover and rooftop checks for apartment buildings and housing societies, with a residents' complaint line.",["Gate and garage control","Delivery and guest verification","Rooftop and stairwell rounds","Residents' hotline number","Festival and Eid cover included"],["Society committee meeting","Gate rules and timings agreed","Guards posted within 72 hours","Monthly committee report"]),
SVC("warehouse-security","Warehouse & Godown Security","Guarding",24000,"per guard / month",4.8,176,"images/svc-warehouse.jpg","Gate pass control, loading supervision and seal verification that protects stock from the gate to the racking.",["Gate pass and challan checking","Loading and unloading supervision","Seal and lock verification","CCTV room operator option","Stock-movement logbook"],["Stock-flow and gate audit","Checkpoint and seal procedure set","Guards and operator posted","Weekly exception report"]),
SVC("retail-security","Retail & Showroom Loss Prevention","Guarding",21000,"per guard / month",4.7,158,"images/svc-retail.jpg","Plain-clothes and uniformed loss-prevention officers for showrooms and supermarkets, trained in polite customer interaction.",["Uniformed or plain-clothes officers","CCTV monitoring of aisles","Bag and exit checks","Staff theft-awareness briefing","Incident evidence handling"],["Shrinkage and layout review","Officer posts and rotation plan","Team deployed discreetly","Monthly loss-prevention report"]),
SVC("hospital-school-security","Hospital & School Security","Guarding",20500,"per guard / month",4.9,243,"images/svc-hospital.jpg","Calm, courteous guards for hospitals, clinics and schools — emergency-lane control, student pickup verification and crowd management.",["Emergency and ambulance lane control","Student pickup verification","Female guards available","Queue and crowd management","First-aid trained team leaders"],["Sensitive-area walk-through","Pickup and visitor rules agreed","Guards briefed on courtesy standards","Term-wise service review"])];
const SECTORS=[
{id:"residential",name:"Residential & Housing Societies",img:"images/svc-guarding.jpg",clients:214,desc:"Gate guards, garage control and rooftop rounds for apartment buildings from Dhanmondi to Bashundhara, with a residents' hotline and monthly committee reports.",needs:["Gate & garage control","Guest verification","CCTV for lifts and parking"]},
{id:"corporate",name:"Corporate Offices & Banks",img:"images/sector-towers.jpg",clients:96,desc:"Reception-trained guards, biometric access and after-hours monitoring for offices and bank branches across Gulshan, Banani and Motijheel.",needs:["Biometric access","Visitor management","After-hours monitoring"]},
{id:"retail",name:"Retail, Showrooms & Malls",img:"images/sector-clothing.jpg",clients:78,desc:"Loss-prevention officers and aisle CCTV that cut shrinkage while keeping the shopping experience welcoming.",needs:["Loss prevention","Aisle CCTV","Exit checks"]},
{id:"warehouse",name:"Warehouses & Logistics",img:"images/sector-logistics.jpg",clients:64,desc:"Gate-pass discipline, loading supervision and perimeter systems for godowns in Tejgaon, Keraniganj and Gazipur edge.",needs:["Gate pass control","Loading supervision","Perimeter beams"]},
{id:"healthcare",name:"Hospitals & Clinics",img:"images/sector-lab.jpg",clients:41,desc:"Emergency-lane control, ward access and crowd management delivered with courtesy by first-aid trained teams.",needs:["Emergency lane control","Ward access","Crowd management"]},
{id:"education",name:"Schools & Universities",img:"images/sector-classroom.jpg",clients:53,desc:"Student pickup verification, campus patrols and event cover that parents and administrators can audit.",needs:["Pickup verification","Campus patrol","Event cover"]},
{id:"industrial",name:"Factories & Industrial Sites",img:"images/sector-industrial.jpg",clients:47,desc:"Boundary protection, worker entry control and night patrols for garments, accessories and light-engineering plants.",needs:["Boundary protection","Worker entry control","Night patrols"]},
{id:"construction",name:"Construction Sites & Plots",img:"images/svc-construction.jpg",clients:88,desc:"Material-theft prevention with night guards, solar cameras and checkpoint patrols for sites and vacant plots.",needs:["Night guards","Solar CCTV","Checkpoint patrols"]}];
const GUARDS=[
{id:1,name:"Md. Kamrul Hasan",role:"Senior Guard Supervisor",spec:"Corporate & Banks",exp:11,rating:4.9,shifts:2680,img:"images/guard-1.jpg",area:"Gulshan & Banani",bio:"Leads our Gulshan corporate teams; known for calm visitor handling and immaculate logbooks.",langs:"Bangla, English"},
{id:2,name:"Ariful Islam",role:"CCTV Control Room Operator",spec:"Monitoring & Alarms",exp:8,rating:4.9,shifts:2140,img:"images/guard-2.jpg",area:"Control Room, Karwan Bazar",bio:"Watches 300+ camera feeds a night and verifies every alarm before escalation.",langs:"Bangla, English"},
{id:3,name:"Tanvir Ahmed",role:"Night Patrol Team Leader",spec:"Patrol & Perimeter",exp:9,rating:4.8,shifts:2310,img:"images/guard-3.jpg",area:"Uttara & Airport",bio:"Runs mobile patrol routes across Uttara; checkpoint scans are never late on his watch.",langs:"Bangla"},
{id:4,name:"Rakibul Hasan",role:"Warehouse Security Lead",spec:"Warehouse & Logistics",exp:10,rating:4.8,shifts:1985,img:"images/guard-4.jpg",area:"Tejgaon & Keraniganj",bio:"Gate-pass and seal-verification specialist for godowns and distribution centres.",langs:"Bangla, Hindi"},
{id:5,name:"Hasan Mahmud",role:"Event Security Commander",spec:"Events & Crowds",exp:12,rating:4.9,shifts:1760,img:"images/guard-5.jpg",area:"All Dhaka (events)",bio:"Commands wedding, exhibition and corporate event teams of up to 60 guards.",langs:"Bangla, English"},
{id:6,name:"Farhana Rahman",role:"Female Guard Team Leader",spec:"Schools & Hospitals",exp:7,rating:4.9,shifts:1540,img:"images/guard-6.jpg",area:"Dhanmondi & Mohammadpur",bio:"Leads female guard teams for schools, clinics and family events with courtesy first.",langs:"Bangla, English"},
{id:7,name:"Nusrat Jahan",role:"Client Reporting Officer",spec:"Reports & Audits",exp:6,rating:4.8,shifts:1320,img:"images/guard-7.jpg",area:"Head Office, Dhanmondi",bio:"Turns patrol scans and incident logs into the monthly reports clients actually read.",langs:"Bangla, English"},
{id:8,name:"Shirin Akter",role:"Access Control Specialist",spec:"Biometrics & CCTV",exp:8,rating:4.8,shifts:1690,img:"images/guard-8.jpg",area:"Motijheel & Old Dhaka",bio:"Installs and supports biometric access and CCTV for offices across the old city.",langs:"Bangla, English"}];
const PRODUCTS=[
{id:"dome-4mp",name:"4MP Colour Night Dome Camera",cat:"Cameras",price:4850,old:6200,rating:4.8,stock:64,img:"images/prod-dome.jpg",desc:"Ceiling dome with colour night vision to 20 m, built-in microphone and IP67 housing."},
{id:"bullet-5mp",name:"5MP Bullet Camera with Audio",cat:"Cameras",price:5650,old:7100,rating:4.8,stock:48,img:"images/svc-cctv.jpg",desc:"Outdoor bullet for gates and boundaries, 40 m infrared and two-way audio."},
{id:"ptz-mini",name:"Mini PTZ Camera 360°",cat:"Cameras",price:8900,old:11200,rating:4.7,stock:23,img:"images/svc-perimeter.jpg",desc:"Pan-tilt-zoom camera that follows movement across yards and parking areas."},
{id:"nvr-8ch",name:"8-Channel NVR with 2TB HDD",cat:"Recording",price:14800,old:18500,rating:4.9,stock:31,img:"images/prod-desk.jpg",desc:"Records 8 cameras for roughly 30 days, mobile app and HDMI output included."},
{id:"nvr-16ch",name:"16-Channel NVR with 4TB HDD",cat:"Recording",price:23500,old:29000,rating:4.8,stock:17,img:"images/control.jpg",desc:"For buildings and warehouses that need a month of footage from 16 cameras."},
{id:"fingerprint",name:"Fingerprint Access Reader",cat:"Access Control",price:9800,old:12500,rating:4.7,stock:39,img:"images/svc-access.jpg",desc:"Fingerprint, card and PIN entry with attendance export for up to 1,000 users."},
{id:"mag-lock",name:"Magnetic Door Lock 280kg",cat:"Access Control",price:3400,old:4300,rating:4.6,stock:72,img:"images/prod-panel.jpg",desc:"Fail-safe magnetic lock with bracket, exit button and door sensor."},
{id:"floodlight",name:"Motion Floodlight with Siren",cat:"Lighting & Alarms",price:2750,old:3500,rating:4.6,stock:58,img:"images/prod-floodlight.jpg",desc:"30W LED floodlight that switches on with movement and sounds a deterrent siren."},
{id:"alarm-kit",name:"Wireless Intrusion Alarm Kit",cat:"Lighting & Alarms",price:11900,old:14900,rating:4.7,stock:26,img:"images/prod-app.jpg",desc:"Door sensors, motion detector and phone alerts for flats, shops and offices."},
{id:"video-doorbell",name:"Video Doorbell with App",cat:"Cameras",price:6450,old:8200,rating:4.6,stock:44,img:"images/prod-phone.jpg",desc:"See and speak to visitors from your phone, with motion recording to cloud or card."},
{id:"bodycam",name:"Guard Body Camera 1080p",cat:"Guard Equipment",price:7200,old:9100,rating:4.7,stock:35,img:"images/prod-action.jpg",desc:"Chest-mounted camera for patrol evidence, 10-hour battery and night mode."},
{id:"radio-pair",name:"Walkie-Talkie Pair (5 km)",cat:"Guard Equipment",price:5600,old:7000,rating:4.8,stock:51,img:"images/prod-payment.jpg",desc:"Licence-free radios for guard teams, with chargers and earpieces included."}];
const PLANS=[
{id:"watch-essential",name:"Watch Essential",monthly:6500,yearly:65000,pop:false,features:["24/7 remote CCTV monitoring","Alarm verification and call-down","Monthly activity summary","Incident clips kept 90 days","Email and phone support"]},
{id:"watch-complete",name:"Watch Complete",monthly:14500,yearly:145000,pop:true,features:["Everything in Watch Essential","Night patrol visits (3 per night)","Checkpoint scan reports","Priority incident response","Quarterly site security audit","Dedicated account manager"]},
{id:"watch-estate",name:"Watch Estate",monthly:32000,yearly:320000,pop:false,features:["Everything in Watch Complete","Dedicated guard team management","Access-control administration","Weekly supervisor inspections","Board-ready monthly reporting","Same-day emergency guard cover"]}];
const JOBS=[
{id:"guard-dhanmondi",title:"Security Guard — Apartment Buildings",area:"Dhanmondi",type:"Full-time",shift:"Day / Night rotation",salary:"৳18,000–22,000 / month",seats:12,desc:"Gate control, visitor logging and hourly patrol rounds for residential buildings. Training, uniform and meals on duty provided."},
{id:"guard-corporate",title:"Corporate Security Guard",area:"Gulshan",type:"Full-time",shift:"Day",salary:"৳22,000–26,000 / month",seats:6,desc:"Reception and access control for corporate offices. Basic English and a smart appearance are required."},
{id:"female-guard",title:"Female Security Guard",area:"Uttara",type:"Full-time",shift:"Day",salary:"৳19,000–23,000 / month",seats:8,desc:"School and clinic postings with student pickup verification and visitor guidance. Female team leaders on every site."},
{id:"cctv-operator",title:"CCTV Control Room Operator",area:"Karwan Bazar",type:"Full-time",shift:"Night",salary:"৳24,000–30,000 / month",seats:4,desc:"Monitor live feeds, verify alarms and coordinate patrol response from our Dhaka control room."},
{id:"patrol-rider",title:"Night Patrol Rider",area:"Mirpur",type:"Full-time",shift:"Night",salary:"৳23,000–28,000 / month",seats:5,desc:"Motorcycle patrol between client sites with checkpoint scanning. Valid driving licence required; fuel and maintenance covered."},
{id:"cctv-technician",title:"CCTV Installation Technician",area:"All Dhaka",type:"Full-time",shift:"Day",salary:"৳26,000–34,000 / month",seats:3,desc:"Install cameras, NVRs and access readers with neat cabling. Experience with IP cameras preferred."},
{id:"supervisor",title:"Site Supervisor",area:"Bashundhara R/A",type:"Full-time",shift:"Rotation",salary:"৳32,000–40,000 / month",seats:2,desc:"Lead guard teams across housing-society sites, audit logbooks and handle resident complaints."},
{id:"event-guard",title:"Event Security Guard (Part-time)",area:"All Dhaka",type:"Part-time",shift:"Event-based",salary:"৳1,800–2,500 / event",seats:20,desc:"Weddings, exhibitions and corporate events. Weekend availability and a presentable appearance required."}];
const POSTS=[
{id:"camera-placement",title:"Where Cameras Actually Need to Go: A Dhaka Site Survey Guide",cat:"CCTV",date:"2026-12-20",mins:6,img:"images/svc-cctv.jpg",excerpt:"Gates, lift lobbies and the dark corner behind the generator — the spots our surveyors check first, and the mistakes that leave blind spots.",body:["Most CCTV disappointment comes from placement, not camera quality. A 4MP camera facing a bright gate will silhouette every face, while the same camera angled across the entry captures number plates and faces clearly.","Our surveyors walk the site the way an intruder would: boundary wall, garage ramp, stairwell, rooftop door. Cameras go where people must pass, not where walls are convenient, and every entry point gets one camera looking in and, where possible, one looking out.","Before signing any quotation, ask for a camera map drawn on your floor plan and a night-time test recording. If a company will not show you both, keep looking."]},
{id:"guard-logbook",title:"The Logbook Test: How to Tell If Your Guards Are Really Patrolling",cat:"Guarding",date:"2026-12-12",mins:5,img:"images/blog-2.jpg",excerpt:"Checkpoint scans, visitor entries and supervisor signatures — simple checks any building committee can run this week.",body:["A guard who patrols leaves evidence. Checkpoint scans at the rooftop, garage and meter room should appear at irregular times through the night, not in a neat row written at dawn.","Check the visitor log against your own memory: deliveries you received, guests who visited. Gaps mean the gate is being waved through, and that is exactly how theft enters apartment buildings.","Our clients receive patrol scans and gate photographs on their phones every morning. If your current company cannot show you last night's rounds, that silence is your answer."]},
{id:"monitoring-vs-guards",title:"Monitoring, Guards, or Both? Honest Maths for Dhaka Premises",cat:"Monitoring",date:"2026-11-30",mins:7,img:"images/control.jpg",excerpt:"A night guard, a monitored camera system and a patrol package cost very different amounts. Here is how to choose for your risk.",body:["A single night guard costs roughly ৳20,000 a month and can be in one place at a time. Remote monitoring of eight cameras costs about a third of that and watches every entry simultaneously, but cannot physically stop anyone.","For most shops and offices, monitored CCTV plus a patrol response is the strongest taka-for-taka combination. For housing societies and hospitals, people on the ground remain essential for crowd and visitor control.","The honest answer depends on what you are protecting and when it is vulnerable. A free site survey should give you all three options priced side by side — ours does."]},
{id:"eid-security",title:"Eid and Long Holidays: Securing Empty Flats and Closed Offices",cat:"Advice",date:"2026-11-18",mins:4,img:"images/blog-5.jpg",excerpt:"When Dhaka empties for Eid, empty premises need a plan: lights, locks, neighbour contacts and patrol visits.",body:["Burglars read the same signals you do: dark windows, piled-up newspapers and a gate that never opens. Timers on two lights and a neighbour collecting deliveries remove most of those signals.","Tell your building guard your travel dates in writing and leave a local contact number. For offices, move cash and laptops off site and confirm the alarm call-down list still reaches someone in Dhaka.","Our holiday patrol package adds extra nightly visits and gate photographs for the Eid week, so you can enjoy the village trip without checking your phone every hour."]},
{id:"access-control-guide",title:"Fingerprint, Face or Card? Choosing Access Control for Your Office",cat:"Access Control",date:"2026-11-02",mins:6,img:"images/blog-3.jpg",excerpt:"Attendance accuracy, hygiene, speed and cost — a practical comparison for offices of 10 to 500 staff.",body:["Fingerprint readers remain the best value for most Dhaka offices: fast, hard to share, and attendance reports export straight to payroll. Face recognition wins where hygiene or gloves matter, such as clinics and food factories.","Cards are cheapest but get lent to colleagues, which quietly destroys attendance accuracy. PINs alone should never protect a server room or cash office.","Whatever you choose, insist on battery backup. Load-shedding that unlocks every door is not access control, it is decoration."]},
{id:"warehouse-theft",title:"Stopping Warehouse Theft at the Gate: Passes, Seals and Supervision",cat:"Business",date:"2026-10-20",mins:6,img:"images/sector-logistics.jpg",excerpt:"Most stock loss leaves through the front gate with paperwork. Gate-pass discipline is cheaper than any camera.",body:["Warehouse theft rarely looks like a break-in. It looks like an extra carton on a genuine challan, a seal replaced after loading, or a gate pass signed without counting.","The fix is procedural: numbered gate passes, seal numbers photographed at loading and verified at the gate, and a guard who supervises loading rather than chatting at the tea stall.","Cameras over the loading bay turn disputes into evidence. Together, procedure plus footage typically cuts shrinkage within the first month."]}];
const REVIEWS=[
{name:"Engr. Shahriar Kabir",area:"Bashundhara R/A",svc:"Apartment Security",stars:5,text:"Our society switched to SecureWatch after two thefts. Gate discipline changed within a week and the morning patrol report is now a committee habit."},
{name:"Farzana Rahman",area:"Gulshan",svc:"Corporate Security",stars:5,text:"Reception guards who greet clients by name and still check every visitor. Our admin team finally stopped handling gate complaints."},
{name:"Md. Delwar Hossain",area:"Tejgaon",svc:"Warehouse Security",stars:5,text:"Gate-pass and seal checking caught discrepancies in the first month that paid for a year of the contract. Very professional supervision."},
{name:"Dr. Nusrat Chowdhury",area:"Dhanmondi",svc:"Hospital Security",stars:5,text:"Emergency lane stays clear, ward visitors are managed politely, and female guards made our maternity floor families much calmer."},
{name:"Tanisha Rahman",area:"Uttara",svc:"CCTV + Monitoring",stars:4,text:"Cameras installed in one day with neat cabling. The control room called us twice for genuine night alerts — that is exactly what we pay for."},
{name:"Abdul Karim",area:"Old Dhaka",svc:"Night Patrol",stars:5,text:"Our godown gets five patrol visits a night with photographs. Stock loss has stopped and insurance renewed without argument."}];
const FAQS=[
{q:"Are your guards police-verified?",a:"Yes. Every guard is police-verified, NID-checked and reference-checked before posting, and re-verified annually. Verification summaries are available to clients on request."},
{q:"How fast can guards start at our site?",a:"For most Dhaka sites we can post trained guards within 72 hours of agreement. Event teams can be arranged with 48 hours' notice; emergency cover is available the same day in our coverage areas."},
{q:"What happens if a guard is absent?",a:"Our duty officer arranges a replacement guard within 4 hours at no extra charge. Absence and replacement are recorded in your daily report."},
{q:"Can you monitor cameras we already have?",a:"In most cases, yes. If your NVR supports remote viewing we connect it to our control room; otherwise we add a small bridge device during the free site survey."},
{q:"How do I pay?",a:"Monthly contracts are invoiced and payable by bank transfer, bKash, Nagad or card. Shop orders and survey bookings can be paid by bKash, Nagad, card or cash. Promo codes WATCH20, FIRSTWATCH and SAFE10 apply where eligible."},
{q:"Do you provide female guards?",a:"Yes, for schools, hospitals, family events and residential sites, led by female team leaders on every posting."},
{q:"What does the free site survey include?",a:"A walk-through of entry points and blind spots, guard-strength recommendation, camera map and a fixed written quotation — with no obligation to proceed."},
{q:"Can I see patrol and incident reports?",a:"Yes. Clients receive daily patrol summaries and can view patrol and incident reports anytime in the dashboard after logging in."}];

/* ---------- state ---------- */
const session=()=>store.get("session",null);
const users=()=>store.get("users",[]);
const cart=()=>store.get("cart",{});
const favs=()=>store.get("favs",{svc:[],guard:[],prod:[]});
function saveCart(c){store.set("cart",c);updateBadges()}
function cartCount(){return Object.values(cart()).reduce((a,b)=>a+b,0)}
function updateBadges(){const b=$("#cartBadge");if(b){b.textContent=cartCount();b.style.display=cartCount()?"":"none"}}
function toggleFav(kind,id){const f=favs();const i=f[kind].indexOf(id);if(i>=0)f[kind].splice(i,1);else f[kind].push(id);store.set("favs",f);return i<0}
function requireLogin(next){if(session())return true;toast("Please log in first — it takes a minute.",true);location.href="login.html?next="+encodeURIComponent(next||location.pathname.split("/").pop());return false}
const svcById=id=>SERVICES.find(s=>s.id===id),prodById=id=>PRODUCTS.find(p=>p.id===id),guardById=id=>GUARDS.find(g=>g.id===id);
const qs=new URLSearchParams(location.search);

/* ---------- shell ---------- */
function shell(page,inner){
  const u=session();
  const links=[["index","Home"],["services","Services"],["sectors","Sectors"],["quote","Quote Builder"],["plans","Monitoring Plans"],["guards","Our Guards"],["shop","Equipment Shop"],["careers","Careers"],["blog","Advice"]];
  document.documentElement.dataset.theme=store.get("theme","light");
  $("#app").innerHTML=`
  <div class="topbar"><div class="wrap"><span><span style="color:#2ecc71">●</span> Control room live — 24/7 monitoring &amp; emergency guard cover across Dhaka</span><span>Hotline <a href="tel:+8801700000000">+880 1700-000000</a> · 24 hours</span></div></div>
  <header class="site"><div class="wrap nav">
    <a class="logo" href="index.html"><span class="mark">◉</span><span>Secure<span>Watch</span><small>Guarding · CCTV · Monitoring</small></span></a>
    <nav class="navlinks" id="navlinks">${links.map(([p,l])=>`<a href="${p}.html" class="${p===page?"active":""}">${l}</a>`).join("")}</nav>
    <button class="iconbtn" id="themeBtn" title="Toggle dark / light theme" aria-label="Toggle theme">◐</button>
    <button class="iconbtn" id="cartBtn" title="Shopping cart" aria-label="Cart">🛒<span class="badge" id="cartBadge"></span></button>
    ${u?`<a class="btn small" href="dashboard.html">Dashboard</a>`:`<a class="btn small" href="login.html">Log In</a>`}
    <button class="iconbtn" id="menuBtn" aria-label="Menu">☰</button>
  </div></header>
  ${inner}
  <footer class="site"><div class="wrap">
    <div class="fgrid">
      <div><h3>◉ SecureWatch</h3><p>Dhaka's guarding, CCTV and 24/7 monitoring company. Police-verified guards, a live control room and written reports clients can audit.</p><p><a href="tel:+8801700000000">📞 +880 1700-000000</a><a href="mailto:hello@securewatch.com.bd">✉️ hello@securewatch.com.bd</a></p><p>Level 6, House 21, Road 7, Dhanmondi, Dhaka 1205</p></div>
      <div><h3>Popular Services</h3>${SERVICES.slice(0,6).map(s=>`<a href="service.html?id=${s.id}">${s.name}</a>`).join("")}</div>
      <div><h3>Company</h3><a href="about.html">About Us</a><a href="sectors.html">Sectors We Protect</a><a href="guards.html">Our Guards</a><a href="areas.html">Coverage Areas</a><a href="careers.html">Careers</a><a href="faq.html">FAQs</a></div>
      <div><h3>Support</h3><a href="booking.html">Book a Site Survey</a><a href="quote.html">Quote Builder</a><a href="plans.html">Monitoring Plans</a><a href="shop.html">Equipment Shop</a><a href="contact.html">Contact Us</a><a href="dashboard.html">Client Dashboard</a></div>
    </div>
    <div class="copy"><span>© 2026 SecureWatch Ltd. All rights reserved.</span><span>Trade Licence TRAD/DNCC/045678/2026 · Serving 20 Dhaka areas · Control room: Karwan Bazar</span></div>
  </div></footer>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="cartDrawer" aria-label="Shopping cart"></aside>
  <div class="modal" id="modal"><div class="box" id="modalBox"></div></div>
  <div id="toasts"></div>`;
  $("#themeBtn").onclick=()=>{const t=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=t;store.set("theme",t);toast(t==="dark"?"Dark theme on":"Light theme on")};
  $("#menuBtn").onclick=()=>$("#navlinks").classList.toggle("open");
  $("#cartBtn").onclick=openCart;
  $("#scrim").onclick=closeOverlays;
  $("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeOverlays()});
  updateBadges();
}
function closeOverlays(){$("#cartDrawer").classList.remove("open");$("#scrim").classList.remove("on");$("#modal").classList.remove("on")}
function openModal(html){$("#modalBox").innerHTML=html;$("#modal").classList.add("on");$("#scrim").classList.add("on")}
function pageHero(eyebrow,title,sub){return `<div class="pagehero"><div class="wrap"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p style="max-width:44em;color:#c3d2df;margin:0">${sub}</p></div></div>`}
function svcCard(s){
  const f=favs().svc.includes(s.id);
  return `<article class="card rel"><button class="fav ${f?"on":""}" data-fav-svc="${s.id}" title="Save to favourites" aria-label="Favourite">${f?"♥":"♡"}</button>
  <a href="service.html?id=${s.id}"><img class="thumb" src="${s.img}" alt="${esc(s.name)}"></a>
  <div class="body"><span class="tag">${s.cat}</span><h3><a href="service.html?id=${s.id}" style="color:inherit">${s.name}</a></h3>
  <div class="meta"><span class="stars">${stars(s.rating)}</span> ${s.rating} (${s.reviews} reviews)</div>
  <p class="meta" style="flex:1">${s.blurb}</p>
  <div class="price">${taka(s.price)} <span class="old" style="text-decoration:none">${s.unit}</span></div>
  <div style="display:flex;gap:9px;flex-wrap:wrap"><a class="btn small" href="booking.html?service=${s.id}">Book Survey</a><a class="btn ghost small" href="service.html?id=${s.id}">Details</a></div></div></article>`;
}
function bindFavSvc(root=document){$$("[data-fav-svc]",root).forEach(b=>b.onclick=()=>{const on=toggleFav("svc",b.dataset.favSvc);b.classList.toggle("on",on);b.textContent=on?"♥":"♡";toast(on?"Saved to favourites":"Removed from favourites")})}
function prodCard(p){
  const f=favs().prod.includes(p.id);
  return `<article class="card rel"><button class="fav ${f?"on":""}" data-fav-prod="${p.id}" title="Save to wishlist" aria-label="Wishlist">${f?"♥":"♡"}</button>
  <img class="thumb" src="${p.img}" alt="${esc(p.name)}">
  <div class="body"><span class="tag">${p.cat}</span><h3>${p.name}</h3>
  <div class="meta"><span class="stars">${stars(p.rating)}</span> ${p.rating} · ${p.stock>0?p.stock+" in stock":"Out of stock"}</div>
  <p class="meta" style="flex:1">${p.desc}</p>
  <div><span class="price">${taka(p.price)}</span> <span class="old">${taka(p.old)}</span></div>
  <button class="btn small" data-add="${p.id}" ${p.stock?"":"disabled"}>Add to Cart</button></div></article>`;
}
function bindProd(root=document){
  $$("[data-add]",root).forEach(b=>b.onclick=()=>{const c=cart();c[b.dataset.add]=(c[b.dataset.add]||0)+1;saveCart(c);toast(prodById(b.dataset.add).name+" added to cart")});
  $$("[data-fav-prod]",root).forEach(b=>b.onclick=()=>{const on=toggleFav("prod",b.dataset.favProd);b.classList.toggle("on",on);b.textContent=on?"♥":"♡";toast(on?"Saved to wishlist":"Removed from wishlist")});
}
function cartTotals(promo){
  const c=cart();let sub=0;const lines=Object.entries(c).map(([id,q])=>{const p=prodById(id);sub+=p.price*q;return{p,q}});
  const off=promo&&PROMOS[promo]?sub*PROMOS[promo].off:0;
  const delivery=sub===0?0:(sub-off>=10000?0:120);
  return{lines,sub,off,delivery,total:sub-off+delivery};
}
function openCart(){
  const t=cartTotals(store.get("cartPromo",""));
  $("#cartDrawer").innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0">Your Cart</h2><button class="iconbtn" onclick="closeOverlays()" aria-label="Close">✕</button></div>
  ${t.lines.length?t.lines.map(({p,q})=>`<div style="display:flex;gap:12px;margin:16px 0;align-items:center"><img src="${p.img}" alt="" style="width:64px;height:52px;object-fit:cover;border-radius:9px">
    <div style="flex:1"><b>${p.name}</b><div class="meta">${taka(p.price)} each</div>
    <span class="qty"><button data-dec="${p.id}">−</button><b>${q}</b><button data-inc="${p.id}">+</button></span></div>
    <b>${taka(p.price*q)}</b></div>`).join("")+`
    <div class="field"><label>Promo code</label><div style="display:flex;gap:8px"><input id="promoIn" placeholder="WATCH20" value="${esc(store.get("cartPromo",""))}"><button class="btn dark small" id="promoBtn">Apply</button></div></div>
    <table><tr><td>Subtotal</td><td style="text-align:right">${taka(t.sub)}</td></tr>
    ${t.off?`<tr><td>Promo discount</td><td style="text-align:right">−${taka(t.off)}</td></tr>`:""}
    <tr><td>Delivery in Dhaka</td><td style="text-align:right">${t.delivery?taka(t.delivery):"Free"}</td></tr>
    <tr><th>Total</th><th style="text-align:right">${taka(t.total)}</th></tr></table>
    <a class="btn" style="display:block;text-align:center;margin-top:16px" href="checkout.html">Go to Checkout</a>
    <a class="btn ghost" style="display:block;text-align:center;margin-top:9px" href="shop.html">Continue Shopping</a>`
  :`<div class="empty"><p style="font-size:42px;margin:10px">🛒</p><p>Your cart is empty.</p><a class="btn" href="shop.html">Browse Equipment</a></div>`}`;
  $("#cartDrawer").classList.add("open");$("#scrim").classList.add("on");
  $$("[data-inc]").forEach(b=>b.onclick=()=>{const c=cart();c[b.dataset.inc]++;saveCart(c);openCart()});
  $$("[data-dec]").forEach(b=>b.onclick=()=>{const c=cart();c[b.dataset.dec]--;if(c[b.dataset.dec]<=0)delete c[b.dataset.dec];saveCart(c);openCart()});
  const pb=$("#promoBtn");if(pb)pb.onclick=()=>{const code=$("#promoIn").value.trim().toUpperCase();
    if(PROMOS[code]){store.set("cartPromo",code);toast(PROMOS[code].label)}else{store.set("cartPromo","");toast("That promo code is not valid.",true)}openCart()};
}
window.closeOverlays=closeOverlays;

/* ---------- home ---------- */
function pageIndex(){
  shell("index",`
  <div class="hero"><div class="wrap">
    <div class="eyebrow">Guarding · CCTV · 24/7 Monitoring — Dhaka</div>
    <h1>Guards on the gate. Eyes on every camera. Reports in your pocket.</h1>
    <p>SecureWatch protects 680+ homes, offices, warehouses and institutions across Dhaka with police-verified guards, professionally installed CCTV and a control room that never sleeps.</p>
    <div class="cta"><a class="btn" href="booking.html">Book a Free Site Survey</a><a class="btn cyan" href="quote.html">Build My Quote</a><a class="btn ghost" style="color:#fff;border-color:#5b6a77" href="tel:+8801700000000">📞 +880 1700-000000</a></div>
    <div class="console">
      <div><b><span class="dot"></span>Live</b><span>Control room, Karwan Bazar</span></div>
      <div><b>1,240+</b><span>Guards on duty today</span></div>
      <div><b>8,600+</b><span>Cameras monitored nightly</span></div>
      <div><b>4.9 ★</b><span>From 3,050 client reviews</span></div>
    </div>
  </div></div>
  <section><div class="wrap">
    <div class="eyebrow">What we do</div><h2 class="sec">Security services, priced in the open</h2>
    <p class="sub">No hidden charges and no vague quotations. Every service below shows its starting price, and your free site survey ends with a fixed written quote.</p>
    <div class="grid">${SERVICES.slice(0,6).map(svcCard).join("")}</div>
    <p style="margin-top:24px"><a class="btn dark" href="services.html">See All 12 Services</a></p>
  </div></section>
  <section class="alt"><div class="wrap two">
    <div><div class="eyebrow">Why SecureWatch</div><h2 class="sec">A control room behind every guard</h2>
    <p class="sub">Most guarding companies send a man and a logbook. We send a system: vetted guards, checkpoint patrol scans, monitored cameras and a duty officer who answers at 3 am.</p>
    <div class="grid2" style="grid-template-columns:1fr 1fr">
      ${[["🛡️","Police-verified guards","NID, police verification and reference checks before posting, renewed every year."],
         ["◉","Live control room","Operators verify every alarm on camera before calling you or dispatching patrol."],
         ["📍","Checkpoint patrol scans","GPS-stamped rounds you can audit from your dashboard every morning."],
         ["🔁","4-hour replacement","If a guard is absent, a replacement is on post within 4 hours, free of charge."]]
        .map(([i,t,d])=>`<div class="panel"><h3 style="margin:0 0 6px">${i} ${t}</h3><p class="meta" style="margin:0">${d}</p></div>`).join("")}
    </div></div>
    <img src="images/control.jpg" alt="SecureWatch control room operator at dual monitors" style="width:100%;height:100%;min-height:340px;object-fit:cover;border-radius:14px">
  </div></section>
  <section><div class="wrap">
    <div class="eyebrow">Sectors</div><h2 class="sec">Who we protect</h2>
    <p class="sub">From housing societies to hospitals, each sector gets post orders written for its risks — not a generic guard at a generic gate.</p>
    <div class="grid">${SECTORS.slice(0,4).map(s=>`<article class="card"><a href="sectors.html"><img class="thumb" src="${s.img}" alt="${esc(s.name)}"></a><div class="body"><h3>${s.name}</h3><p class="meta" style="flex:1">${s.desc}</p><span class="tag amber">${s.clients} clients protected</span></div></article>`).join("")}</div>
    <p style="margin-top:24px"><a class="btn dark" href="sectors.html">Explore All Sectors</a></p>
  </div></section>
  <section class="alt"><div class="wrap">
    <div class="eyebrow">Client reviews</div><h2 class="sec">Trusted across Dhaka</h2>
    <p class="sub">Building committees, office admins and warehouse managers on what changed after SecureWatch took over.</p>
    <div class="grid">${REVIEWS.map(r=>`<article class="card review"><div class="body"><div style="display:flex;gap:12px;align-items:center"><span class="avatar">${r.name.split(" ").map(w=>w[0]).slice(0,2).join("")}</span><div><b>${r.name}</b><div class="meta">${r.area} · ${r.svc}</div></div></div><span class="stars">${stars(r.stars)}</span><p class="meta" style="flex:1;margin:0">“${r.text}”</p></div></article>`).join("")}</div>
  </div></section>
  <section><div class="wrap"><div class="panel" style="background:var(--ink);color:#fff;text-align:center;padding:40px 24px">
    <h2 style="margin:0 0 8px">Not sure what your premises need?</h2>
    <p style="color:#c3d2df;max-width:38em;margin:0 auto 20px">Build an itemised estimate in two minutes, or book a free site survey and let a security consultant walk your boundary with you.</p>
    <a class="btn" href="quote.html">Build My Quote</a> <a class="btn ghost" style="color:#fff;border-color:#5b6a77" href="booking.html">Book Free Survey</a>
  </div></div></section>`);
  bindFavSvc();
}

/* ---------- services ---------- */
function pageServices(){
  shell("services",pageHero("Services","Guarding, CCTV & monitoring services","Twelve services with open starting prices. Search, filter by category, sort by price or rating, and save favourites for your quote.")+`
  <section><div class="wrap">
    <div class="toolbar">
      <input id="q" type="search" placeholder="Search services… e.g. night patrol">
      <select id="cat"><option value="">All categories</option>${[...new Set(SERVICES.map(s=>s.cat))].map(c=>`<option>${c}</option>`).join("")}</select>
      <select id="sort"><option value="pop">Sort: Most reviewed</option><option value="priceAsc">Price: Low to high</option><option value="priceDesc">Price: High to low</option><option value="rating">Highest rated</option><option value="name">Name A–Z</option></select>
      <button class="btn ghost small" id="viewBtn">List view</button>
    </div>
    <p class="meta" id="count"></p><div class="grid" id="list"></div>
  </div></section>`);
  let listView=false;
  function render(){
    const q=$("#q").value.toLowerCase(),cat=$("#cat").value,sort=$("#sort").value;
    let rows=SERVICES.filter(s=>(!cat||s.cat===cat)&&(s.name+" "+s.blurb+" "+s.cat).toLowerCase().includes(q));
    rows.sort((a,b)=>sort==="priceAsc"?a.price-b.price:sort==="priceDesc"?b.price-a.price:sort==="rating"?b.rating-a.rating:sort==="name"?a.name.localeCompare(b.name):b.reviews-a.reviews);
    $("#count").textContent=rows.length+" service"+(rows.length===1?"":"s")+" found";
    $("#list").className="grid"+(listView?" listview":"");
    $("#list").innerHTML=rows.length?rows.map(svcCard).join(""):`<div class="empty" style="grid-column:1/-1"><p>No services match that search.</p><button class="btn" id="resetBtn">Reset filters</button></div>`;
    bindFavSvc($("#list"));
    const rb=$("#resetBtn");if(rb)rb.onclick=()=>{$("#q").value="";$("#cat").value="";render()};
  }
  ["q","cat","sort"].forEach(id=>$("#"+id).addEventListener("input",render));
  $("#viewBtn").onclick=()=>{listView=!listView;$("#viewBtn").textContent=listView?"Grid view":"List view";render()};
  render();
}
function pageService(){
  const s=svcById(qs.get("id"))||SERVICES[0];
  const related=SERVICES.filter(x=>x.cat===s.cat&&x.id!==s.id).slice(0,3);
  shell("services",pageHero(s.cat,s.name,s.blurb)+`
  <section><div class="wrap two">
    <div>
      <img src="${s.img}" alt="${esc(s.name)}" style="width:100%;height:360px;object-fit:cover;border-radius:14px">
      <h2 class="sec" style="margin-top:28px">What is included</h2>
      <div class="grid2" style="grid-template-columns:1fr 1fr">${s.includes.map(i=>`<div class="panel" style="padding:15px 18px">✓ ${i}</div>`).join("")}</div>
      <h2 class="sec" style="margin-top:28px">How it works</h2>
      ${s.steps.map((st,i)=>`<div class="panel" style="margin-bottom:12px;display:flex;gap:16px;align-items:center"><span class="avatar">${i+1}</span><p style="margin:0">${st}</p></div>`).join("")}
    </div>
    <aside class="panel" style="position:sticky;top:96px">
      <span class="stars">${stars(s.rating)}</span> <b>${s.rating}</b> <span class="meta">(${s.reviews} reviews)</span>
      <div class="price" style="font-size:30px;margin:12px 0 2px">${taka(s.price)}</div>
      <p class="meta" style="margin:0 0 18px">${s.unit} · Free site survey · Fixed written quotation</p>
      <a class="btn" style="display:block;text-align:center" href="booking.html?service=${s.id}">Book Free Site Survey</a>
      <a class="btn ghost" style="display:block;text-align:center;margin-top:9px" href="quote.html">Estimate My Full Package</a>
      <a class="btn ghost" style="display:block;text-align:center;margin-top:9px" href="tel:+8801700000000">📞 Call +880 1700-000000</a>
      <p class="meta" style="margin:16px 0 0">Promo codes <b>WATCH20</b>, <b>FIRSTWATCH</b> and <b>SAFE10</b> apply at booking where eligible.</p>
    </aside>
  </div></section>
  ${related.length?`<section class="alt"><div class="wrap"><h2 class="sec">Related services</h2><div class="grid">${related.map(svcCard).join("")}</div></div></section>`:""}`);
  bindFavSvc();
}

/* ---------- sectors ---------- */
function pageSectors(){
  shell("sectors",pageHero("Sectors","Security written for your sector","Housing societies, hospitals, warehouses and schools each fail in different ways. Our post orders, patrol routes and camera maps are written per sector.")+`
  <section><div class="wrap"><div class="grid2">
  ${SECTORS.map(s=>`<article class="card"><img class="thumb" src="${s.img}" alt="${esc(s.name)}"><div class="body">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><h3>${s.name}</h3><span class="tag amber">${s.clients} clients</span></div>
    <p class="meta" style="flex:1">${s.desc}</p>
    <div class="chips">${s.needs.map(n=>`<span class="chip" style="cursor:default">${n}</span>`).join("")}</div>
    <div style="display:flex;gap:9px;flex-wrap:wrap"><a class="btn small" href="booking.html">Book Sector Survey</a><a class="btn ghost small" href="quote.html">Build Quote</a></div>
  </div></article>`).join("")}
  </div></div></section>`);
}

/* ---------- quote builder ---------- */
function pageQuote(){
  shell("quote",pageHero("Quote Builder","Build your security package","Choose guards, shifts, cameras and monitoring level. Your itemised estimate updates live — monthly cost and one-time installation separated.")+`
  <section><div class="wrap two">
    <div class="panel">
      <div class="field"><label>Premises type</label><select id="premises">
        <option value="Apartment building">Apartment building</option><option value="Office / corporate">Office / corporate</option>
        <option value="Shop / showroom">Shop / showroom</option><option value="Warehouse / godown">Warehouse / godown</option>
        <option value="Hospital / clinic">Hospital / clinic</option><option value="School / university">School / university</option>
        <option value="Factory">Factory</option><option value="Private house">Private house</option></select></div>
      <div class="field"><label>Entry points / gates: <span class="rangeval" id="gatesVal">1</span></label>
        <input type="range" id="gates" min="1" max="8" value="1"></div>
      <div class="field"><label>Guards per shift: <span class="rangeval" id="guardsVal">1</span></label>
        <input type="range" id="guards" min="0" max="20" value="1"></div>
      <div class="field"><label>Coverage hours</label><div class="chips" id="hours">
        <button class="chip" data-v="12">12 hours (day)</button><button class="chip on" data-v="24">24 hours</button><button class="chip" data-v="night">Night only (12h)</button></div></div>
      <div class="field"><label>CCTV cameras to install: <span class="rangeval" id="camsVal">4</span></label>
        <input type="range" id="cams" min="0" max="64" value="4"></div>
      <div class="field"><label>Access-control doors: <span class="rangeval" id="doorsVal">0</span></label>
        <input type="range" id="doors" min="0" max="20" value="0"></div>
      <div class="field"><label>Monitoring level</label><select id="monitoring">
        <option value="0">No monitoring — recording only</option>
        <option value="6500" selected>Watch Essential — 24/7 alarm verification (৳6,500/mo)</option>
        <option value="14500">Watch Complete — monitoring + night patrol (৳14,500/mo)</option>
        <option value="32000">Watch Estate — full managed security (৳32,000/mo)</option></select></div>
      <div class="field"><label>Contract length</label><div class="chips" id="term">
        <button class="chip" data-v="6">6 months</button><button class="chip on" data-v="12">12 months (−5%)</button><button class="chip" data-v="24">24 months (−10%)</button></div></div>
    </div>
    <aside class="panel" style="position:sticky;top:96px">
      <h3 style="margin:0 0 14px">Your estimate</h3><div id="quoteOut"></div>
      <button class="btn" id="saveQuote" style="display:block;width:100%;margin-top:16px">Save Quote Request</button>
      <a class="btn ghost" style="display:block;text-align:center;margin-top:9px" href="booking.html">Book Free Site Survey</a>
      <p class="meta">Final price is confirmed in a fixed written quotation after the free site survey. Guard rates include uniform, supervision and replacement cover.</p>
    </aside>
  </div></section>`);
  let hours="24",term=12,current=null;
  function chipGroup(id,cb){$$("#"+id+" .chip").forEach(c=>c.onclick=()=>{$$("#"+id+" .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");cb(c.dataset.v)})}
  chipGroup("hours",v=>{hours=v;render()});chipGroup("term",v=>{term=+v;render()});
  function render(){
    const gates=+$("#gates").value,guards=+$("#guards").value,cams=+$("#cams").value,doors=+$("#doors").value,mon=+$("#monitoring").value;
    $("#gatesVal").textContent=gates;$("#guardsVal").textContent=guards;$("#camsVal").textContent=cams;$("#doorsVal").textContent=doors;
    const shifts=hours==="24"?2:1, guardRate=hours==="night"?19500:22000;
    const guardCost=guards*shifts*guardRate, supervisor=guards*shifts>=4?8000:0;
    const discount=term===24?.10:term===12?.05:0;
    const monthlyRaw=guardCost+supervisor+mon, monthly=monthlyRaw*(1-discount);
    const camInstall=cams*4500, nvr=cams===0?0:cams<=8?14800:cams<=16?23500:42000, doorInstall=doors*18500;
    const install=camInstall+nvr+doorInstall;
    current={premises:$("#premises").value,gates,guards,hours,cams,doors,monitoring:mon,term,monthly:Math.round(monthly),install};
    $("#quoteOut").innerHTML=`<table>
      <tr><td>Guards (${guards} × ${shifts} shift${shifts>1?"s":""} × ${taka(guardRate)})</td><td style="text-align:right">${taka(guardCost)}/mo</td></tr>
      ${supervisor?`<tr><td>Supervisor visits</td><td style="text-align:right">${taka(supervisor)}/mo</td></tr>`:""}
      <tr><td>Monitoring</td><td style="text-align:right">${mon?taka(mon)+"/mo":"—"}</td></tr>
      ${discount?`<tr><td>Contract discount (${discount*100}%)</td><td style="text-align:right">−${taka(monthlyRaw*discount)}/mo</td></tr>`:""}
      <tr><th>Monthly total</th><th style="text-align:right">${taka(monthly)}/mo</th></tr>
      <tr><td>Cameras installed (${cams} × ${taka(4500)})</td><td style="text-align:right">${taka(camInstall)}</td></tr>
      <tr><td>NVR &amp; storage</td><td style="text-align:right">${taka(nvr)}</td></tr>
      <tr><td>Access-control doors (${doors})</td><td style="text-align:right">${taka(doorInstall)}</td></tr>
      <tr><th>One-time installation</th><th style="text-align:right">${taka(install)}</th></tr>
      <tr><td>First month total</td><td style="text-align:right"><b>${taka(monthly+install)}</b></td></tr></table>`;
  }
  ["premises","gates","guards","cams","doors","monitoring"].forEach(id=>$("#"+id).addEventListener("input",render));
  render();
  $("#saveQuote").onclick=()=>{
    if(!requireLogin("quote.html"))return;
    const quotes=store.get("quotes",[]);
    const q={ref:refCode("SWQ"),date:new Date().toISOString().slice(0,10),email:session().email,...current,status:"Quote requested"};
    quotes.push(q);store.set("quotes",quotes);
    toast("Quote request "+q.ref+" saved — see it in your dashboard.");
    openModal(`<h2 style="margin-top:0">Quote request saved</h2><p>Reference <b>${q.ref}</b> for your ${esc(q.premises.toLowerCase())}: <b>${taka(q.monthly)}/month</b> plus <b>${taka(q.install)}</b> installation.</p><p class="meta">Our consultant will confirm the fixed price after your free site survey.</p><a class="btn" href="booking.html">Book Free Survey</a> <button class="btn ghost" onclick="closeOverlays()">Close</button>`);
  };
}

/* ---------- booking wizard ---------- */
function pageBooking(){
  const pre=qs.get("service")||"";
  shell("booking",pageHero("Book a Site Survey","Free security assessment, booked in minutes","A consultant walks your premises, maps blind spots and leaves a fixed written quotation. No obligation, no pressure.")+`
  <section><div class="wrap" style="max-width:820px">
    <div class="steps" id="steps">${["Service & Area","Date & Time","Your Details","Review & Pay"].map((s,i)=>`<div class="step ${i===0?"on":""}">${i+1}. ${s}</div>`).join("")}</div>
    <div class="panel" id="wizard"></div>
  </div></section>`);
  const state={service:pre||SERVICES[0].id,area:"Gulshan",date:"",time:"10:00 AM",name:"",phone:"",email:"",address:"",notes:"",promo:"",pay:"bKash"};
  let step=0;
  const today=new Date().toISOString().slice(0,10);
  function totals(){const s=svcById(state.service);const fee=0;const off=0;return{s,fee,off,total:0}}
  function render(){
    $$("#steps .step").forEach((el,i)=>el.classList.toggle("on",i===step));
    const w=$("#wizard");
    if(step===0)w.innerHTML=`<h3 style="margin-top:0">What do you need assessed?</h3>
      <div class="field"><label>Service</label><select id="bSvc">${SERVICES.map(s=>`<option value="${s.id}" ${s.id===state.service?"selected":""}>${s.name} — from ${taka(s.price)} ${s.unit}</option>`).join("")}</select></div>
      <div class="field"><label>Area in Dhaka</label><select id="bArea">${AREAS.map(a=>`<option ${a===state.area?"selected":""}>${a}</option>`).join("")}</select></div>
      <div class="field"><label>Anything we should know? (optional)</label><textarea id="bNotes" rows="3" placeholder="e.g. Two gates, generator room at the back, guards needed from next month">${esc(state.notes)}</textarea></div>
      <button class="btn" id="next">Continue</button>`;
    if(step===1)w.innerHTML=`<h3 style="margin-top:0">Pick a survey date &amp; time</h3>
      <div class="field"><label>Date</label><input type="date" id="bDate" min="${today}" value="${state.date}"></div>
      <div class="field"><label>Time slot</label><div class="chips" id="bTimes">${["9:00 AM","10:00 AM","12:00 PM","2:00 PM","4:00 PM","6:00 PM"].map(t=>`<button class="chip ${t===state.time?"on":""}" data-v="${t}">${t}</button>`).join("")}</div></div>
      <p class="meta">Surveys take 30–45 minutes. Evening slots are ideal for checking night lighting and camera views.</p>
      <button class="btn ghost" id="back">Back</button> <button class="btn" id="next">Continue</button>`;
    if(step===2)w.innerHTML=`<h3 style="margin-top:0">Your details</h3>
      <div class="field"><label>Full name</label><input id="bName" value="${esc(state.name)}" placeholder="e.g. Md. Rahman Chowdhury"><div class="err" id="eName">Please enter your name.</div></div>
      <div class="field"><label>Mobile number</label><input id="bPhone" value="${esc(state.phone)}" placeholder="01XXXXXXXXX"><div class="err" id="ePhone">Enter a valid Bangladeshi mobile number (01 followed by 9 digits).</div></div>
      <div class="field"><label>Email</label><input id="bEmail" type="email" value="${esc(state.email)}" placeholder="you@example.com"><div class="err" id="eEmail">Enter a valid email address.</div></div>
      <div class="field"><label>Premises address</label><textarea id="bAddr" rows="2" placeholder="House, road, area">${esc(state.address)}</textarea><div class="err" id="eAddr">Please enter the premises address.</div></div>
      <button class="btn ghost" id="back">Back</button> <button class="btn" id="next">Review Booking</button>`;
    if(step===3){const s=svcById(state.service);
      w.innerHTML=`<h3 style="margin-top:0">Review your survey booking</h3>
      <table>
      <tr><td>Service</td><td style="text-align:right"><b>${s.name}</b></td></tr>
      <tr><td>Area</td><td style="text-align:right">${state.area}</td></tr>
      <tr><td>Date &amp; time</td><td style="text-align:right">${state.date} · ${state.time}</td></tr>
      <tr><td>Name</td><td style="text-align:right">${esc(state.name)}</td></tr>
      <tr><td>Mobile</td><td style="text-align:right">${esc(state.phone)}</td></tr>
      <tr><td>Address</td><td style="text-align:right">${esc(state.address)}</td></tr>
      <tr><td>Site survey fee</td><td style="text-align:right"><b>FREE</b></td></tr>
      <tr><td>Service starting price</td><td style="text-align:right">${taka(s.price)} ${s.unit}</td></tr></table>
      <div class="field" style="margin-top:18px"><label>Promo code (applies to your first contract invoice)</label>
        <div style="display:flex;gap:8px"><input id="bPromo" placeholder="WATCH20" value="${esc(state.promo)}"><button class="btn dark small" id="promoApply">Apply</button></div>
        <p class="meta" id="promoMsg">${state.promo&&PROMOS[state.promo]?PROMOS[state.promo].label+" on your first invoice.":"Try WATCH20, FIRSTWATCH or SAFE10."}</p></div>
      <div class="field"><label>Preferred payment method for your contract</label><div class="chips" id="bPay">
        ${["bKash","Nagad","Card","Cash"].map(p=>`<button class="chip ${p===state.pay?"on":""}" data-v="${p}">${p}</button>`).join("")}</div></div>
      <button class="btn ghost" id="back">Back</button> <button class="btn" id="confirm">Confirm Survey Booking</button>`;}
    const back=$("#back");if(back)back.onclick=()=>{step--;render()};
    const next=$("#next");if(next)next.onclick=()=>{
      if(step===0){state.service=$("#bSvc").value;state.area=$("#bArea").value;state.notes=$("#bNotes").value}
      if(step===1){state.date=$("#bDate").value;if(!state.date){toast("Please choose a survey date.",true);return}}
      if(step===2){state.name=$("#bName").value.trim();state.phone=$("#bPhone").value.trim();state.email=$("#bEmail").value.trim();state.address=$("#bAddr").value.trim();
        let ok=true;
        const chk=(id,valid)=>{$("#"+id).style.display=valid?"none":"block";if(!valid)ok=false};
        chk("eName",state.name.length>=3);chk("ePhone",/^01[3-9]\d{8}$/.test(state.phone));
        chk("eEmail",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email));chk("eAddr",state.address.length>=8);
        if(!ok){toast("Please fix the highlighted fields.",true);return}}
      step++;render();window.scrollTo({top:0,behavior:"smooth"})};
    $$("#bTimes .chip").forEach(c=>c.onclick=()=>{state.time=c.dataset.v;$$("#bTimes .chip").forEach(x=>x.classList.toggle("on",x===c))});
    $$("#bPay .chip").forEach(c=>c.onclick=()=>{state.pay=c.dataset.v;$$("#bPay .chip").forEach(x=>x.classList.toggle("on",x===c))});
    const pa=$("#promoApply");if(pa)pa.onclick=()=>{const code=$("#bPromo").value.trim().toUpperCase();
      if(PROMOS[code]){state.promo=code;toast(PROMOS[code].label)}else{state.promo="";toast("That promo code is not valid.",true)}render()};
    const cf=$("#confirm");if(cf)cf.onclick=()=>{
      const bookings=store.get("bookings",[]);
      const b={ref:refCode("SWB"),...state,serviceName:svcById(state.service).name,status:"Survey booked",created:new Date().toISOString().slice(0,10),email:session()?session().email:state.email};
      bookings.push(b);store.set("bookings",bookings);
      $("#wizard").innerHTML=`<div class="empty"><p style="font-size:46px;margin:6px">✓</p><h3>Survey booked — reference ${b.ref}</h3>
      <p>Our consultant will visit <b>${esc(b.address)}</b> on <b>${b.date}</b> at <b>${b.time}</b> and call <b>${esc(b.phone)}</b> before arriving.</p>
      <p class="meta">Preferred payment: ${b.pay}${b.promo?" · Promo "+b.promo+" noted for your first invoice":""}</p>
      <a class="btn" href="dashboard.html">View in Dashboard</a> <a class="btn ghost" href="services.html">Browse Services</a></div>`;
      toast("Survey booking "+b.ref+" confirmed")};
  }
  render();
}

/* ---------- shop & checkout ---------- */
function pageShop(){
  shell("shop",pageHero("Equipment Shop","Cameras, access control & guard equipment","The same equipment our technicians install, with Dhaka delivery and installation available on every order.")+`
  <section><div class="wrap">
    <div class="toolbar"><input id="q" type="search" placeholder="Search equipment… e.g. dome camera">
      <select id="cat"><option value="">All categories</option>${[...new Set(PRODUCTS.map(p=>p.cat))].map(c=>`<option>${c}</option>`).join("")}</select>
      <select id="sort"><option value="pop">Sort: Featured</option><option value="priceAsc">Price: Low to high</option><option value="priceDesc">Price: High to low</option><option value="rating">Highest rated</option></select>
      <button class="btn dark small" id="cartOpen">View Cart</button></div>
    <p class="meta" id="count"></p><div class="grid" id="list"></div>
  </div></section>`);
  function render(){
    const q=$("#q").value.toLowerCase(),cat=$("#cat").value,sort=$("#sort").value;
    let rows=PRODUCTS.filter(p=>(!cat||p.cat===cat)&&(p.name+" "+p.desc+" "+p.cat).toLowerCase().includes(q));
    rows.sort((a,b)=>sort==="priceAsc"?a.price-b.price:sort==="priceDesc"?b.price-a.price:sort==="rating"?b.rating-a.rating:0);
    $("#count").textContent=rows.length+" product"+(rows.length===1?"":"s")+" found · Free Dhaka delivery over ৳10,000";
    $("#list").innerHTML=rows.length?rows.map(prodCard).join(""):`<div class="empty" style="grid-column:1/-1"><p>No equipment matches that search.</p></div>`;
    bindProd($("#list"));
  }
  ["q","cat","sort"].forEach(id=>$("#"+id).addEventListener("input",render));
  $("#cartOpen").onclick=openCart;render();
}
function pageCheckout(){
  const t=cartTotals(store.get("cartPromo",""));
  shell("checkout",pageHero("Checkout","Complete your equipment order","Delivery across Dhaka within 24–48 hours. Installation can be added at your doorstep by our technicians.")+`
  <section><div class="wrap two">
    <div class="panel"><h3 style="margin-top:0">Delivery details</h3>
      <div class="field"><label>Full name</label><input id="cName" placeholder="Your name"><div class="err" id="eCName">Please enter your name.</div></div>
      <div class="field"><label>Mobile number</label><input id="cPhone" placeholder="01XXXXXXXXX"><div class="err" id="eCPhone">Enter a valid Bangladeshi mobile number.</div></div>
      <div class="field"><label>Delivery address</label><textarea id="cAddr" rows="2" placeholder="House, road, area, Dhaka"></textarea><div class="err" id="eCAddr">Please enter your delivery address.</div></div>
      <div class="field"><label>Payment method</label><div class="chips" id="cPay">${["bKash","Nagad","Card","Cash on Delivery"].map((p,i)=>`<button class="chip ${i===0?"on":""}" data-v="${p}">${p}</button>`).join("")}</div></div>
      <label style="display:flex;gap:9px;align-items:center;font-weight:600"><input type="checkbox" id="cInstall" style="width:auto"> Add professional installation visit (৳1,500)</label>
    </div>
    <aside class="panel"><h3 style="margin-top:0">Order summary</h3><div id="summary"></div>
      <button class="btn" id="place" style="display:block;width:100%;margin-top:16px">Place Order</button>
      <a class="btn ghost" style="display:block;text-align:center;margin-top:9px" href="shop.html">Back to Shop</a></aside>
  </div></section>`);
  let pay="bKash";
  $$("#cPay .chip").forEach(c=>c.onclick=()=>{pay=c.dataset.v;$$("#cPay .chip").forEach(x=>x.classList.toggle("on",x===c))});
  function summary(){
    const install=$("#cInstall").checked?1500:0;
    $("#summary").innerHTML=t.lines.length?`<table>${t.lines.map(({p,q})=>`<tr><td>${p.name} × ${q}</td><td style="text-align:right">${taka(p.price*q)}</td></tr>`).join("")}
      <tr><td>Subtotal</td><td style="text-align:right">${taka(t.sub)}</td></tr>
      ${t.off?`<tr><td>Promo (${esc(store.get("cartPromo",""))})</td><td style="text-align:right">−${taka(t.off)}</td></tr>`:""}
      <tr><td>Delivery</td><td style="text-align:right">${t.delivery?taka(t.delivery):"Free"}</td></tr>
      ${install?`<tr><td>Installation visit</td><td style="text-align:right">${taka(install)}</td></tr>`:""}
      <tr><th>Total</th><th style="text-align:right">${taka(t.total+install)}</th></tr></table>`
      :`<div class="empty"><p>Your cart is empty.</p><a class="btn" href="shop.html">Browse Equipment</a></div>`;
    $("#place").disabled=!t.lines.length;
  }
  $("#cInstall").onchange=summary;summary();
  $("#place").onclick=()=>{
    const name=$("#cName").value.trim(),phone=$("#cPhone").value.trim(),addr=$("#cAddr").value.trim();
    let ok=true;const chk=(id,v)=>{$("#"+id).style.display=v?"none":"block";if(!v)ok=false};
    chk("eCName",name.length>=3);chk("eCPhone",/^01[3-9]\d{8}$/.test(phone));chk("eCAddr",addr.length>=8);
    if(!ok){toast("Please fix the highlighted fields.",true);return}
    const install=$("#cInstall").checked?1500:0;
    const orders=store.get("orders",[]);
    const o={ref:refCode("SWO"),date:new Date().toISOString().slice(0,10),name,phone,address:addr,pay,
      items:t.lines.map(({p,q})=>({name:p.name,qty:q,price:p.price})),total:t.total+install,install:!!install,
      status:"Order confirmed",email:session()?session().email:""};
    orders.push(o);store.set("orders",orders);saveCart({});store.set("cartPromo","");
    openModal(`<div class="empty"><p style="font-size:44px;margin:4px">✓</p><h3>Order ${o.ref} confirmed</h3>
      <p>Total <b>${taka(o.total)}</b> by ${esc(pay)}. Delivery to ${esc(addr)} within 24–48 hours; we will call ${esc(phone)} before dispatch.</p>
      <a class="btn" href="dashboard.html">View in Dashboard</a> <button class="btn ghost" onclick="closeOverlays()">Close</button></div>`);
    toast("Order "+o.ref+" placed");
    $("#summary").innerHTML=`<div class="empty"><p>Order placed. Thank you.</p></div>`;$("#place").disabled=true;
  };
}

/* ---------- plans ---------- */
function pagePlans(){
  shell("plans",pageHero("Monitoring Plans","A control room watching when you cannot","Monthly or yearly billing, cancel anytime after the first term. Every plan includes alarm verification and a monthly activity summary.")+`
  <section><div class="wrap">
    <div style="text-align:center;margin-bottom:28px"><span class="toggle"><button id="mBtn" class="on">Monthly</button><button id="yBtn">Yearly — save 2 months</button></span></div>
    <div class="grid" id="planGrid"></div>
    <div class="panel" style="margin-top:34px"><h3 style="margin-top:0">Savings calculator</h3>
      <p class="meta">Compare a night guard with monitored CCTV for your premises.</p>
      <div class="field"><label>Cameras you would monitor: <span class="rangeval" id="calcCamsVal">8</span></label>
      <input type="range" id="calcCams" min="2" max="32" value="8"></div>
      <p id="calcOut" style="font-weight:700"></p></div>
  </div></section>`);
  let yearly=false;
  function render(){
    $("#mBtn").classList.toggle("on",!yearly);$("#yBtn").classList.toggle("on",yearly);
    const sub=store.get("subscription",null);
    $("#planGrid").innerHTML=PLANS.map(p=>`<article class="card plan ${p.pop?"pop":""}"><div class="body">
      ${p.pop?`<span class="tag amber">Most popular</span>`:""}
      <h3>${p.name}</h3>
      <div class="price" style="font-size:30px">${taka(yearly?p.yearly:p.monthly)}<span class="old" style="text-decoration:none"> / ${yearly?"year":"month"}</span></div>
      ${yearly?`<span class="tag green">Save ${taka(p.monthly*12-p.yearly)} a year</span>`:""}
      <ul>${p.features.map(f=>`<li>${f}</li>`).join("")}</ul>
      ${sub&&sub.planId===p.id?`<span class="tag green">Your current plan</span><button class="btn ghost" data-cancel>Cancel plan</button>`
        :`<button class="btn" data-sub="${p.id}">Start ${p.name}</button>`}
    </div></article>`).join("");
    $$("[data-sub]").forEach(b=>b.onclick=()=>{
      if(!requireLogin("plans.html"))return;
      const p=PLANS.find(x=>x.id===b.dataset.sub);
      store.set("subscription",{planId:p.id,name:p.name,billing:yearly?"Yearly":"Monthly",price:yearly?p.yearly:p.monthly,since:new Date().toISOString().slice(0,10),email:session().email});
      toast(p.name+" activated — welcome to the control room.");render()});
    $$("[data-cancel]").forEach(b=>b.onclick=()=>{store.set("subscription",null);toast("Plan cancelled. Monitoring stops at the end of the paid period.");render()});
  }
  $("#mBtn").onclick=()=>{yearly=false;render()};$("#yBtn").onclick=()=>{yearly=true;render()};
  function calc(){const c=+$("#calcCams").value;$("#calcCamsVal").textContent=c;
    const guard=19500,mon=6500+Math.max(0,c-8)*350;
    $("#calcOut").textContent="Night guard: "+taka(guard)+"/month · Monitoring "+c+" cameras: about "+taka(mon)+"/month · You save roughly "+taka(guard-mon)+"/month, and every entry is watched at once."}
  $("#calcCams").addEventListener("input",calc);calc();render();
}

/* ---------- guards ---------- */
function pageGuards(){
  shell("guards",pageHero("Our Guards","Meet the team leaders","Supervisors, operators and specialists who run your sites. Every SecureWatch guard is police-verified, uniformed and supervised weekly.")+`
  <section><div class="wrap">
    <div class="toolbar"><input id="q" type="search" placeholder="Search by name, role or area…">
      <select id="spec"><option value="">All specialities</option>${[...new Set(GUARDS.map(g=>g.spec))].map(s=>`<option>${s}</option>`).join("")}</select>
      <select id="sort"><option value="rating">Sort: Highest rated</option><option value="exp">Most experienced</option><option value="shifts">Most shifts</option><option value="name">Name A–Z</option></select></div>
    <p class="meta" id="count"></p><div class="grid" id="list"></div>
  </div></section>`);
  function render(){
    const q=$("#q").value.toLowerCase(),spec=$("#spec").value,sort=$("#sort").value;
    let rows=GUARDS.filter(g=>(!spec||g.spec===spec)&&(g.name+" "+g.role+" "+g.area+" "+g.spec).toLowerCase().includes(q));
    rows.sort((a,b)=>sort==="exp"?b.exp-a.exp:sort==="shifts"?b.shifts-a.shifts:sort==="name"?a.name.localeCompare(b.name):b.rating-a.rating);
    $("#count").textContent=rows.length+" team leader"+(rows.length===1?"":"s")+" found";
    $("#list").innerHTML=rows.length?rows.map(g=>{
      const f=favs().guard.includes(g.id);
      return `<article class="card rel"><button class="fav ${f?"on":""}" data-fav-guard="${g.id}" title="Save to favourites" aria-label="Favourite">${f?"♥":"♡"}</button>
      <img class="thumb" src="${g.img}" alt="${esc(g.name)}" style="height:230px;object-position:top">
      <div class="body"><span class="tag">${g.spec}</span><h3>${g.name}</h3>
      <div class="meta">${g.role} · ${g.area}</div>
      <div class="meta"><span class="stars">${stars(g.rating)}</span> ${g.rating} · ${g.exp} years · ${g.shifts.toLocaleString()} shifts</div>
      <p class="meta" style="flex:1">${g.bio}</p>
      <div class="meta">Languages: ${g.langs}</div>
      <a class="btn small" href="booking.html">Request This Team</a></div></article>`}).join("")
      :`<div class="empty" style="grid-column:1/-1"><p>No team leaders match that search.</p></div>`;
    $$("[data-fav-guard]").forEach(b=>b.onclick=()=>{const on=toggleFav("guard",+b.dataset.favGuard);b.classList.toggle("on",on);b.textContent=on?"♥":"♡";toast(on?"Saved to favourites":"Removed from favourites")});
  }
  ["q","spec","sort"].forEach(id=>$("#"+id).addEventListener("input",render));render();
}

/* ---------- areas ---------- */
function pageAreas(){
  shell("areas",pageHero("Coverage Areas","Where SecureWatch operates","Guard posting within 72 hours and same-day emergency cover across 20 Dhaka areas, with patrol routes running every night.")+`
  <section><div class="wrap two">
    <div class="panel"><h3 style="margin-top:0">Check your area</h3>
      <div class="field"><label>Select or type your area</label>
      <input id="areaIn" list="areaList" placeholder="e.g. Bashundhara R/A"><datalist id="areaList">${AREAS.map(a=>`<option value="${a}">`).join("")}</datalist></div>
      <button class="btn" id="checkBtn">Check Coverage</button>
      <div id="areaOut" style="margin-top:18px"></div>
      <hr style="border:0;border-top:1px solid var(--border);margin:24px 0">
      <h3>Outside our areas?</h3><p class="meta">Join the waitlist and we will call you when patrol routes reach your neighbourhood.</p>
      <div class="field"><label>Your area</label><input id="waitArea" placeholder="e.g. Keraniganj South"></div>
      <div class="field"><label>Mobile number</label><input id="waitPhone" placeholder="01XXXXXXXXX"></div>
      <button class="btn dark" id="waitBtn">Join Waitlist</button>
    </div>
    <div><img src="images/area.jpg" alt="City skyline" style="width:100%;height:280px;object-fit:cover;border-radius:14px;margin-bottom:18px">
    <div class="chips">${AREAS.map(a=>`<button class="chip" data-area="${a}">${a}</button>`).join("")}</div></div>
  </div></section>`);
  function check(area){
    const found=AREAS.find(a=>a.toLowerCase()===String(area).trim().toLowerCase());
    $("#areaOut").innerHTML=found
      ?`<div class="panel" style="background:var(--surface2)"><b>✓ We cover ${found}.</b><p class="meta">Guards posted within 72 hours, CCTV installation within 48 hours, and night patrol routes run through ${found} every night.</p><a class="btn small" href="booking.html">Book Free Survey in ${found}</a></div>`
      :`<div class="panel" style="background:var(--surface2)"><b>Not yet on our patrol map.</b><p class="meta">We expand area by area so response times stay honest. Join the waitlist below and we will call you first.</p></div>`;
  }
  $("#checkBtn").onclick=()=>check($("#areaIn").value);
  $$("[data-area]").forEach(c=>c.onclick=()=>{$("#areaIn").value=c.dataset.area;check(c.dataset.area)});
  $("#waitBtn").onclick=()=>{
    const area=$("#waitArea").value.trim(),phone=$("#waitPhone").value.trim();
    if(area.length<3||!/^01[3-9]\d{8}$/.test(phone)){toast("Enter your area and a valid mobile number.",true);return}
    const wl=store.get("waitlist",[]);wl.push({area,phone,date:new Date().toISOString().slice(0,10)});store.set("waitlist",wl);
    toast("You are on the waitlist for "+area+". We will call "+phone+" when routes open.");
    $("#waitArea").value="";$("#waitPhone").value=""};
}

/* ---------- careers ---------- */
function pageCareers(){
  shell("careers",pageHero("Careers","Join the SecureWatch team","Uniform, training, meals on duty and salary paid on the 5th — every month, without chasing. Apply online and our HR team calls within 3 working days.")+`
  <section><div class="wrap">
    <div class="toolbar"><input id="q" type="search" placeholder="Search jobs… e.g. night patrol">
      <select id="type"><option value="">All types</option><option>Full-time</option><option>Part-time</option></select>
      <select id="shift"><option value="">All shifts</option><option>Day</option><option>Night</option><option>Rotation</option><option>Event-based</option></select>
      <select id="sort"><option value="seats">Sort: Most openings</option><option value="title">Title A–Z</option></select></div>
    <p class="meta" id="count"></p><div class="grid2" id="list"></div>
  </div></section>`);
  function render(){
    const q=$("#q").value.toLowerCase(),type=$("#type").value,shift=$("#shift").value,sort=$("#sort").value;
    let rows=JOBS.filter(j=>(!type||j.type===type)&&(!shift||j.shift.includes(shift))&&(j.title+" "+j.area+" "+j.desc).toLowerCase().includes(q));
    rows.sort((a,b)=>sort==="title"?a.title.localeCompare(b.title):b.seats-a.seats);
    $("#count").textContent=rows.length+" opening"+(rows.length===1?"":"s")+" · "+rows.reduce((a,j)=>a+j.seats,0)+" positions";
    $("#list").innerHTML=rows.length?rows.map(j=>`<article class="card"><div class="body">
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><h3>${j.title}</h3><span class="tag green">${j.seats} openings</span></div>
      <div class="meta">📍 ${j.area} · ${j.type} · ${j.shift} shift</div>
      <div class="price" style="font-size:17px">${j.salary}</div>
      <p class="meta" style="flex:1">${j.desc}</p>
      <button class="btn small" data-apply="${j.id}">Apply Now</button></div></article>`).join("")
      :`<div class="empty" style="grid-column:1/-1"><p>No openings match that search right now.</p></div>`;
    $$("[data-apply]").forEach(b=>b.onclick=()=>applyModal(JOBS.find(j=>j.id===b.dataset.apply)));
  }
  ["q","type","shift","sort"].forEach(id=>$("#"+id).addEventListener("input",render));render();
}
function applyModal(job){
  openModal(`<h2 style="margin-top:0">Apply: ${esc(job.title)}</h2>
  <p class="meta">${job.area} · ${job.type} · ${job.shift} · ${job.salary}</p>
  <div class="field"><label>Full name</label><input id="aName" placeholder="Your full name"></div>
  <div class="field"><label>Mobile number</label><input id="aPhone" placeholder="01XXXXXXXXX"></div>
  <div class="field"><label>Age</label><input id="aAge" type="number" min="18" max="60" placeholder="e.g. 28"></div>
  <div class="field"><label>Experience</label><select id="aExp"><option>No experience — train me</option><option>Under 1 year</option><option>1–3 years</option><option>3–5 years</option><option>Over 5 years</option></select></div>
  <div class="field"><label>Why should we hire you? (optional)</label><textarea id="aWhy" rows="3"></textarea></div>
  <button class="btn" id="aSubmit">Submit Application</button> <button class="btn ghost" onclick="closeOverlays()">Cancel</button>`);
  $("#aSubmit").onclick=()=>{
    const name=$("#aName").value.trim(),phone=$("#aPhone").value.trim(),age=+$("#aAge").value;
    if(name.length<3||!/^01[3-9]\d{8}$/.test(phone)||age<18||age>60){toast("Enter your name, a valid mobile number and age (18–60).",true);return}
    const apps=store.get("applications",[]);
    const a={ref:refCode("SWJ"),jobId:job.id,jobTitle:job.title,name,phone,age,exp:$("#aExp").value,why:$("#aWhy").value.trim(),
      date:new Date().toISOString().slice(0,10),status:"Application received",email:session()?session().email:""};
    apps.push(a);store.set("applications",apps);closeOverlays();
    toast("Application "+a.ref+" received — HR will call "+phone+" within 3 working days.");
  };
}

/* ---------- blog ---------- */
function pageBlog(){
  shell("blog",pageHero("Security Advice","Practical guidance from our consultants","Camera placement, guard supervision and holiday security — written by the people who survey Dhaka premises every week.")+`
  <section><div class="wrap">
    <div class="toolbar"><input id="q" type="search" placeholder="Search articles…">
      <select id="cat"><option value="">All topics</option>${[...new Set(POSTS.map(p=>p.cat))].map(c=>`<option>${c}</option>`).join("")}</select>
      <select id="sort"><option value="new">Sort: Newest first</option><option value="old">Oldest first</option><option value="read">Quickest read</option></select></div>
    <p class="meta" id="count"></p><div class="grid" id="list"></div>
  </div></section>`);
  function render(){
    const q=$("#q").value.toLowerCase(),cat=$("#cat").value,sort=$("#sort").value;
    let rows=POSTS.filter(p=>(!cat||p.cat===cat)&&(p.title+" "+p.excerpt).toLowerCase().includes(q));
    rows.sort((a,b)=>sort==="old"?a.date.localeCompare(b.date):sort==="read"?a.mins-b.mins:b.date.localeCompare(a.date));
    $("#count").textContent=rows.length+" article"+(rows.length===1?"":"s");
    $("#list").innerHTML=rows.length?rows.map(p=>`<article class="card"><a href="article.html?id=${p.id}"><img class="thumb" src="${p.img}" alt="${esc(p.title)}"></a>
      <div class="body"><span class="tag">${p.cat}</span><h3><a href="article.html?id=${p.id}" style="color:inherit">${p.title}</a></h3>
      <div class="meta">${p.date} · ${p.mins} min read</div><p class="meta" style="flex:1">${p.excerpt}</p>
      <a class="btn ghost small" href="article.html?id=${p.id}">Read Article</a></div></article>`).join("")
      :`<div class="empty" style="grid-column:1/-1"><p>No articles match that search.</p></div>`;
  }
  ["q","cat","sort"].forEach(id=>$("#"+id).addEventListener("input",render));render();
}
function pageArticle(){
  const p=POSTS.find(x=>x.id===qs.get("id"))||POSTS[0];
  const more=POSTS.filter(x=>x.id!==p.id).slice(0,3);
  shell("blog",pageHero(p.cat,p.title,p.date+" · "+p.mins+" minute read")+`
  <section><div class="wrap" style="max-width:820px">
    <img src="${p.img}" alt="${esc(p.title)}" style="width:100%;height:380px;object-fit:cover;border-radius:14px;margin-bottom:26px">
    ${p.body.map(par=>`<p style="font-size:17px">${par}</p>`).join("")}
    <div class="panel" style="margin-top:30px"><h3 style="margin-top:0">Want this checked at your premises?</h3>
    <p class="meta">Book a free site survey and a consultant will walk your entry points with you.</p>
    <a class="btn" href="booking.html">Book Free Survey</a> <a class="btn ghost" href="blog.html">More Advice</a></div>
  </div></section>
  <section class="alt"><div class="wrap"><h2 class="sec">Keep reading</h2><div class="grid">
  ${more.map(m=>`<article class="card"><a href="article.html?id=${m.id}"><img class="thumb" src="${m.img}" alt="${esc(m.title)}"></a>
    <div class="body"><span class="tag">${m.cat}</span><h3><a href="article.html?id=${m.id}" style="color:inherit">${m.title}</a></h3>
    <p class="meta" style="flex:1">${m.excerpt}</p><a class="btn ghost small" href="article.html?id=${m.id}">Read Article</a></div></article>`).join("")}
  </div></div></section>`);
}

/* ---------- about / contact / faq ---------- */
function pageAbout(){
  shell("about",pageHero("About SecureWatch","Built in Dhaka, accountable every night","Founded in 2016 by former bank-security and facilities managers who believed clients deserved evidence, not assurances.")+`
  <section><div class="wrap two">
    <div><h2 class="sec">From one housing society to 680+ clients</h2>
    <p>SecureWatch began with a single Dhanmondi housing society whose committee asked a simple question: how do we know the night guard actually patrolled? Our answer — checkpoint scans, gate photographs and a morning report — became the standard for every contract we sign.</p>
    <p>Today 1,240 guards, a 24/7 control room in Karwan Bazar and 86 CCTV technicians protect homes, banks, hospitals, warehouses and schools across 20 Dhaka areas. Every guard is police-verified, every alarm is verified on camera, and every client can audit last night's patrol from their dashboard.</p>
    <div class="kpi" style="margin-top:24px">
      <div class="panel"><b>680+</b><span class="meta">Active clients</span></div>
      <div class="panel"><b>1,240</b><span class="meta">Guards on duty</span></div>
      <div class="panel"><b>8,600+</b><span class="meta">Cameras monitored</span></div>
      <div class="panel"><b>10 yrs</b><span class="meta">Protecting Dhaka</span></div>
    </div></div>
    <img src="images/about.jpg" alt="SecureWatch team planning in the office" style="width:100%;height:100%;min-height:360px;object-fit:cover;border-radius:14px">
  </div></section>
  <section class="alt"><div class="wrap"><h2 class="sec">Licensing &amp; trust</h2>
    <div class="grid">${[["Trade licence","TRAD/DNCC/045678/2026, renewed annually and displayed at our Dhanmondi head office."],
      ["Police verification","Every guard verified before posting and re-verified yearly; summaries shared with clients."],
      ["Insurance","Public liability and employee injury cover on every contract, certificates on request."],
      ["Written contracts","Post orders, replacement terms and reporting duties in writing before the first shift."]]
      .map(([t,d])=>`<div class="panel"><h3 style="margin:0 0 6px">✓ ${t}</h3><p class="meta" style="margin:0">${d}</p></div>`).join("")}</div>
    <p style="margin-top:26px"><a class="btn" href="booking.html">Book a Free Site Survey</a> <a class="btn ghost" href="careers.html">Join Our Team</a></p>
  </div></section>
  <section><div class="wrap"><h2 class="sec">Operations gallery</h2>
    <p class="sub">Sites and systems under SecureWatch protection across Dhaka.</p>
    <div class="grid">${[["images/svc-commercial.jpg","Commercial tower security"],["images/svc-school.jpg","School and campus cover"],["images/svc-factory.jpg","Industrial site protection"],["images/svc-bank.jpg","New-build site protection"],["images/blog-1.jpg","Old Dhaka patrol routes"],["images/sector-office.jpg","Corporate office access control"],["images/blog-4.jpg","Residential estate protection"],["images/blog-6.jpg","Control-room coordination"]]
      .map(([src,cap])=>`<figure class="card" style="margin:0"><img class="thumb" src="${src}" alt="${cap}"><figcaption class="body" style="padding:13px 18px"><b>${cap}</b></figcaption></figure>`).join("")}</div>
  </div></section>`);
}
function pageContact(){
  shell("contact",pageHero("Contact","Talk to a security consultant","Hotline answered 24 hours. For surveys, quotations and emergencies, call or send the form and we reply within one working hour.")+`
  <section><div class="wrap two">
    <div class="panel"><h3 style="margin-top:0">Send a message</h3>
      <div class="field"><label>Your name</label><input id="mName" placeholder="Full name"></div>
      <div class="field"><label>Mobile or email</label><input id="mContact" placeholder="01XXXXXXXXX or you@example.com"></div>
      <div class="field"><label>Topic</label><select id="mTopic"><option>New security contract</option><option>CCTV quotation</option><option>Monitoring plan</option><option>Existing client support</option><option>Careers</option><option>Other</option></select></div>
      <div class="field"><label>Message</label><textarea id="mBody" rows="5" placeholder="Tell us about your premises and what you need"></textarea></div>
      <button class="btn" id="mSend">Send Message</button>
    </div>
    <div>
      <div class="panel" style="margin-bottom:18px"><h3 style="margin-top:0">Head office</h3>
      <p class="meta">Level 6, House 21, Road 7, Dhanmondi, Dhaka 1205<br>
      <a href="tel:+8801700000000">📞 +880 1700-000000</a> (24 hours)<br>
      <a href="mailto:hello@securewatch.com.bd">✉️ hello@securewatch.com.bd</a></p></div>
      <div class="panel" style="margin-bottom:18px"><h3 style="margin-top:0">Control room</h3>
      <p class="meta">Karwan Bazar, Dhaka — monitoring and emergency dispatch, 24/7. Clients: use your dashboard for patrol and incident reports.</p>
      <a class="btn ghost small" href="dashboard.html">Open Dashboard</a></div>
      <img src="images/area.jpg" alt="City skyline" style="width:100%;height:220px;object-fit:cover;border-radius:14px">
    </div>
  </div></section>`);
  $("#mSend").onclick=()=>{
    const name=$("#mName").value.trim(),contact=$("#mContact").value.trim(),body=$("#mBody").value.trim();
    if(name.length<3||contact.length<6||body.length<10){toast("Please complete your name, contact and a short message.",true);return}
    const msgs=store.get("messages",[]);msgs.push({name,contact,topic:$("#mTopic").value,body,date:new Date().toISOString().slice(0,10)});store.set("messages",msgs);
    toast("Message sent — we reply within one working hour.");
    $("#mName").value="";$("#mContact").value="";$("#mBody").value=""};
}
function pageFaq(){
  shell("faq",pageHero("FAQs","Questions clients ask us","Verification, response times, payment and reporting — answered plainly. Anything else, call the hotline any hour.")+`
  <section><div class="wrap" style="max-width:820px">
    <div class="toolbar"><input id="q" type="search" placeholder="Search questions…"></div>
    <div class="accordion" id="acc"></div>
    <p style="margin-top:24px"><a class="btn" href="contact.html">Ask Another Question</a> <a class="btn ghost" href="tel:+8801700000000">📞 +880 1700-000000</a></p>
  </div></section>`);
  function render(){
    const q=$("#q").value.toLowerCase();
    const rows=FAQS.filter(f=>(f.q+" "+f.a).toLowerCase().includes(q));
    $("#acc").innerHTML=rows.length?rows.map(f=>`<div class="item"><button class="q">${f.q}<span>▾</span></button><div class="a">${f.a}</div></div>`).join("")
      :`<div class="empty"><p>No questions match that search.</p></div>`;
    $$("#acc .q").forEach(b=>b.onclick=()=>b.parentElement.classList.toggle("open"));
  }
  $("#q").addEventListener("input",render);render();
}

/* ---------- auth ---------- */
function authShell(page,title,sub,inner){shell(page,pageHero("Client Account",title,sub)+`<section><div class="wrap"><div class="formcard">${inner}</div></div></section>`)}
function pageSignup(){
  authShell("signup","Create your client account","Track survey bookings, quote requests, orders and patrol reports in one dashboard.",`
    <div class="field"><label>Full name</label><input id="sName" placeholder="Your full name"><div class="err" id="eSName">Please enter your name.</div></div>
    <div class="field"><label>Email</label><input id="sEmail" type="email" placeholder="you@example.com"><div class="err" id="eSEmail">Enter a valid email address.</div></div>
    <div class="field"><label>Mobile number</label><input id="sPhone" placeholder="01XXXXXXXXX"><div class="err" id="eSPhone">Enter a valid Bangladeshi mobile number.</div></div>
    <div class="field"><label>Password (8+ characters)</label><input id="sPw" type="password" placeholder="Choose a password"><div class="err" id="eSPw">Password must be at least 8 characters.</div></div>
    <button class="btn" id="sBtn" style="display:block;width:100%">Create Account</button>
    <p class="meta" style="text-align:center">Already have an account? <a href="login.html">Log in</a></p>`);
  $("#sBtn").onclick=async()=>{
    const name=$("#sName").value.trim(),email=$("#sEmail").value.trim().toLowerCase(),phone=$("#sPhone").value.trim(),pw=$("#sPw").value;
    let ok=true;const chk=(id,v)=>{$("#"+id).style.display=v?"none":"block";if(!v)ok=false};
    chk("eSName",name.length>=3);chk("eSEmail",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    chk("eSPhone",/^01[3-9]\d{8}$/.test(phone));chk("eSPw",pw.length>=8);
    if(!ok)return;
    const list=users();
    if(list.some(u=>u.email===email)){toast("An account with that email already exists. Please log in.",true);return}
    const salt=Math.random().toString(36).slice(2,12);
    list.push({name,email,phone,salt,hash:await hashPw(pw,salt),created:new Date().toISOString().slice(0,10)});
    store.set("users",list);store.set("session",{name,email});
    toast("Welcome to SecureWatch, "+name.split(" ")[0]+".");
    location.href=qs.get("next")||"dashboard.html"};
}
function pageLogin(){
  authShell("login","Welcome back","Log in to your bookings, quotes, orders and patrol reports.",`
    <div class="field"><label>Email</label><input id="lEmail" type="email" placeholder="you@example.com"></div>
    <div class="field"><label>Password</label><input id="lPw" type="password" placeholder="Your password"></div>
    <button class="btn" id="lBtn" style="display:block;width:100%">Log In</button>
    <p class="meta" style="text-align:center"><a href="forgot.html">Forgot password?</a> · New to SecureWatch? <a href="signup.html">Create account</a></p>`);
  $("#lBtn").onclick=async()=>{
    const email=$("#lEmail").value.trim().toLowerCase(),pw=$("#lPw").value;
    const u=users().find(x=>x.email===email);
    if(!u||await hashPw(pw,u.salt)!==u.hash){toast("Email or password does not match our records.",true);return}
    store.set("session",{name:u.name,email:u.email});
    toast("Welcome back, "+u.name.split(" ")[0]+".");
    location.href=qs.get("next")||"dashboard.html"};
}
function pageForgot(){
  authShell("forgot","Reset your password","Enter your account email and choose a new password. For your security we verify the account exists before resetting.",`
    <div class="field"><label>Account email</label><input id="fEmail" type="email" placeholder="you@example.com"></div>
    <div class="field"><label>New password (8+ characters)</label><input id="fPw" type="password" placeholder="New password"></div>
    <div class="field"><label>Confirm new password</label><input id="fPw2" type="password" placeholder="Repeat new password"></div>
    <button class="btn" id="fBtn" style="display:block;width:100%">Reset Password</button>
    <p class="meta" style="text-align:center">Remembered it? <a href="login.html">Log in</a></p>`);
  $("#fBtn").onclick=async()=>{
    const email=$("#fEmail").value.trim().toLowerCase(),pw=$("#fPw").value,pw2=$("#fPw2").value;
    const list=users(),u=list.find(x=>x.email===email);
    if(!u){toast("No account found with that email.",true);return}
    if(pw.length<8){toast("Password must be at least 8 characters.",true);return}
    if(pw!==pw2){toast("Passwords do not match.",true);return}
    u.salt=Math.random().toString(36).slice(2,12);u.hash=await hashPw(pw,u.salt);
    store.set("users",list);toast("Password reset. Please log in with your new password.");
    location.href="login.html"};
}

/* ---------- dashboard ---------- */
function seedReports(email){
  if(store.get("reportsSeeded_"+email,false))return;
  const reports=store.get("reports",[]);
  const today=new Date();
  const day=n=>{const d=new Date(today);d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
  reports.push(
    {ref:refCode("SWP"),email,type:"Patrol report",date:day(1),title:"Night patrol — all checkpoints scanned",detail:"5 visits completed. Gate, garage, rooftop and meter room photographed. No incidents.",status:"Completed"},
    {ref:refCode("SWP"),email,type:"Patrol report",date:day(2),title:"Night patrol — visitor log verified",detail:"4 visits completed. Two late deliveries verified against resident approval. No incidents.",status:"Completed"},
    {ref:refCode("SWI"),email,type:"Incident report",date:day(4),title:"Motion alert verified — stray cat at boundary",detail:"Control room verified camera 3 alert at 2:14 am, patrol dispatched, area checked and cleared.",status:"Closed"});
  store.set("reports",reports);store.set("reportsSeeded_"+email,true);
}
function pageDashboard(){
  const u=session();
  if(!u){shell("dashboard",pageHero("Client Dashboard","Please log in","Your bookings, quotes, orders and patrol reports live here.")+`
    <section><div class="wrap"><div class="empty"><p style="font-size:42px;margin:6px">◉</p>
    <p>Log in to see your SecureWatch dashboard.</p><a class="btn" href="login.html?next=dashboard.html">Log In</a>
    <a class="btn ghost" href="signup.html">Create Account</a></div></div></section>`);return}
  seedReports(u.email);
  shell("dashboard",pageHero("Client Dashboard","Assalamu alaikum, "+esc(u.name.split(" ")[0]),"Survey bookings, quote requests, equipment orders, patrol and incident reports — all in one place.")+`
  <section><div class="wrap">
    <div class="kpi" id="kpis"></div>
    <div class="tabs" id="tabs">${[["bookings","Survey Bookings"],["quotes","Quote Requests"],["orders","Orders"],["reports","Patrol & Incident Reports"],["favs","Favourites & Wishlist"],["profile","Profile & Settings"]].map(([id,l],i)=>`<button class="tab ${i===0?"on":""}" data-tab="${id}">${l}</button>`).join("")}</div>
    <div id="tabBody"></div>
  </div></section>`);
  let tab="bookings";
  const mine=k=>store.get(k,[]).filter(x=>!x.email||x.email===u.email);
  function kpis(){
    $("#kpis").innerHTML=[["Survey bookings",mine("bookings").length],["Quote requests",mine("quotes").length],
      ["Equipment orders",mine("orders").length],["Patrol / incident reports",mine("reports").length]]
      .map(([l,n])=>`<div class="panel"><b>${n}</b><span class="meta">${l}</span></div>`).join("");
  }
  function empty(msg,href,label){return `<div class="empty panel"><p>${msg}</p><a class="btn" href="${href}">${label}</a></div>`}
  function render(){
    kpis();
    $$("#tabs .tab").forEach(t=>t.classList.toggle("on",t.dataset.tab===tab));
    const b=$("#tabBody");
    if(tab==="bookings"){const rows=mine("bookings");
      b.innerHTML=rows.length?`<div class="panel" style="overflow:auto"><table><tr><th>Reference</th><th>Service</th><th>Area</th><th>Date & time</th><th>Status</th><th>Actions</th></tr>
      ${rows.map((x,i)=>`<tr><td><b>${x.ref}</b></td><td>${esc(x.serviceName||"")}</td><td>${esc(x.area||"")}</td><td>${x.date} · ${x.time}</td>
      <td><span class="tag ${x.status==="Cancelled"?"red":"green"}">${x.status}</span></td>
      <td>${x.status!=="Cancelled"?`<button class="btn ghost small" data-resched="${i}">Reschedule</button> <button class="btn ghost small" data-cancel-b="${i}">Cancel</button>`:""}</td></tr>`).join("")}</table></div>`
      :empty("No survey bookings yet. Your first assessment is free.","booking.html","Book Free Survey");
      $$("[data-cancel-b]").forEach(btn=>btn.onclick=()=>{const all=store.get("bookings",[]);const rows2=mine("bookings");const target=rows2[+btn.dataset.cancelB];
        const rec=all.find(x=>x.ref===target.ref);if(rec)rec.status="Cancelled";store.set("bookings",all);toast("Booking "+target.ref+" cancelled.");render()});
      $$("[data-resched]").forEach(btn=>btn.onclick=()=>{const rows2=mine("bookings");const target=rows2[+btn.dataset.resched];
        openModal(`<h3 style="margin-top:0">Reschedule ${target.ref}</h3>
        <div class="field"><label>New date</label><input type="date" id="rDate" min="${new Date().toISOString().slice(0,10)}" value="${target.date}"></div>
        <div class="field"><label>New time</label><select id="rTime">${["9:00 AM","10:00 AM","12:00 PM","2:00 PM","4:00 PM","6:00 PM"].map(t=>`<option ${t===target.time?"selected":""}>${t}</option>`).join("")}</select></div>
        <button class="btn" id="rSave">Save New Time</button> <button class="btn ghost" onclick="closeOverlays()">Cancel</button>`);
        $("#rSave").onclick=()=>{const d=$("#rDate").value;if(!d){toast("Choose a date.",true);return}
          const all=store.get("bookings",[]);const rec=all.find(x=>x.ref===target.ref);
          if(rec){rec.date=d;rec.time=$("#rTime").value;rec.status="Survey rescheduled"}store.set("bookings",all);
          closeOverlays();toast("Booking "+target.ref+" moved to "+d+".");render()}});}
    if(tab==="quotes"){const rows=mine("quotes");
      b.innerHTML=rows.length?`<div class="panel" style="overflow:auto"><table><tr><th>Reference</th><th>Premises</th><th>Package</th><th>Monthly</th><th>Installation</th><th>Status</th></tr>
      ${rows.map(x=>`<tr><td><b>${x.ref}</b></td><td>${esc(x.premises)}</td><td>${x.guards} guard(s), ${x.cams} cameras, ${x.doors} doors</td>
      <td>${taka(x.monthly)}/mo</td><td>${taka(x.install)}</td><td><span class="tag green">${x.status}</span></td></tr>`).join("")}</table></div>`
      :empty("No quote requests yet. Build an itemised estimate in two minutes.","quote.html","Build My Quote");}
    if(tab==="orders"){const rows=mine("orders");
      b.innerHTML=rows.length?rows.map(o=>`<div class="panel" style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px"><b>Order ${o.ref}</b><span class="tag green">${o.status}</span></div>
        <p class="meta">${o.date} · Paid by ${esc(o.pay)} · Deliver to ${esc(o.address)}${o.install?" · Installation visit included":""}</p>
        <table>${o.items.map(it=>`<tr><td>${esc(it.name)} × ${it.qty}</td><td style="text-align:right">${taka(it.price*it.qty)}</td></tr>`).join("")}
        <tr><th>Total</th><th style="text-align:right">${taka(o.total)}</th></tr></table></div>`).join("")
      :empty("No equipment orders yet.","shop.html","Browse Equipment Shop");}
    if(tab==="reports"){const rows=mine("reports");
      b.innerHTML=rows.length?rows.map(r=>`<div class="panel" style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px"><b>${esc(r.title)}</b>
        <span class="tag ${r.type.includes("Incident")?"amber":"green"}">${r.type}</span></div>
        <p class="meta">${r.ref} · ${r.date} · Status: ${r.status}</p><p style="margin:0">${esc(r.detail)}</p></div>`).join("")
      :empty("Patrol and incident reports will appear here once your contract starts.","plans.html","See Monitoring Plans");}
    if(tab==="favs"){const f=favs();
      const svc=f.svc.map(svcById).filter(Boolean),grd=f.guard.map(guardById).filter(Boolean),prd=f.prod.map(prodById).filter(Boolean);
      b.innerHTML=(svc.length||grd.length||prd.length)
        ?`${svc.length?`<h3>Favourite services</h3><div class="grid">${svc.map(svcCard).join("")}</div>`:""}
          ${prd.length?`<h3 style="margin-top:28px">Equipment wishlist</h3><div class="grid">${prd.map(prodCard).join("")}</div>`:""}
          ${grd.length?`<h3 style="margin-top:28px">Favourite team leaders</h3><div class="grid">${grd.map(g=>`<article class="card"><img class="thumb" src="${g.img}" alt="${esc(g.name)}" style="object-position:top"><div class="body"><h3>${g.name}</h3><div class="meta">${g.role} · ${g.area}</div></div></article>`).join("")}</div>`:""}`
        :empty("Nothing saved yet. Tap the heart on any service, guard or product.","services.html","Browse Services");
      bindFavSvc(b);bindProd(b);}
    if(tab==="profile"){const me=users().find(x=>x.email===u.email)||{name:u.name,email:u.email,phone:""};
      const sub=store.get("subscription",null),apps=mine("applications");
      b.innerHTML=`<div class="two"><div class="panel"><h3 style="margin-top:0">Profile</h3>
        <div class="field"><label>Full name</label><input id="pName" value="${esc(me.name)}"></div>
        <div class="field"><label>Email</label><input id="pEmail" value="${esc(me.email)}" disabled></div>
        <div class="field"><label>Mobile number</label><input id="pPhone" value="${esc(me.phone||"")}" placeholder="01XXXXXXXXX"></div>
        <button class="btn" id="pSave">Save Profile</button>
        <button class="btn danger" id="logout" style="margin-left:9px">Log Out</button></div>
        <div><div class="panel" style="margin-bottom:18px"><h3 style="margin-top:0">Monitoring plan</h3>
        ${sub?`<p><b>${esc(sub.name)}</b> · ${esc(sub.billing)} · ${taka(sub.price)}<br><span class="meta">Active since ${sub.since}</span></p><a class="btn ghost small" href="plans.html">Manage Plan</a>`
             :`<p class="meta">No monitoring plan yet.</p><a class="btn small" href="plans.html">See Plans</a>`}</div>
        <div class="panel"><h3 style="margin-top:0">Job applications</h3>
        ${apps.length?apps.map(a=>`<p><b>${esc(a.jobTitle)}</b><br><span class="meta">${a.ref} · ${a.date} · ${a.status}</span></p>`).join("")
                     :`<p class="meta">No applications submitted.</p><a class="btn ghost small" href="careers.html">See Openings</a>`}</div></div></div>`;
      $("#pSave").onclick=()=>{const name=$("#pName").value.trim(),phone=$("#pPhone").value.trim();
        if(name.length<3||!/^01[3-9]\d{8}$/.test(phone)){toast("Enter your name and a valid mobile number.",true);return}
        const list=users();const rec=list.find(x=>x.email===u.email);if(rec){rec.name=name;rec.phone=phone}
        store.set("users",list);store.set("session",{name,email:u.email});toast("Profile saved.")};
      $("#logout").onclick=()=>{store.set("session",null);toast("Logged out. Stay safe.");location.href="index.html"};}
  }
  $$("#tabs .tab").forEach(t=>t.onclick=()=>{tab=t.dataset.tab;render()});
  render();
}

/* ---------- 404 & router ---------- */
function page404(){
  shell("404",`<section><div class="wrap"><div class="empty">
    <p style="font-size:64px;margin:6px">◉</p><h1>404 — This post is unmanned</h1>
    <p>The page you are looking for has moved or never existed. Our control room suggests heading back to safety.</p>
    <a class="btn" href="index.html">Back to Home</a> <a class="btn ghost" href="services.html">Browse Services</a>
  </div></div></section>`);
}
const PAGES={index:pageIndex,services:pageServices,service:pageService,sectors:pageSectors,quote:pageQuote,
  booking:pageBooking,shop:pageShop,checkout:pageCheckout,plans:pagePlans,guards:pageGuards,areas:pageAreas,
  careers:pageCareers,blog:pageBlog,article:pageArticle,about:pageAbout,contact:pageContact,faq:pageFaq,
  login:pageLogin,signup:pageSignup,forgot:pageForgot,dashboard:pageDashboard,"404":page404};
document.addEventListener("DOMContentLoaded",()=>{
  const page=document.body.dataset.page||"index";
  (PAGES[page]||page404)();
});
