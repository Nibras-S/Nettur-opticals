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
 text(s,'Website Relaunch Proposal',76,355,1100,70,44,C.ink,true);
 text(s,'Prepared by N3 Global Tech',76,565,1050,40,26,C.gray);
 note(s,'Proposal based on the client brief and existing Nettur website project.');
}
// 2
{
 const s=slide('Phase 1: Website relaunch');
 block(s,'Domain','The previous website is offline after a missed renewal. Check whether the domain can be recovered or registered again.',76,220,510);
 block(s,'Brand presentation','Create a professional website that reflects Nettur’s optical expertise, with strong imagery and clear product information.',685,220,510);
 text(s,'Phase 1 follows Nettur’s preference: a product showcase or an ecommerce website.',76,495,1100,100,31,C.ink,true);
 note(s,'Domain issue reported by the user. Registration status, availability and recovery fees remain unverified. Founding year is unconfirmed in data/site.ts and must be confirmed before using a dated heritage claim.');
}
// 3
{
 const s=slide('Phase 1: Two website approaches');
 const vals=[['','1. Product showcase','2. Ecommerce (recommended)'],['Browse products','Product catalogue and details','Product catalogue and details'],['Purchase','Visit the store to buy','Buy online or in store'],['Contact and booking','WhatsApp enquiries and visit requests','Appointment booking and consultation requests'],['Store management','Update products and respond to enquiries','Also manage payments, stock and orders']];
 const t=s.tables.add({rows:vals.length,columns:3,left:76,top:215,width:1128,height:345,columnWidths:[230,420,478],values:vals});
 t.borders.assign({style:'solid',fill:'#D3DCD5',width:1});
 for(let r=0;r<vals.length;r++)for(let c=0;c<3;c++){const cell=t.getCell(r,c);cell.fill=r===0?C.ink:C.white;cell.text.style={typeface:'Arial',fontSize:24,color:r===0?C.white:C.ink,bold:r===0||c===0};}
 note(s,'Both approaches are proposed scope. The current repository demonstrates a catalogue and enquiry experience, not a confirmed production ecommerce system.');
}
// 4
{
 const s=slide('Recommended: Ecommerce with bookings');
 block(s,'Online purchases','Customers select products, add them to a cart and pay online. Offer delivery or store collection within the agreed scope.',76,215,510);
 block(s,'Pre-booking and consultation','Customers request an appointment or choose an available slot. The store manages confirmations and customer follow-up.',685,215,510);
 text(s,'Prescription orders include staff verification before fulfilment.',76,495,1100,50,28,C.green,true);
 text(s,'Launch when the team is ready to maintain stock, process orders and manage bookings.',76,567,1100,64,27,C.gray);
 note(s,'Proposed ecommerce and appointment scope. Confirm which consultation services the store offers. Prescription submission, payment provider, fulfilment area and booking workflow require agreement.');
}
// 5
{
 const s=slide('Optional: Camera virtual try-on');
 text(s,'Customers use their camera to preview how selected frames look on their face.',76,215,1090,100,36,C.ink,true);
 text(s,'Available for supported frames and devices.\n\nRequires a try-on provider and suitable frame assets.\n\nSeparate implementation and licensing cost.',76,365,1100,210,29);
 text(s,'A visual preview. Final fit and prescription suitability still need checking.',76,607,1100,40,23,C.gray);
 note(s,'Optional future feature, subject to provider feasibility, camera consent, supported assets and device testing. No try-on vendor or pricing has been selected.');
}
// Phase 2
{
 const s=slide('Phase 2: Centralized business management');
 text(s,'After the website, connect daily store operations through one shared system.',76,205,1100,90,34,C.ink,true);
 block(s,'Inventory, stock and billing','Manage product records, stock movements and sales billing together. Connect online orders and store availability where supported.',76,355,510);
 block(s,'Staff and customers','Manage staff access and responsibilities alongside customer records, purchase history and follow-up.',685,355,510);
 text(s,'Phase 2 can follow when Nettur is ready. Website integration will form part of the agreed scope.',76,585,1100,65,25,C.gray);
 note(s,'Phase 2 requested by the user as a future proposal: a centralized interconnected system covering inventory, stock, billing, staff and customer management. These are target requirements. Current software, data migration, supported integrations and the exact workflow require assessment. No existing Tradeflow feature or integration is asserted by this slide.');
}
// Phase 2 options
{
 const s=slide('Phase 2: Two system options');
 const vals=[['','Tradeflow SaaS','Custom system'],['Approach','Use N3 Global Tech’s existing SaaS platform','Build around Nettur’s specific requirements'],['Business fit','Review the available modules against Nettur’s workflow','Define the modules and workflows Nettur needs'],['Website connection','Confirm supported integrations and any additional work','Include agreed website integrations in the design'],['Commercials','Subscription and setup costs to confirm','Development and ongoing support costs to confirm']];
 const t=s.tables.add({rows:vals.length,columns:3,left:76,top:215,width:1128,height:345,columnWidths:[230,420,478],values:vals});
 t.borders.assign({style:'solid',fill:'#D3DCD5',width:1});
 for(let r=0;r<vals.length;r++)for(let c=0;c<3;c++){const cell=t.getCell(r,c);cell.fill=r===0?C.ink:C.white;cell.text.style={typeface:'Arial',fontSize:24,color:r===0?C.white:C.ink,bold:r===0||c===0};}
 text(s,'A Tradeflow demo and requirements review will help Nettur choose the right approach.',76,595,1100,60,27,C.green,true);
 note(s,'The user identifies Tradeflow as N3 Global Tech’s current SaaS offering and requests it as an alternative to a custom system. No product documentation, price or verified feature list was supplied. Confirm module coverage, integration availability, setup, subscriptions and support before quoting. Custom development scope follows requirements discovery.');
}
// Scope
{
 const s=slide('Scope to confirm');
 block(s,'Phase 1: Website','Choose showcase or ecommerce. Confirm the catalogue, booking services and whether to include virtual try-on.',76,225,510);
 block(s,'Phase 2: Business system','Review the store’s requirements and a Tradeflow demo. Choose SaaS or a custom system, including the required website connections.',685,225,510);
 text(s,'N3 Global Tech will quote each phase separately after confirming the scope and delivery sequence.',76,535,1100,95,31,C.green,true);
 note(s,'Phase 1 can proceed independently based on Nettur’s chosen website approach. Phase 2 is a later proposal, subject to readiness and requirements. Confirm founding history before publishing a dated claim. No pricing or committed dates have been invented.');
}
await fs.mkdir(build+'/.codex-finalizer-phases',{recursive:true});
const candidate=build+'/.codex-finalizer-phases/candidate.pptx';
await (await PresentationFile.exportPptx(p)).save(candidate);
console.log('Exported '+p.slides.items.length+' slides');
