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
 const s=slide('Website relaunch');
 block(s,'Domain','The previous website is offline after a missed renewal. Check whether the domain can be recovered or registered again.',76,220,510);
 block(s,'Brand presentation','Create a professional website that reflects Nettur’s optical expertise, with strong imagery and clear product information.',685,220,510);
 text(s,'The new website will let customers explore the collection and choose how to purchase or visit the store.',76,495,1100,100,31,C.ink,true);
 note(s,'Domain issue reported by the user. Registration status, availability and recovery fees remain unverified. Founding year is unconfirmed in data/site.ts and must be confirmed before using a dated heritage claim.');
}
// 3
{
 const s=slide('Two website approaches');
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
// 6
{
 const s=slide('Scope to confirm');
 text(s,'Website approach: Showcase or ecommerce\n\nInitial product catalogue and confirmed brand history\n\nBooking services and order fulfilment process\n\nVirtual try-on: Include now or consider later',76,215,1100,310,29);
 text(s,'N3 Global Tech will prepare the quotation and delivery schedule once the scope is agreed.',76,570,1100,80,29,C.green,true);
 note(s,'No invented founding year, pricing or committed delivery dates. Founding year 1975 remains unverified. Scope confirmation precedes the detailed quotation.');
}
await fs.mkdir(build+'/.codex-finalizer-short',{recursive:true});
const candidate=build+'/.codex-finalizer-short/candidate.pptx';
await (await PresentationFile.exportPptx(p)).save(candidate);
console.log('Exported '+p.slides.items.length+' slides');
