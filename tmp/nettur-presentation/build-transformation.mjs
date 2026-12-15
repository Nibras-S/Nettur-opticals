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
// 1
{
 const s=slide('');n3logo(s,76,86,345,77);
 text(s,'Nettur Opticals',76,265,1100,80,58,C.ink,true);
 text(s,'Digital Transformation Proposal',76,355,1100,70,44,C.ink,true);
 text(s,'A connected customer and store experience',76,457,1100,50,30,C.green);
 text(s,'Prepared by N3 Global Tech',76,585,1050,40,26,C.gray);
 note(s,'Proposal based on the client brief and existing Nettur website project.');
}
// Business direction
{
 const s=slide('A connected digital future for Nettur');
 text(s,'Present Nettur’s optical expertise online and connect the customer journey with daily store operations.',76,205,1100,100,35,C.ink,true);
 block(s,'Phase 1: Customer experience','Relaunch the website with a professional brand presence. Help customers explore products, visit the store, book appointments or purchase online.',76,355,510);
 block(s,'Phase 2: Store operations','Bring inventory, billing, staff and customer records into a centralized system, with agreed connections to the website.',685,355,510);
 text(s,'Nettur can begin with its preferred website approach and add the business system when ready.',76,590,1100,65,26,C.gray);
 note(s,'Proposed direction based on the user brief. These are target capabilities, not claims that the current website or Tradeflow already supports every function. No founding year or business performance figures are asserted.');
}
// 3
{
 const s=slide('Phase 1: Two website approaches');
 const vals=[['','1. Product showcase','2. Ecommerce (recommended)'],['Browse products','Product catalogue and details','Product catalogue and details'],['Purchase','Visit the store to buy','Buy online or in store'],['Contact and booking','WhatsApp enquiries and visit requests','Appointment booking and consultation requests'],['Store management','Update products and respond to enquiries','Also manage payments, stock and orders']];
 const t=s.tables.add({rows:vals.length,columns:3,left:76,top:215,width:1128,height:345,columnWidths:[230,420,478],values:vals});
 t.borders.assign({style:'solid',fill:'#D3DCD5',width:1});
 for(let r=0;r<vals.length;r++)for(let c=0;c<3;c++){const cell=t.getCell(r,c);cell.fill=r===0?C.ink:C.white;cell.text.style={typeface:'Arial',fontSize:24,color:r===0?C.white:C.ink,bold:r===0||c===0};}
 text(s,'Phase 1 starts with domain recovery or registration and the approved website design.',76,600,1100,50,25,C.gray);
 note(s,'The user reports a missed domain renewal. Domain availability and recovery remain unverified. Both approaches are proposed scope. The current repository demonstrates a catalogue and enquiry experience, not a confirmed production ecommerce system.');
}
// 4
{
 const s=slide('Phase 1: Ecommerce and customer convenience');
 block(s,'Online purchases','Customers select products, add them to a cart and pay online. Offer delivery or store collection within the agreed scope.',76,215,510);
 block(s,'Pre-booking and consultation','Customers request an appointment or choose an available slot. The store manages confirmations and customer follow-up.',685,215,510);
 text(s,'Customers can shop or book a visit through the same website.',76,495,1100,50,28,C.green,true);
 text(s,'The store verifies prescription orders before fulfilment. Delivery and booking services follow the agreed scope.',76,567,1100,64,27,C.gray);
 note(s,'Proposed ecommerce and appointment scope. Confirm which consultation services the store offers. Prescription submission, payment provider, fulfilment area and booking workflow require agreement.');
}
// 5
{
 const s=slide('Optional customer feature: Virtual try-on');
 text(s,'Help customers shortlist frames with a camera preview before buying or visiting the store.',76,215,1090,100,36,C.ink,true);
 text(s,'Available for supported frames and devices.\n\nRequires a try-on provider and suitable frame assets.\n\nSeparate implementation and licensing cost.',76,365,1100,210,29);
 text(s,'A visual preview. Final fit and prescription suitability still need checking.',76,607,1100,40,23,C.gray);
 note(s,'Optional future feature, subject to provider feasibility, camera consent, supported assets and device testing. No try-on vendor or pricing has been selected.');
}
// Phase 2
{
 const s=slide('Phase 2: Centralized business management');
 text(s,'Give the team a shared view of products, sales and customers across the website and store.',76,205,1100,90,34,C.ink,true);
 block(s,'Inventory, stock and billing','Manage product records, stock movements and sales billing together. Connect online orders and store availability where supported.',76,355,510);
 block(s,'Staff and customers','Manage staff access and responsibilities alongside customer records, purchase history and follow-up.',685,355,510);
 text(s,'The aim is to reduce duplicate entry and give staff clearer information for daily decisions.',76,585,1100,65,25,C.gray);
 note(s,'Phase 2 requested by the user as a future proposal: a centralized interconnected system covering inventory, stock, billing, staff and customer management. These are target requirements. Current software, data migration, supported integrations and the exact workflow require assessment. No existing Tradeflow feature or integration is asserted by this slide.');
}
// Connected operations
{
 const s=slide('How the proposed system connects');
 const vals=[['Business activity','Connected workflow','Value for Nettur'],['Product or stock update','Share approved product and availability data with the website','Keep customer-facing information consistent'],['Online or store sale','Record the sale and update stock through the agreed workflow','Reduce separate entries and stock mismatches'],['Customer purchase or booking','Link relevant history to a customer record','Help staff provide informed follow-up'],['Staff activity','Apply role-based access and record key actions','Make responsibilities and updates easier to track']];
 const t=s.tables.add({rows:vals.length,columns:3,left:76,top:215,width:1128,height:370,columnWidths:[250,475,403],values:vals});
 t.borders.assign({style:'solid',fill:'#D3DCD5',width:1});
 for(let r=0;r<vals.length;r++)for(let c=0;c<3;c++){const cell=t.getCell(r,c);cell.fill=r===0?C.ink:C.white;cell.text.style={typeface:'Arial',fontSize:23,color:r===0?C.white:C.ink,bold:r===0||c===0};}
 text(s,'Exact data flows depend on the selected system and confirmed integration scope.',76,615,1100,40,23,C.gray);
 note(s,'Illustrative target workflows for the proposed connected system. Confirm data ownership, synchronization rules, prescription handling, existing billing tools and migration requirements during discovery. These workflows are not verified current Tradeflow capabilities. Benefits are intended outcomes, not quantified guarantees.');
}
// Phase 2 options
{
 const s=slide('Phase 2: Tradeflow or a custom system');
 const vals=[['','Tradeflow SaaS','Custom system'],['Approach','Use N3 Global Tech’s existing SaaS platform','Build around Nettur’s specific requirements'],['Business fit','Review the available modules against Nettur’s workflow','Define the modules and workflows Nettur needs'],['Website connection','Confirm supported integrations and any additional work','Include agreed website integrations in the design'],['Commercials','Subscription and setup costs to confirm','Development and ongoing support costs to confirm']];
 const t=s.tables.add({rows:vals.length,columns:3,left:76,top:215,width:1128,height:345,columnWidths:[230,420,478],values:vals});
 t.borders.assign({style:'solid',fill:'#D3DCD5',width:1});
 for(let r=0;r<vals.length;r++)for(let c=0;c<3;c++){const cell=t.getCell(r,c);cell.fill=r===0?C.ink:C.white;cell.text.style={typeface:'Arial',fontSize:24,color:r===0?C.white:C.ink,bold:r===0||c===0};}
 text(s,'A Tradeflow demo and requirements review will help Nettur choose the right approach.',76,595,1100,60,27,C.green,true);
 note(s,'The user identifies Tradeflow as N3 Global Tech’s current SaaS offering and requests it as an alternative to a custom system. No product documentation, price or verified feature list was supplied. Confirm module coverage, integration availability, setup, subscriptions and support before quoting. Custom development scope follows requirements discovery.');
}
// Scope
{
 const s=slide('A phased investment, with a clear next step');
 block(s,'Phase 1: Website','Agree the website approach and initial customer features. Confirm the catalogue, brand content and domain before design begins.',76,225,510);
 block(s,'Phase 2: Business system','Review Nettur’s workflow and a Tradeflow demo. Choose SaaS or custom development, then confirm the integrations and rollout.',685,225,510);
 text(s,'Recommended next step: Confirm Phase 1 and schedule the Phase 2 requirements review. Each phase will have a separate scope and quotation.',76,535,1100,95,31,C.green,true);
 note(s,'Phase 1 can proceed independently based on Nettur’s chosen website approach. Phase 2 is a later proposal, subject to readiness and requirements. Confirm founding history before publishing a dated claim. No pricing or committed dates have been invented.');
}
await fs.mkdir(build+'/.codex-finalizer-transformation',{recursive:true});
const candidate=build+'/.codex-finalizer-transformation/candidate.pptx';
await (await PresentationFile.exportPptx(p)).save(candidate);
console.log('Exported '+p.slides.items.length+' slides');
