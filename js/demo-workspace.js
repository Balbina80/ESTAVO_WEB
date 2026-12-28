const demoData = {
  properties: [
    ['18 Willow Close','PE3 9QJ','Emma Carter','£925','Occupied','Good'],
    ['42 Thorpe Road','PE3 6AP','Daniel Hughes','£1,250','Occupied','Due soon'],
    ['7 Orchard Mews','PE2 8LF','Priya Shah','£1,050','Occupied','Good'],
    ['116 Park Road','PE1 2TR','—','£895','Available','Good'],
    ['29 Riverside Walk','PE2 9BF','Oliver Reed','£1,175','Occupied','Action'],
    ['5 Cathedral View','PE1 1YX','Sophie Grant','£975','Occupied','Good']
  ],
  landlords: [
    ['Amelia Hart','8','£8,725','amelia.hart@example.com','Active'],
    ['James Whitmore','5','£5,340','james.whitmore@example.com','Active'],
    ['Nina Patel','4','£4,150','nina.patel@example.com','Active'],
    ['Oliver Grant','3','£3,275','oliver.grant@example.com','Active']
  ],
  tenants: [
    ['Emma Carter','18 Willow Close','£925','12 Feb 2025','Active'],
    ['Daniel Hughes','42 Thorpe Road','£1,250','04 Jun 2024','Active'],
    ['Priya Shah','7 Orchard Mews','£1,050','18 Nov 2025','Active'],
    ['Oliver Reed','29 Riverside Walk','£1,175','01 Mar 2026','Arrears'],
    ['Sophie Grant','5 Cathedral View','£975','22 Sep 2025','Active']
  ],
  applicants: [
    ['Marcus Green','116 Park Road','Viewing booked','31 Jul 2026 · 16:30','New'],
    ['Lily Bennett','116 Park Road','References','29 Jul 2026','In progress'],
    ['Adam Clarke','18 Willow Close','Enquiry','28 Jul 2026','New']
  ],
  compliance: [
    ['18 Willow Close','Gas Safety','18 Aug 2026','18 days','Due soon'],
    ['42 Thorpe Road','EICR','04 Aug 2026','4 days','Action required'],
    ['7 Orchard Mews','EPC','11 Nov 2027','468 days','Valid'],
    ['29 Riverside Walk','Smoke & CO','31 Jul 2026','Today','Action required'],
    ['5 Cathedral View','Gas Safety','22 Sep 2026','53 days','Valid']
  ],
  maintenance: [
    ['M-2048','29 Riverside Walk','Leaking kitchen tap','Medium','Contractor assigned'],
    ['M-2047','42 Thorpe Road','Intermittent boiler pressure','High','Awaiting visit'],
    ['M-2046','18 Willow Close','Loose cupboard hinge','Low','Reported'],
    ['M-2045','7 Orchard Mews','Bathroom extractor fan','Medium','Quote received']
  ],
  documents: [
    ['Gas-Safety-18-Willow.pdf','18 Willow Close','Compliance','30 Jul 2026'],
    ['Inventory-42-Thorpe.pdf','42 Thorpe Road','Inventory','28 Jul 2026'],
    ['Tenancy-Agreement-7-Orchard.pdf','7 Orchard Mews','Tenancy','24 Jul 2026'],
    ['Contractor-Quote-M2047.pdf','42 Thorpe Road','Maintenance','23 Jul 2026'],
    ['Landlord-Statement-July.pdf','Amelia Hart','Finance','31 Jul 2026']
  ],
  finance: [
    ['18 Willow Close','Emma Carter','01 Jul 2026','£925.00','£925.00','£0.00','Paid'],
    ['42 Thorpe Road','Daniel Hughes','01 Jul 2026','£1,250.00','£1,250.00','£0.00','Paid'],
    ['7 Orchard Mews','Priya Shah','01 Jul 2026','£1,050.00','£1,050.00','£0.00','Paid'],
    ['29 Riverside Walk','Oliver Reed','01 Jul 2026','£1,175.00','£250.00','£925.00','Part paid'],
    ['5 Cathedral View','Sophie Grant','01 Jul 2026','£975.00','£975.00','£0.00','Paid']
  ]
};

const content = document.getElementById('demoContent');
const navItems = [...document.querySelectorAll('#demoNav [data-view]')];
const statusClass = (value) => /action|arrears|overdue|high/i.test(value) ? 'danger' : /due soon|part paid|medium|progress|new/i.test(value) ? 'warning' : 'success';
const badge = (value) => `<span class="status-badge ${statusClass(value)}">${value}</span>`;
const readonly = `<div class="demo-readonly-note"><i class="fa-solid fa-lock"></i>This is a read-only demo. All records are fictional and actions are disabled.</div>`;

function dashboard() {
  const icons = {"Active Properties":"building","Landlords":"user-tie","Active Tenants":"users","Open Maintenance":"wrench","Add Property":"building-circle-check","Add Certificate":"file-circle-plus","Book Inventory":"clipboard-list","Upload Document":"upload","Report Maintenance":"wrench","Tasks & Diary":"calendar-check","Compliance Alerts":"shield-halved","Tenancy Alerts":"calendar-days","Financial Overview":"wallet","Quick Actions":"bolt","Expected Rent":"sterling-sign","Rent Received":"circle-check","Outstanding Rent":"clock","Landlord Payments":"money-bill-transfer","Overdue Rent":"triangle-exclamation","Upcoming Rent Payments":"calendar-days","Activity Feed":"clock-rotate-left"};
  const icon = label => icons[label] ? '<i class="fa-solid fa-'+icons[label]+'" aria-hidden="true" style="margin-right:6px"></i>' : '';
  const tiles = (items) => '<div class="refresh-tiles">'+items.map(([label,value,note])=>'<article><small>'+icon(label)+label+'</small><strong>'+value+'</strong><span>'+note+'</span></article>').join('')+'</div>';
  const alerts = (items) => items.map(([label,value])=>'<div class="refresh-row"><span>'+label+'</span><strong>'+value+'</strong></div>').join('');
  const panel = (title,body,view,label) => '<section class="refresh-panel"><h2>'+icon(title)+title+'</h2>'+body+(view?'<button class="refresh-link" data-go="'+view+'">'+label+' →</button>':'')+'</section>';
  content.innerHTML = '<div class="refresh-dashboard"><section class="refresh-welcome"><small>Friday, 31 July 2026 · Sample workspace</small><h1>Good morning.</h1><p>Your portfolio at a glance.</p></section>'+
  tiles([['Active Properties','6','5 occupied'],['Landlords','4','Client records'],['Active Tenants','5','Current records'],['Open Maintenance','4','Items requiring action']])+
  panel('Quick Actions','<div class="refresh-actions">'+['Add Property','Add Certificate','Book Inventory','Upload Document','Report Maintenance'].map(x=>'<button disabled>'+icon(x)+x+'</button>').join('')+'</div>')+
  '<div class="refresh-columns">'+panel('Tasks & Diary',alerts([['Overdue tasks',1],['Due today',4],['Next 7 days',9]])+'<p>Inventory appointment · 10:00</p>','diary','Open Diary')+
  panel('Compliance Alerts',alerts([['Expired Gas Safety',0],['Expired EICR',0],['Overdue Rent Reviews',1],['Expired EPC',0],['Smoke & CO due today',1]]),'compliance','Open Compliance')+'</div>'+
  panel('Tenancy Alerts',alerts([['Tenancy End Date Passed',0],['Tenancies Ending Soon (0–7 days)',0],['Tenancies Ending Soon (8–30 days)',1],['Tenancies Ending Soon (31–60 days)',1],['Tenancy Status Review',1]]),'tenants','Open Tenants')+
  panel('Financial Overview', '<p>July 2026 · Sample rent ledger</p>'+tiles([['Expected Rent','£5,375.00','Rent Ledger'],['Rent Received','£4,450.00','Rent Ledger'],['Outstanding Rent','£925.00','Unpaid rent'],['Landlord Payments','£4,000.00','Illustrative payments']]),'finance','View Rent Ledger')+
  panel('Overdue Rent',tiles([['Total Overdue','£925.00','Past due'],['Previous Arrears','£0.00','Earlier periods'],['Current Month Overdue','£925.00','July 2026'],['Accounts Overdue','1','Part paid']])+alerts([['29 Riverside Walk','£925.00']]),'finance','View Rent Ledger')+
  panel('Upcoming Rent Payments','<p>1 August 2026 · Illustrative next rent period</p>'+tiles([['Expected Rent','£5,375.00','Remaining to collect'],['Payments Due','5','Sample tenancies'],['Due Today','0','31 July 2026']])+alerts(demoData.finance.map(r=>[r[0],r[3]])),'finance','View Rent Ledger')+
  panel('Activity Feed',alerts([['Demo user · Payment recorded','18 Willow Close'],['Demo user · Maintenance updated','29 Riverside Walk'],['Demo user · Certificate uploaded','42 Thorpe Road']]))+'</div>';
  content.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>openView(button.dataset.go)));
}

function tablePage({eyebrow, title, subtitle, button, headers, rows}) {
  content.innerHTML = `
    <section class="page-header"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${subtitle}</p></div>${button ? `<button class="primary-action"><i class="fa-solid fa-plus"></i> ${button}</button>` : ''}</section>
    ${readonly}
    <section class="dashboard-card">
      <div class="finance-toolbar"><div><h2>${title}</h2><p>Sample records from Harbour &amp; Key Lettings.</p></div><div class="finance-filters"><input class="demo-search" type="search" placeholder="Search ${title.toLowerCase()}" aria-label="Search"></div></div>
      <div class="table-scroll"><table class="finance-table"><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>
    </section>`;
  const input = content.querySelector('.demo-search');
  input?.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    content.querySelectorAll('tbody tr').forEach(row => row.hidden = !row.textContent.toLowerCase().includes(q));
  });
}

function properties(){
  const photoPaths=['willow-close','thorpe-road','orchard-mews','park-road','riverside-walk','cathedral-view'];
  tablePage({eyebrow:'Portfolio',title:'Properties',subtitle:'Manage properties, occupancy and linked records. Property photos are illustrative.',button:'Add Property',headers:['Property','Postcode','Tenant','Rent','Occupancy','Compliance'],rows:demoData.properties.map((r,i)=>`<tr><td class="demo-table-link"><div style="display:flex;align-items:center;gap:12px;min-width:220px"><img src="assets/demo-properties/${photoPaths[i]}.webp" alt="Illustrative property exterior" width="104" height="78" style="display:block;flex-shrink:0;width:104px;height:78px;object-fit:cover;border-radius:9px;background:#e8eefb"><span>${r[0]}</span></div></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${badge(r[4])}</td><td>${badge(r[5])}</td></tr>`)})
}
function landlords(){tablePage({eyebrow:'People',title:'Landlords',subtitle:'Client records and managed portfolios.',button:'Add Landlord',headers:['Landlord','Properties','Monthly rent','Email','Status'],rows:demoData.landlords.map(r=>`<tr><td class="demo-table-link">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${badge(r[4])}</td></tr>`)})}
function tenants(){tablePage({eyebrow:'People',title:'Tenants',subtitle:'Active tenancy records across the portfolio.',button:'Add Tenant',headers:['Tenant','Property','Rent','Tenancy start','Status'],rows:demoData.tenants.map(r=>`<tr><td class="demo-table-link">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${badge(r[4])}</td></tr>`)})}
function applicants(){tablePage({eyebrow:'Lettings Pipeline',title:'Applicants',subtitle:'Track enquiries, viewings and references.',button:'Add Applicant',headers:['Applicant','Property','Stage','Last activity','Status'],rows:demoData.applicants.map(r=>`<tr><td class="demo-table-link">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${badge(r[4])}</td></tr>`)})}
function compliance(){
 const categories=[['Gas Safety','fire','green'],['EICR','bolt','blue'],['Rent Reviews','calendar-days','purple'],['EPC','leaf','gold'],['Smoke Alarms','bell','grey'],['Carbon Monoxide','shield-halved','blue'],['Inspections','clipboard-check','green'],['Other Certificates','file-lines','grey']];
 const records=categories.flatMap(([type],i)=>demoData.properties.map((p,j)=>{
 const status=type==='Rent Reviews'?['Not Yet Due','Upcoming','Due Soon','Action Required','Overdue','Needs Verification'][(i+j)%6]:['Active dates','Active dates','Due Soon','Expired','Needs Verification','Active dates'][(i+j)%6];
 return {property:p[0],type,status};
 }));
 const priority=records.filter(r=>/Expired|Overdue|Action Required/.test(r.status));
 const render=(type,status)=>{const rows=records.filter(r=>r.type===type&&(!status||r.status===status));tablePage({eyebrow:'Portfolio Operations',title:type,subtitle:status?'Sample compliance register · '+status:'Sample compliance register',headers:['Property','Certificate / review','Status'],rows:rows.length?rows.map(r=>'<tr><td>'+r.property+'</td><td>'+r.type+'</td><td>'+badge(r.status)+'</td></tr>'):['<tr><td colspan="3">No sample records for this status.</td></tr>']});content.insertAdjacentHTML('afterbegin','<button class="compliance-back" type="button">← Back to Compliance</button>');content.querySelector('.compliance-back').onclick=()=>{compliance();window.scrollTo(0,0)};window.scrollTo(0,0)};
 content.innerHTML='<div class="demo-compliance"><section class="refresh-welcome"><small>Portfolio Operations</small><h1>Compliance</h1><p>Monitor certificates and rent reviews across your portfolio.</p></section>'+readonly+'<strong>'+demoData.properties.length+' properties in scope · Sample portfolio</strong><div class="compliance-grid">'+categories.map(([type,icon,tone],i)=>{const labels=type==='Rent Reviews'?['Not Yet Due','Upcoming','Due Soon','Action Required','Overdue','Needs Verification']:['Active dates','Due Soon','Expired','Needs Verification',...(i===0?['Not Applicable']:[])];return '<article class="compliance-tile '+tone+'"><h3><i class="fa-solid fa-'+icon+'" aria-hidden="true"></i> '+type+'</h3>'+labels.map(label=>'<button type="button" class="compliance-count" data-category="'+i+'" data-status="'+label+'"><span>'+label+'</span><strong class="'+(/Expired|Overdue/.test(label)?'late':/Due Soon|Action Required/.test(label)?'soon':/Verification/.test(label)?'verify':'')+'">'+records.filter(r=>r.type===type&&r.status===label).length+'</strong></button>').join('')+'<button type="button" data-register="'+i+'">View register <span>→</span></button></article>'}).join('')+'</div><section class="refresh-panel"><h2>Priority Actions</h2>'+priority.map(r=>'<div class="compliance-priority"><span>'+r.property+' · '+r.type+'</span><strong>'+r.status+'</strong></div>').join('')+'</section></div>';
 content.querySelectorAll('[data-status]').forEach(b=>b.onclick=()=>render(categories[Number(b.dataset.category)][0],b.dataset.status));
 content.querySelectorAll('[data-register]').forEach(b=>b.onclick=()=>render(categories[Number(b.dataset.register)][0]));
}
function maintenance(){tablePage({eyebrow:'Repairs',title:'Maintenance',subtitle:'Track every issue from report to completion.',button:'Report Issue',headers:['Reference','Property','Issue','Priority','Status'],rows:demoData.maintenance.map(r=>`<tr><td class="demo-table-link">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${badge(r[3])}</td><td>${r[4]}</td></tr>`)})}
function documents(){tablePage({eyebrow:'Records',title:'Documents',subtitle:'Files connected to the correct property and person.',button:'Upload Document',headers:['File','Linked record','Category','Uploaded'],rows:demoData.documents.map(r=>`<tr><td class="demo-table-link"><i class="fa-regular fa-file-pdf"></i> ${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`)})}

function finance() {
  content.innerHTML = `
    <section class="page-header finance-header"><div><p class="eyebrow">Rent Management</p><h1>Finance</h1><p>Track rent due, payments received and arrears.</p></div><button class="primary-action"><i class="fa-solid fa-plus"></i> Record Payment</button></section>
    <section class="finance-summary">
      <article class="finance-stat"><span>Rent Due</span><strong>£5,375.00</strong><small>July 2026</small></article>
      <article class="finance-stat success"><span>Received</span><strong>£4,450.00</strong><small>Payments recorded</small></article>
      <article class="finance-stat danger"><span>Outstanding</span><strong>£925.00</strong><small>Due less received</small></article>
      <article class="finance-stat"><span>Collection Rate</span><strong>82.8%</strong><small>For selected month</small></article>
    </section>
    ${readonly}
    <section class="dashboard-card finance-ledger-card">
      <div class="finance-toolbar"><div><h2>Rent Ledger</h2><p>July 2026 · 5 active tenancies</p></div><div class="finance-filters"><input type="month" value="2026-07"><select><option>All statuses</option><option>Paid</option><option>Part paid</option><option>Due</option></select><input id="financeSearch" type="search" placeholder="Search property or tenant"></div></div>
      <div class="table-scroll"><table class="finance-table"><thead><tr><th>Property</th><th>Tenant</th><th>Due Date</th><th>Rent Due</th><th>Paid</th><th>Balance</th><th>Status</th><th></th></tr></thead><tbody>${demoData.finance.map(r=>`<tr><td class="demo-table-link">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${badge(r[6])}</td><td><button class="secondary-action">View</button></td></tr>`).join('')}</tbody></table></div>
    </section>`;
  document.getElementById('financeSearch')?.addEventListener('input', e => { const q=e.target.value.toLowerCase(); content.querySelectorAll('tbody tr').forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(q)); });
}

function placeholder(title, icon, text) {
  content.innerHTML = `<section class="page-header"><div><p class="eyebrow">Demo Workspace</p><h1>${title}</h1><p>${text}</p></div></section>${readonly}<section class="dashboard-card demo-empty-card"><i class="fa-solid ${icon}"></i><h2>${title}</h2><p>This screen uses the same Estavo application shell and visual system. Sample functionality is intentionally limited in the public read-only demo.</p></section>`;
}

function inventory(){
 const reports=[
 ['INV-1001','42 Thorpe Road','Check-in','28 Jul 2026','Completed','Good','Clean throughout; meter readings recorded; two sets of keys issued.'],
 ['INV-1002','18 Willow Close','Mid-term Inspection','24 Jul 2026','Completed','Good','Minor wear to kitchen cupboard hinge; maintenance referral M-2046.'],
 ['INV-1003','116 Park Road','Check-out','20 Jul 2026','Completed','Fair','Carpet wear noted in hallway; keys returned; final meter readings recorded.'],
 ['INV-1004','7 Orchard Mews','Mid-term Inspection','05 Aug 2026','Scheduled','Pending','Inspection booked; condition assessment pending.'],
 ['INV-1005','5 Cathedral View','Check-in','15 Jul 2026','Completed','Good','Clean rooms; smoke alarm test recorded; keys issued.']
 ];
 tablePage({eyebrow:'Portfolio Operations',title:'Inventory',subtitle:'Manage check-ins, check-outs and property condition reports.',button:'New Report',headers:['Reference','Property','Report Type','Date','Status','Condition',''],rows:reports.map((r,i)=>`<tr><td class="demo-table-link">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${badge(r[4])}</td><td>${badge(r[5])}</td><td><button type="button" class="secondary-action" data-inventory="${i}">View</button></td></tr>`)});
 content.querySelectorAll('[data-inventory]').forEach(b=>b.onclick=()=>{const r=reports[Number(b.dataset.inventory)];content.innerHTML=`<button type="button" class="compliance-back">← Back to Inventory</button><section class="page-header"><div><p class="eyebrow">Illustrative report · ${r[0]}</p><h1>${r[2]}</h1><p>${r[1]} · ${r[3]}</p></div></section>${readonly}<section class="refresh-panel"><h2>Report Summary</h2><div class="refresh-row"><span>Status</span><strong>${r[4]}</strong></div><div class="refresh-row"><span>Overall condition</span><strong>${r[5]}</strong></div><h2>Inspection Notes</h2><p>${r[6]}</p><p>Fictional sample report — no actual inspection or tenant data.</p></section>`;content.querySelector('.compliance-back').onclick=inventory;window.scrollTo(0,0)});
}

function sampleRegister(title,subtitle,headers,records){tablePage({eyebrow:'Demo Workspace',title,subtitle,headers,rows:records.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>')})}


function diary(){sampleRegister('Diary','Upcoming appointments and portfolio tasks.',['Date','Property','Appointment','Status'],[['03 Aug 2026','29 Riverside Walk','Contractor visit','Booked'],['05 Aug 2026','7 Orchard Mews','Mid-term inspection','Scheduled'],['07 Aug 2026','116 Park Road','Viewing','Scheduled']])}
function financeMenu(){content.innerHTML='<section class="refresh-welcome"><small>Client Accounting</small><h1>Finance</h1><p>Manage rent, landlord statements and business finances.</p></section>'+readonly+'<div class="refresh-tiles" style="margin-top:18px">'+['Rent Receipts','Rent Calendar / Ledger','Landlord Statements','Client Payments','Recharges','Business Finance'].map((v,i)=>'<article><strong>£</strong><button class="refresh-link" data-fin="'+i+'">'+v+'</button></article>').join('')+'</div>';content.querySelectorAll('[data-fin]').forEach(b=>b.onclick=()=>{let i=Number(b.dataset.fin);if(i===1){finance()}else{let names=['Rent Receipts','','Landlord Statements','Client Payments','Recharges','Business Finance'];let rows=[[['18 Willow Close','01 Jul 2026','£925.00','Received'],['29 Riverside Walk','01 Jul 2026','£250.00','Part paid']],[],[['July 2026','Sample landlord statement','£925.00','Illustrative']], [['July 2026','Sample client payment','£800.00','Illustrative']], [['18 Willow Close','Cupboard repair','£45.00','Illustrative']], [['July 2026','Office expenses','£120.00','Illustrative']]];sampleRegister(names[i],'Fictional financial examples.',['Reference','Description / date','Amount','Status'],rows[i])}content.insertAdjacentHTML('afterbegin','<button class="compliance-back">← Back to Finance</button>');content.querySelector('.compliance-back').onclick=financeMenu})}

function accountDemo(business=false,tab=0){
const names=business?['Overview','Income','Expenses','Recurring Expenses','Outstanding Payments']:['Overview','Rent Ledger','Rent Received','Sales Invoices / Agency Charges','Supplier Invoices','Suppliers','Landlord Statements','Payments'];
const title=business?'Business Finance':'Client Account';
const tiles=(items)=>'<div class="refresh-tiles" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr));margin:12px 0 20px">'+items.map(([label,value,note])=>'<article><span>'+label+'</span><strong>'+value+'</strong><small>'+note+'</small></article>').join('')+'</div>';
const panel=(title,body)=>'<section class="refresh-panel" style="margin:16px 0"><h2>'+title+'</h2>'+body+'</section>';
const line=(label,value)=>'<div style="display:flex;justify-content:space-between;gap:12px;background:#f3f4f8;border-radius:9px;padding:15px;margin:8px 0"><span>'+label+'</span><strong>'+value+'</strong></div>';
const tabs='<div style="display:flex;flex-wrap:wrap;gap:6px;background:#eef0f4;padding:7px;border-radius:12px;margin:18px 0">'+names.map((n,i)=>'<button data-acct="'+i+'" style="flex:1;min-width:100px;padding:14px 8px;border:0;border-radius:9px;font-weight:600;background:'+(i===tab?'#24263b':'transparent')+';color:'+(i===tab?'#fff':'#475569')+'">'+n+'</button>').join('')+'</div>';
const workflow=[['Check Rent Due','Review expected rent and recorded payments.',1],['Send Tenant Receipts','Review recorded rent and sample receipts.',2],['Check Recharges & Deductions','Review supplier invoices and landlord deductions.',4],['Prepare & Approve Statements','Review sample landlord statements.',6],['Record Landlord Payments','Review recorded payment dates and references.',7]];
let body='';
if(tab===0){body=business?'<p>Reporting month · July 2026</p><h2>Operating performance</h2><p>Operating receipts and costs for the selected period.</p>'+tiles([['Fees received','£1,850.00','Operating income'],['Total monthly costs','£1,420.00','Operating expenses'],['Operating Result','+£430.00','Income less costs']])+'<h2>Cash flow</h2>'+tiles([['Money In','£2,050.00','Including director funds'],['Money Out','£1,420.00','Recorded payments'],['Net Cash Flow','+£630.00','July 2026']])+panel('Outstanding expenses · reporting month',line('Outstanding','£120.00'))+panel("Director’s Current Account (DCA)",tiles([['Opening recorded balance','£500.00',''],['Funds introduced this month','£200.00',''],['Repayments this month','£0.00',''],['Recorded balance owed to director','£700.00','']]))+'<div class="refresh-columns">'+panel('Where the money goes',[['Salaries',800],['Property Portals',300],['Office Rent & Utilities',200],['Software',120]].map(([n,v])=>line(n,'£'+v.toFixed(2))+'<div style="height:8px;background:#e9eaf0;border-radius:8px"><div style="height:8px;border-radius:8px;background:#a3aaca;width:'+v/1420*100+'%"></div></div>').join(''))+panel('Financial attention',line('Overdue obligations','1')+line('Awaiting amount','0')+line('Expected costs this month','1'))+'</div>':tiles([['Rent Due This Month','£5,375.00','July 2026'],['Rent Received This Month','£4,450.00','Recorded receipts'],['Supplier Payments Due','£45.00','Approved, not yet paid'],['Landlord Payments Due','£0.00','Approved statements']])+panel('Daily Workflow',workflow.map(([n,d,i],j)=>'<button data-acct="'+i+'" style="display:flex;align-items:center;gap:16px;width:100%;text-align:left;background:white;color:#24263b;border:1px solid #e1e3e9;border-radius:12px;padding:18px;margin:10px 0"><strong style="background:#e8ebf8;padding:12px;border-radius:9px">'+(j+1)+'</strong><span style="flex:1"><strong>'+n+'</strong><br><small>'+d+'</small></span>→</button>').join(''))}
else{let rows=business?[[ ],[['Management fees','£1,850.00','Received']],[['Salaries','£800.00','Paid'],['Property portals','£300.00','Paid'],['Office rent','£200.00','Paid'],['Software','£120.00','Paid']],[['Software subscription','£120.00','Monthly']],[['August software subscription','£120.00','Outstanding']]][tab]:[[],demoData.finance.map(r=>[r[0],r[3],r[6]]),demoData.finance.map(r=>[r[0],r[4],r[6]]),[['Management fee · Willow Close','£92.50','Recorded']],[['Cupboard repair · Willow Close','£45.00','Approved']],[['Harbour Property Repairs','—','Active']],[['July · Willow Close','£832.50','Paid']],[['July · Willow Close','£832.50','Paid']]][tab];body=panel(names[tab],'<div class="table-scroll"><table class="finance-table"><thead><tr><th>Reference</th><th>Amount</th><th>Status</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>')}
content.innerHTML='<section class="refresh-welcome"><small>Harbour &amp; Key Lettings</small><h1>'+title+'</h1><p>'+(business?'Track fees, costs, cash flow and outstanding payments.':'Manage tenant rent, landlord deductions, statements and payments.')+'</p></section>'+readonly+'<div style="display:flex;gap:8px;margin:14px 0"><button class="secondary-action" data-switch="0">Client Account</button><button class="secondary-action" data-switch="1">Business Finance</button></div>'+tabs+body;
content.querySelectorAll('[data-acct]').forEach(b=>b.onclick=()=>accountDemo(business,Number(b.dataset.acct)));content.querySelectorAll('[data-switch]').forEach(b=>b.onclick=()=>accountDemo(b.dataset.switch==='1'));
}


function demoReportTable(headers,rows){return '<div class="table-scroll"><table class="finance-table"><thead><tr>'+headers.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function demoPanel(title,body){return '<section class="refresh-panel" style="margin:18px 0;padding:24px"><h2>'+title+'</h2>'+body+'</section>'}
function demoSearch(){return '<input type="search" class="demo-search" placeholder="Search records..." style="padding:14px;width:100%;max-width:650px;border:1px solid #ddd;border-radius:10px;margin:12px 0">'}
function demoBindSearch(){content.querySelector('.demo-search')?.addEventListener('input',e=>content.querySelectorAll('tbody tr').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(e.target.value.toLowerCase())))}
function demoBars(items){const max=Math.max(1,...items.map(x=>x[1]));return '<div style="display:flex;gap:20px;justify-content:space-around;padding:24px 0">'+items.map(([n,v],i)=>'<div style="flex:1;text-align:center"><strong>'+v+'</strong><div style="height:150px;display:flex;align-items:end;justify-content:center;background:repeating-linear-gradient(to top,transparent 0 48px,#eef0f4 49px 50px)"><div style="width:40%;height:'+v/max*100+'%;background:'+['#34476c','#b9a15b','#518675'][i%3]+';border-radius:8px 8px 0 0"></div></div><p>'+n+'</p></div>').join('')+'</div>'}
function reports(tab=0){
const names=['Executive Overview','Rent & Arrears','Property Portfolio','Compliance','Maintenance','Business Performance','Financial Performance'];
const descriptions=['Track rent collection and outstanding balances.','Explore instructions, property status and landlords.','Review certificates and upcoming renewal dates.','Review reported jobs, progress and resolution history.','Analyse instructions, viewings and applicant activity.','Review agency income and client account activity.'];
const colors=['#e8eaf8','#e7efe7','#f8f0d9','#f3e6e3','#eee8f7','#e4efed'];
let body='';
if(!tab){body='<div style="display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;margin:24px 0"><div><h2>Explore your reports</h2><p>Select a report to review performance and investigate records.</p></div><div style="display:flex;align-items:center;gap:20px;background:white;padding:20px;border-radius:16px"><div style="width:110px;height:110px;border-radius:50%;background:conic-gradient(#b9a15b 83.3%,#e8eaee 0);display:grid;place-items:center"><strong style="background:white;border-radius:50%;width:88px;height:88px;display:grid;place-items:center;font-size:23px">83%</strong></div><div><strong>Portfolio Health</strong><p>Occupancy indicator</p><small>5 of 6 properties occupied · sample metric</small></div></div></div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px">'+names.slice(1).map((n,i)=>'<article style="background:'+colors[i]+';padding:26px;border-radius:18px;min-height:210px;display:flex;flex-direction:column"><i class="fa-solid fa-'+['chart-column','building','shield-halved','screwdriver-wrench','chart-line','wallet'][i]+'" style="font-size:25px;color:#786634"></i><h2 style="margin:20px 0 12px;font-size:clamp(17px,2vw,24px);line-height:1.25">'+n+'</h2><p>'+descriptions[i]+'</p>'+('<button data-report="'+(i+1)+'" style="border:0;background:transparent;color:#34476c;font-weight:bold;padding:12px 0;margin-top:auto;align-self:flex-start;box-shadow:none;pointer-events:auto;cursor:pointer">View report →</button>')+'</article>').join('')+'</div>'}
else{const datasets=[null,[['Property','Tenant','Due date','Rent due','Allocated','Outstanding','Status'],demoData.finance],[['Property','Postcode','Tenant','Rent','Status','Compliance'],demoData.properties],[['Property','Certificate','Expiry date','Window','Status'],demoData.compliance],[['Reference','Property','Issue','Priority','Status'],demoData.maintenance],[['Applicant','Property','Stage','Date','Status'],demoData.applicants],[['Metric','Amount','Period'],[['Agency fees','£1,850.00','July 2026'],['Operating costs','£1,420.00','July 2026'],['Operating result','£430.00','July 2026']]]];
const charts=[null,[['Received',4450],['Outstanding',925]],[['Occupied',5],['Available',1]],[['Valid',2],['Due soon',1],['Action required',2]],[['Open jobs',4]],[['Applicants',3],['Viewing booked',1]],[['Fees',1850],['Costs',1420],['Result',430]]];
body=demoPanel(['','Rent Collection','Portfolio at a glance','Certificate status','Maintenance status','Business activity','Financial performance'][tab],demoBars(charts[tab]))+demoPanel(names[tab],demoSearch()+demoReportTable(...datasets[tab]))}
content.innerHTML='<section class="refresh-welcome"><small>PORTFOLIO INTELLIGENCE</small><h1>Reports</h1><p>See the health of the portfolio, identify priorities and review records.</p></section>'+readonly+demoPanel('Report selection','<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:end"><label>REPORT<br><select id="demoReportSelect" style="padding:14px;border:1px solid #ddd;border-radius:9px">'+names.map((n,i)=>'<option value="'+i+'" '+(tab===i?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label>PERIOD<br><select style="padding:14px;border:1px solid #ddd;border-radius:9px"><option>July 2026 · Sample period</option></select></label><button id="demoReportRefresh" class="secondary-action">Refresh</button></div>')+body;
content.querySelector('#demoReportSelect').onchange=e=>reports(Number(e.target.value));content.querySelector('#demoReportRefresh').onclick=()=>reports(tab);content.querySelectorAll('[data-report]').forEach(b=>b.onclick=()=>reports(Number(b.dataset.report)));demoBindSearch();
}
function settings(tab=2){
const names=['General','Company','Users','Security','Integrations','Data Migration','Subscription','Audit Log'];
const icons=['sliders','building','users','lock','plug','database','credit-card','clock-rotate-left'];
const values=[[['Currency','GBP'],['Time zone','Europe/London'],['Notifications','Disabled in public demo']],[['Agency','Harbour & Key Lettings'],['Location','Peterborough'],['Email','office@example.com']],[['Alice Morgan · alice@example.com','Manager / Owner','Active','01 Jul 2026'],['Thomas Blake · thomas@example.com','Administrator','Active','02 Jul 2026'],['Maya Ellis · maya@example.com','Finance','Active','03 Jul 2026']],[['Access','Read-only demo'],['Permissions','Changes disabled']],[['Email integration','Not connected in demo'],['External services','Disabled']],[['Import records','Disabled in demo']],[['Workspace','Demonstration'],['Billing','Not applicable']],[['31 Jul 2026','Demo user','Sample payment recorded'],['30 Jul 2026','Demo user','Sample certificate uploaded']]];
const headers=tab===2?['User','Role','Status','Joined']:tab===7?['Date','User','Activity']:['Setting','Sample value'];
const rows=values[tab].map(r=>tab===2?[r[0],badge(r[1]),badge(r[2]),r[3]]:r);
content.innerHTML='<section class="refresh-welcome"><h1>Settings</h1><p>Manage your workspace, users and security.</p></section>'+readonly+'<div style="display:grid;grid-template-columns:minmax(160px,22%) minmax(0,1fr);gap:22px;margin-top:20px;align-items:start"><section class="refresh-panel" style="padding:14px">'+names.map((n,i)=>'<button data-setting="'+i+'" style="display:block;text-align:left;width:100%;border:0;padding:16px 12px;border-radius:10px;background:'+(i===tab?'#e4efed':'transparent')+';color:#344054;font-weight:600"><i class="fa-solid fa-'+icons[i]+'" style="color:#a38d50;margin-right:9px"></i>'+n+'</button>').join('')+'</section><section class="refresh-panel" style="padding:24px;min-height:320px"><h2>'+names[tab]+'</h2><p>'+(tab===2?'Manage access, roles and account status.':'Sample workspace configuration.')+'</p>'+demoSearch()+demoReportTable(headers,rows)+'</section></div>';
content.querySelectorAll('[data-setting]').forEach(b=>b.onclick=()=>settings(Number(b.dataset.setting)));demoBindSearch();
}

const views = {
  dashboard,
  properties,
  landlords,
  tenants,
  applicants,
  compliance,
  inventory,
  maintenance,
  diary,
  documents,
  finance:()=>accountDemo(false),
  reports,
  settings
};

function openView(name, updateHash=true) {
  const view = views[name] || dashboard;
  navItems.forEach(item => item.classList.toggle('active', item.dataset.view === name));
  view();
  if (updateHash) history.replaceState(null,'',`#${name}`);
  window.scrollTo({top:0, behavior:'smooth'});
}

navItems.forEach(item => item.addEventListener('click', event => { event.preventDefault(); openView(item.dataset.view); }));
document.querySelector('.demo-disabled-action')?.addEventListener('click', event => event.preventDefault());
openView(location.hash.replace('#','') || 'dashboard', false);
