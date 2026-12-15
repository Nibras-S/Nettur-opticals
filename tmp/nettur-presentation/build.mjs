import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {Presentation, PresentationFile} from '@oai/artifact-tool';
const root='/home/nibras-s/Desktop/Projects/Nettur opticals';
const build=path.join(root,'tmp/nettur-presentation');
const skill='/home/nibras-s/.codex/plugins/cache/openai-primary-runtime/presentations/26.1123.11515/skills/presentations';
const runtime='/home/nibras-s/.cache/codex-runtimes/codex-primary-runtime/dependencies';
process.env.RUNTIME_NODE_MODULES=runtime+'/node/node_modules';
const C={ink:'#103C3A',green:'#226B63',gold:'#AD8750',cream:'#F6F3EC',gray:'#526664',white:'#FFFFFF'};
const p=Presentation.create({slideSize:{width:1280,height:720}});
function text(s,t,x,y,w,h,size=25,color=C.ink,bold=false){const a=s.shapes.add({geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});a.text=t;a.text.style={typeface:'Arial',fontSize:size,color,bold,margin:0};return a;}
function slide(title,dark=false){const s=p.slides.add();s.background.fill=dark?C.ink:C.cream;text(s,title,76,70,1120,110,44,dark?C.white:C.ink,true);text(s,String(p.slides.items.length).padStart(2,'0'),1155,666,48,22,15,dark?'#B9CFCA':C.gray);return s;}
function note(s,t){s.speakerNotes.text=t;}
function block(s,head,body,x,y,w=500,dark=false){text(s,head,x,y,w,40,27,dark?'#D6B77F':C.green,true);text(s,body,x,y+53,w,140,26,dark?C.white:C.ink);}
async function image(s,file,x,y,w,h,fit='cover'){const b=await fs.readFile(path.join(root,file));s.images.add({blob:b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),contentType:file.endsWith('.webp')?'image/webp':'image/png',alt:'Illustrative eyewear imagery from the website concept',fit,position:{left:x,top:y,width:w,height:h}});}
// 1
{
 const s=slide('',true);await image(s,'public/images/editorial/gold-eyewear-portrait.png',730,0,550,720);
 text(s,'NETTUR OPTICALS',76,82,610,40,26,'#D6B77F',true);
 text(s,'Website Relaunch\n& Digital Growth',76,245,650,150,58,C.white,true);
 text(s,'A premium website experience built around\noptical expertise and customer convenience',76,440,610,90,27,C.white);
 text(s,'Client presentation\n10 December 2026',76,616,580,50,18,'#B9CFCA');
 note(s,'Proposal for Nettur Opticals, Thalassery. Cover imagery comes from the existing project and is illustrative. It does not depict a Nettur customer or confirm stocked products. All capabilities described in this deck are proposed scope unless explicitly identified as part of the current concept.');
}
// 2
{
 const s=slide('The website relaunch begins with the domain');
 text(s,'The previous website is offline following a missed domain renewal, as reported in the project brief.',76,195,1090,82,30);
 block(s,'Domain recovery','Check the registrar account and ownership. Renew or restore the domain if the registrar still allows recovery.',76,320,510);
 block(s,'If recovery is unavailable','Check whether the original domain can be registered again. If another owner holds it, agree an alternative or an acquisition budget.',685,320,510);
 text(s,'Client ownership, auto-renewal and renewal reminders should form part of the relaunch handover.',76,562,1100,74,26,C.green,true);
 note(s,'Source: user project brief, 10 December 2026. The user reports that the previous website went offline after non-renewal. The project README references netturopticals.com. The public website could not be accessed through the research tool, which does not prove expiry, deletion or ownership. Registrar status, recovery window, availability and fees remain unverified. No domain purchase is included or authorised by this presentation.');
}
// 3
{
 const s=slide('Optical expertise should lead the brand story');
 text(s,'The new website should communicate the experience customers value when they visit Nettur in person.',76,190,1080,84,31);
 block(s,'A credible company story','An approved brand history, genuine team and store photographs, and a clear account of Nettur’s optical experience.',76,320,510);
 block(s,'Evidence customers can see','Detailed product information, clear service explanations, authentic customer feedback and accurate store details.',685,320,510);
 text(s,'Founding year to confirm: “Since 1975” remains unverified and should only appear after client confirmation.',76,567,1100,66,24,C.green,true);
 note(s,'Sources: project data/site.ts sets establishedYear to null. README states that the founding date is unconfirmed. Public searches did not establish 1975 as Nettur Opticals’ founding year. https://bocherxlens.com/dealers/nettur-opticals independently lists Nettur Opticals in Thalassery. Do not use a date from a similarly named optical business or infer the founding date from tax registration. Reviewed 10 December 2026.');
}
// 4
{
 const s=slide('A premium direction for the new website');
 await image(s,'public/images/editorial/gold-frame-detail.png',755,205,449,405);
 text(s,'A website with the polish of an international eyewear retailer, grounded in Nettur’s own identity.',76,198,600,105,31);
 text(s,'Generous space and confident typography\n\nConsistent product photography\n\nSimple browsing on mobile\n\nClear paths to purchase or visit the store',76,340,600,260,27);
 note(s,'Design proposal informed by the existing project’s editorial eyewear assets and catalogue structure. Image: public/images/editorial/gold-frame-detail.png, illustrative concept asset. It does not establish stock, supplier affiliation or brand authorisation. The scope covers the website’s visual identity and experience. A wider company logo or offline rebrand would require separate agreement.');
}
// 5
{
 const s=slide('Two approaches to the website');
 const vals=[['Decision area','Approach 1: Showcase','Approach 2: Ecommerce'],['Customer action','Explore online, buy in store','Buy online or visit the store'],['Product experience','Catalogue, details and enquiries','Catalogue, cart and checkout'],['Bookings','Enquiry or booking request','Scheduled booking and confirmation'],['Store responsibilities','Keep products and enquiries current','Also manage stock, orders and delivery'],['Investment and complexity','Lower initial scope','Higher scope and ongoing operations']];
 const t=s.tables.add({rows:vals.length,columns:3,left:76,top:210,width:1128,height:345,columnWidths:[258,420,450],values:vals});
 t.borders.assign({style:'solid',fill:'#D3DCD5',width:1});
 for(let r=0;r<vals.length;r++)for(let c=0;c<3;c++){let cell=t.getCell(r,c);cell.fill=r===0?C.ink:(r%2?C.white:C.cream);cell.text.style={typeface:'Arial',fontSize:22,color:r===0?C.white:C.ink,bold:r===0||c===0};}
 text(s,'Recommendation: Approach 2, delivered in phases that match the store’s operational readiness.',76,590,1100,65,27,C.green,true);
 note(s,'Both approaches are proposed delivery options. Booking details, catalogue size, platform, payment provider, service area and commercial terms require agreement. The comparison describes relative scope, not a fixed quotation or a guaranteed business outcome.');
}
// 6
{
 const s=slide('Approach 1: Product showcase');
 text(s,'Customers discover products online and complete their purchase at Nettur’s store.',76,185,1090,90,32);
 block(s,'Customer experience','Browse frames, sunglasses and contact lenses. Explore product details, shortlist styles and contact the store.',76,315,510);
 block(s,'Store conversion','Product enquiries through WhatsApp or a form. Clear store directions, contact details and a request to book a visit.',685,315,510);
 text(s,'Best fit when the priority is a strong online presence and more informed store visits.',76,555,1090,55,28,C.green,true);
 note(s,'The current repository already demonstrates product browsing, product details and enquiry paths. It contains illustrative catalogue material and UI concepts, which do not prove live stock, pricing or working ecommerce. This approach deliberately completes the sale in store. A saved shortlist or visit request requires the agreed production implementation.');
}
// 7
{
 const s=slide('Approach 2: Ecommerce',true);
 text(s,'Recommended',76,185,700,36,25,'#D6B77F',true);
 text(s,'Customers can purchase directly from the website while retaining access to Nettur’s personal guidance.',76,245,1080,95,34,C.white);
 block(s,'Online purchasing','Product options, cart and secure payment. Delivery or store collection, depending on the agreed service area.',76,390,510,true);
 block(s,'Assisted eyewear orders','A clear prescription submission or consultation route. Staff verify lens requirements before fulfilling prescription orders.',685,390,510,true);
 note(s,'Ecommerce is a proposed future capability, not a claim about the existing site. Payment gateway, product variants, inventory, shipping and fulfilment require production integration. Prescription order handling requires a client-approved workflow and staff review. Launch with categories the store can fulfil reliably, then expand. No revenue uplift or conversion guarantee is implied.');
}
// 8
{
 const s=slide('Pre-booking and consultation');
 text(s,'A clear appointment journey helps customers plan a visit and helps the team prepare.',76,188,1050,80,32);
 block(s,'Customer booking','Choose an approved service and preferred time. Share contact details and receive a request or booking confirmation.',76,320,510);
 block(s,'Store coordination','Manage available slots, confirm appointments and send reminders. Staff can review any notes before the visit.',685,320,510);
 text(s,'Consultation types and staff availability will determine the booking scope. Online video consultation can be a separate addition.',76,555,1100,80,25,C.gray);
 note(s,'Proposed appointment capability. Confirm which optical services Nettur actually offers, who delivers them, appointment lengths, hours, capacity, cancellation process and reminder channels. A booking request and an instantly confirmed slot are different scopes. The proposal does not assert clinical qualifications or an existing online medical service.');
}
// 9
{
 const s=slide('Optional upgrade: Camera virtual try-on');
 text(s,'Customers preview selected frames on their face before deciding what to buy or try in store.',76,188,1090,90,32);
 block(s,'Proposed experience','Open a compatible device camera with permission. Switch between supported frames and save a favourite or continue to purchase.',76,328,510);
 block(s,'What implementation needs','A compatible try-on provider, accurate frame assets and testing across supported phones and browsers. Licensing may add recurring costs.',685,328,510);
 text(s,'Virtual try-on provides a visual preview. Final fit, measurements and prescription suitability still need appropriate checks.',76,567,1100,65,24,C.gray);
 note(s,'Optional concept rather than a committed feature. Provider selection, supported catalogue, asset preparation, camera consent, data handling, browser compatibility and licence fees require discovery and a separate estimate. No facial measurement accuracy, biometric capability or clinical suitability claim is made. This deck does not recommend a specific vendor.');
}
// 10
{
 const s=slide('Ecommerce includes daily store operations');
 block(s,'Catalogue and availability','Maintain approved product images, prices, frame options and stock. Assign a team member to keep the catalogue accurate.',76,205,510);
 block(s,'Orders and fulfilment','Confirm orders, check prescription details where relevant, pack products and manage delivery or collection.',685,205,510);
 block(s,'Customer support','Agree who handles booking changes, order enquiries, returns and refunds. Publish clear customer-facing policies.',76,435,510);
 block(s,'Website care','Assign ownership of domain renewals, backups and updates. Review enquiries, bookings and completed orders after launch.',685,435,510);
 note(s,'Operational scope checklist for the proposed ecommerce model. Delivery coverage, charges, return eligibility, support hours and policies require client approval before publication. Domain and hosting are ongoing costs. Payment processing, messages and optional virtual try-on may also carry third-party charges. All fees and support arrangements require quotation.');
}
// 11
{
 const s=slide('A phased route to launch');
 const rows=[['01','Brand and website foundation','Resolve the domain, approve the brand story and design, and prepare the real catalogue.'],['02','Ecommerce and appointments','Configure checkout, order handling and booking. Test payments and the full customer journey.'],['03','Optional virtual try-on','Pilot supported frames after assessing the provider, assets and recurring cost.']];
 rows.forEach((r,i)=>{let y=205+i*142;text(s,r[0],76,y,85,65,44,C.gold,true);text(s,r[1],195,y,1000,38,28,C.green,true);text(s,r[2],195,y+48,970,75,27);});
 note(s,'Proposed sequence rather than a confirmed schedule. Launch dates and pricing follow approval of catalogue size, integrations, domain status and content readiness. The foundation can support Approach 1 as a standalone release or serve as phase one of Approach 2. Measure product enquiries and store-direction clicks for the showcase route, and completed orders, booking completion and support load for ecommerce.');
}
// 12
{
 const s=slide('Recommended next step',true);
 text(s,'Approve ecommerce as the target,\nwith a phased launch',76,200,1080,125,49,C.white,true);
 text(s,'Confirm the founding year and brand story.\nChoose the initial catalogue and fulfilment area.\nAgree booking services and daily responsibilities.\nDecide whether virtual try-on belongs in a later phase.',76,380,1090,190,29,C.white);
 text(s,'A detailed scope, delivery schedule and quotation follow these decisions.',76,615,1090,40,24,'#D6B77F');
 note(s,'Client decision slide. Approach 1 remains available if Nettur prioritises a showcase website and store enquiries. This proposal contains no invented prices or committed deadlines. Domain recovery, hosting, payments, booking channels and virtual try-on costs will be itemised as applicable in the agreed quotation.');
}
await fs.mkdir(build+'/.codex-finalizer',{recursive:true});
const candidate=build+'/.codex-finalizer/candidate.pptx';
await (await PresentationFile.exportPptx(p)).save(candidate);
const {finalizePresentation}=await import(pathToFileURL(skill+'/container_tools/artifact_tool_utils.mjs').href);
await finalizePresentation({workspaceDir:root,candidatePath:candidate,finalPath:root+'/output/presentations/Nettur_Opticals_Website_Relaunch_Proposal.pptx',pythonExecutable:runtime+'/python/bin/python3',integrityValidatorPath:skill+'/container_tools/inspect_presentation_package_integrity.py',layoutValidatorPath:skill+'/container_tools/inspect_presentation_layout_geometry.py',layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-heading-fit','--require-native-table-slide','5'],requiredNativeTableOwnerSlides:[5],fontPolicy:{basis:'design',families:['Arial']},verifyArtifactToolImport:true,receiptPath:build+'/.codex-finalizer/validation.json'});
for(let i=0;i<p.slides.items.length;i++){const b=await p.export({slide:p.slides.items[i],format:'png',scale:1});await fs.writeFile(build+`/slide-${String(i+1).padStart(2,'0')}.png`,new Uint8Array(await b.arrayBuffer()));}
console.log('Completed 12 slides');
