import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {Presentation, PresentationFile} from '@oai/artifact-tool';
const root='/home/nibras-s/Desktop/Projects/Nettur opticals';
const build=path.join(root,'tmp/nettur-presentation');
const skill='/home/nibras-s/.codex/plugins/cache/openai-primary-runtime/presentations/26.1123.11515/skills/presentations';
const runtime='/home/nibras-s/.cache/codex-runtimes/codex-primary-runtime/dependencies';
process.env.RUNTIME_NODE_MODULES=runtime+'/node/node_modules';
const C={ink:'#174B7D',green:'#215E99',gold:'#215E99',cream:'#FFFFFF',gray:'#5E6B7B',white:'#FFFFFF'};
const logoBytes=await fs.readFile('/home/nibras-s/Desktop/Projects/Client Proposal/assets/company/N3GLOBALTECH.png');
function n3logo(s,x,y,w,h){s.images.add({blob:logoBytes.buffer.slice(logoBytes.byteOffset,logoBytes.byteOffset+logoBytes.byteLength),contentType:'image/png',alt:'N3 Global Tech',fit:'contain',position:{left:x,top:y,width:w,height:h}});}
const p=Presentation.create({slideSize:{width:1280,height:720}});
function text(s,t,x,y,w,h,size=25,color=C.ink,bold=false){const a=s.shapes.add({geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});a.text=t;a.text.style={typeface:'Arial',fontSize:size,color,bold,margin:0};return a;}
function slide(title,dark=false){const s=p.slides.add();s.background.fill=C.white;if(title){n3logo(s,1002,21,202,45);text(s,title,76,93,1120,89,42,C.ink,true);text(s,'Prepared by N3 Global Tech  /  Confidential',76,671,940,24,15,C.gray);text(s,String(p.slides.items.length).padStart(2,'0'),1155,671,48,22,15,C.gray);}return s;}
function note(s,t){s.speakerNotes.text=t;}
function block(s,head,body,x,y,w=500,dark=false){text(s,head,x,y,w,40,27,C.green,true);text(s,body,x,y+53,w,140,26,C.ink);}
async function image(s,file,x,y,w,h,fit='cover'){const b=await fs.readFile(path.join(root,file));s.images.add({blob:b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),contentType:file.endsWith('.webp')?'image/webp':'image/png',alt:'Illustrative eyewear imagery from the website concept',fit,position:{left:x,top:y,width:w,height:h}});}
// Cover
{
 const s=slide('');n3logo(s,76,72,345,77);
 text(s,'DIGITAL PRESENCE TRANSFORMATION',76,214,1100,32,22,C.green,true);
 text(s,'Nettur Opticals\nWebsite Relaunch Proposal',76,276,1110,145,58,C.ink,true);
 text(s,'A premium digital presence that reflects Nettur’s optical expertise\nand creates clear paths to store visits, online purchases and appointments.',76,451,1100,95,28,C.gray);
 text(s,'Prepared by N3 Global Tech\nPrepared for Nettur Opticals, Thalassery\n10 December 2026',76,599,1000,78,20,C.gray);
 note(s,'Prepared by N3 Global Tech for Nettur Opticals. Presentation structure and company identity follow the existing N3 Global Tech proposal references in Client Proposal. Business history, pricing and dates remain subject to confirmation.');
}
// Executive summary
{
 const s=slide('Project understanding and recommendation');
 text(s,'Nettur needs a website that restores its online presence and presents the business with the credibility customers expect from an established optical retailer.',76,204,1100,115,31);
 block(s,'What N3 Global Tech proposes','A custom website with a clear brand story, a structured eyewear catalogue and simple journeys for customers on mobile and desktop.',76,360,510);
 block(s,'Recommended direction','Ecommerce with appointment booking, introduced in phases. A showcase website remains an option if store visits are the immediate priority.',685,360,510);
 text(s,'The goal is a stronger brand presence and a convenient customer experience supported by manageable store operations.',76,583,1100,65,25,C.green,true);
 note(s,'Source: Nettur user brief and existing project. Proposal flow follows PROPOSAL_WORKFLOW_GUIDELINES.md and the executive-summary approach in clients/abdul_sathar/FINAL_N3GLOBALTECH_Proposal.pdf. This is a proposed direction, not a guarantee of sales outcomes.');
}
// 2
{
 const s=slide('Current state and domain recovery');
 text(s,'The previous website is offline following a missed domain renewal. The relaunch needs a confirmed domain and clear ownership of future renewals.',76,195,1090,82,30);
 block(s,'Domain recovery','Check the registrar account and ownership. Renew or restore the domain if the registrar still allows recovery.',76,320,510);
 block(s,'If recovery is unavailable','Check whether the original domain can be registered again. If another owner holds it, agree an alternative or an acquisition budget.',685,320,510);
 text(s,'Client ownership, auto-renewal and renewal reminders should form part of the relaunch handover.',76,562,1100,74,26,C.green,true);
 note(s,'Source: user project brief, 10 December 2026. The user reports that the previous website went offline after non-renewal. The project README references netturopticals.com. The public website could not be accessed through the research tool, which does not prove expiry, deletion or ownership. Registrar status, recovery window, availability and fees remain unverified. No domain purchase is included or authorised by this presentation.');
}
// 3
{
 const s=slide('Brand positioning and credibility');
 text(s,'The new website should communicate the experience customers value when they visit Nettur in person.',76,190,1080,84,31);
 block(s,'A credible company story','An approved brand history, genuine team and store photographs, and a clear account of Nettur’s optical experience.',76,320,510);
 block(s,'Evidence customers can see','Detailed product information, clear service explanations, authentic customer feedback and accurate store details.',685,320,510);
 text(s,'Founding year to confirm: “Since 1975” remains unverified and should only appear after client confirmation.',76,567,1100,66,24,C.green,true);
 note(s,'Sources: project data/site.ts sets establishedYear to null. README states that the founding date is unconfirmed. Public searches did not establish 1975 as Nettur Opticals’ founding year. https://bocherxlens.com/dealers/nettur-opticals independently lists Nettur Opticals in Thalassery. Do not use a date from a similarly named optical business or infer the founding date from tax registration. Reviewed 10 December 2026.');
}
// 4
{
 const s=slide('Proposed website design direction');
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
 text(s,'Recommended',76,185,700,36,25,C.green,true);
 text(s,'Customers can purchase directly from the website while retaining access to Nettur’s personal guidance.',76,245,1080,95,34,C.ink);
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
 const s=slide('Phased delivery roadmap');
 const rows=[['01','Brand and website foundation','Resolve the domain, approve the brand story and design, and prepare the real catalogue.'],['02','Ecommerce and appointments','Configure checkout, order handling and booking. Test payments and the full customer journey.'],['03','Optional virtual try-on','Pilot supported frames after assessing the provider, assets and recurring cost.']];
 rows.forEach((r,i)=>{let y=205+i*142;text(s,r[0],76,y,85,65,44,C.gold,true);text(s,r[1],195,y,1000,38,28,C.green,true);text(s,r[2],195,y+48,970,75,27);});
 note(s,'Proposed sequence rather than a confirmed schedule. Launch dates and pricing follow approval of catalogue size, integrations, domain status and content readiness. The foundation can support Approach 1 as a standalone release or serve as phase one of Approach 2. Measure product enquiries and store-direction clicks for the showcase route, and completed orders, booking completion and support load for ecommerce.');
}
// Delivery and investment
{
 const s=slide('Deliverables and investment approach');
 block(s,'Website foundation','Brand discovery and website structure. Custom responsive design, approved catalogue content, enquiry paths and launch preparation.',76,205,510);
 block(s,'Ecommerce extension','Cart and payment integration, agreed delivery or collection flow, order administration and appointment booking.',685,205,510);
 block(s,'Optional additions','Camera virtual try-on, video consultation and further integrations require a separate scope and estimate.',76,432,510);
 block(s,'Commercial quotation','N3 Global Tech will confirm the price and schedule after agreeing catalogue size, workflows and integrations. Recurring service costs will be itemised.',685,432,510);
 note(s,'Commercial structure follows the N3 Global Tech proposal references. No price, payment split or delivery commitment from another client has been copied. Domain, hosting, maintenance, payment processing, messaging and try-on licensing will be identified in the quotation as applicable.');
}
// Company approach
{
 const s=slide('Why N3 Global Tech');
 text(s,'Our approach combines business understanding with custom design and technology, shaped around Nettur’s customer experience and store operations.',76,200,1090,88,30);
 const lines=[['01','Understand the business, customer groups and store workflow.'],['02','Build the website around Nettur’s identity and approved history.'],['03','Make product discovery and service information easy to navigate.'],['04','Create clear routes to purchase, enquire or book a visit.'],['05','Develop a responsive platform with security and performance in mind.'],['06','Plan a foundation for agreed future integrations.'],['07','Keep communication, delivery reviews and handover clear.']];
 lines.forEach((r,i)=>{text(s,r[0],76,322+i*44,55,33,23,C.green,true);text(s,r[1],145,322+i*44,1055,34,24,C.ink);});
 note(s,'Source: seven-point N3 Global Tech methodology in PROPOSAL_WORKFLOW_GUIDELINES.md and Section 10 of clients/abdul_sathar/FINAL_N3GLOBALTECH_Proposal.pdf, adapted to Nettur. Specific support terms remain subject to agreement.');
}
// Team
{
 const s=slide('The N3 Global Tech team');
 block(s,'Nibras S','Founder & Chief Executive Officer\n\nBusiness strategy, client relationships and project direction.',76,222,340);
 block(s,'Nabeel P P','Co-Founder & Chief Technology Officer\n\nTechnology strategy, system architecture and technical planning.',474,222,340);
 block(s,'Nafih','Co-Founder & Chief Operating Officer\n\nProject delivery, operational planning and stakeholder coordination.',872,222,332);
 text(s,'Design, development and quality team',76,535,1100,38,28,C.green,true);
 text(s,'Supports the website experience, development, content integration, testing and deployment.',76,586,1100,70,26);
 note(s,'Leadership names, titles and roles sourced from the existing N3 Global Tech master proposal identity and Section 10 of clients/abdul_sathar/FINAL_N3GLOBALTECH_Proposal.pdf. No team profiles from KLAY or Flyger references have been reused.');
}
// Closing
{
 const s=slide('Next steps with N3 Global Tech');
 text(s,'Confirm the website approach and initial scope',76,205,1100,65,38,C.ink,true);
 text(s,'Approve the showcase or ecommerce direction.\nConfirm the founding year, catalogue and available services.\nAssign a client contact for content and operational decisions.\nReview the detailed quotation and delivery milestones.',76,316,1100,185,29);
 text(s,'Contact N3 Global Tech',76,548,1100,38,28,C.green,true);
 text(s,'nibras@n3global.tech     info@n3global.tech\nwww.n3global.tech',76,596,1100,62,24);
 note(s,'Contact details sourced from Section 10 of the existing N3 Global Tech proposal. Initial scope and commercial terms need client agreement. Approach 1 remains available and optional virtual try-on can follow a later release.');
}
await fs.mkdir(build+'/.codex-finalizer-n3',{recursive:true});
const candidate=build+'/.codex-finalizer-n3/candidate.pptx';
await (await PresentationFile.exportPptx(p)).save(candidate);
console.log('Exported '+p.slides.items.length+' slides to '+candidate);
