from pathlib import Path
root=Path('/home/nibras-s/Desktop/Projects/Nettur opticals')
src=(root/'tmp/nettur-presentation/build.mjs').read_text()
src=src.replace("const C={ink:'#103C3A',green:'#226B63',gold:'#AD8750',cream:'#F6F3EC',gray:'#526664',white:'#FFFFFF'};", "const C={ink:'#174B7D',green:'#215E99',gold:'#215E99',cream:'#FFFFFF',gray:'#5E6B7B',white:'#FFFFFF'};\nconst logoBytes=await fs.readFile('/home/nibras-s/Desktop/Projects/Client Proposal/assets/company/N3GLOBALTECH.png');\nfunction n3logo(s,x,y,w,h){s.images.add({blob:logoBytes.buffer.slice(logoBytes.byteOffset,logoBytes.byteOffset+logoBytes.byteLength),contentType:'image/png',alt:'N3 Global Tech',fit:'contain',position:{left:x,top:y,width:w,height:h}});}")
start=src.index('function slide(')
end=src.index('function note(',start)
src=src[:start]+'''function slide(title,dark=false){const s=p.slides.add();s.background.fill=C.white;if(title){n3logo(s,1002,21,202,45);text(s,title,76,93,1120,89,42,C.ink,true);text(s,'Prepared by N3 Global Tech  /  Confidential',76,671,940,24,15,C.gray);text(s,String(p.slides.items.length).padStart(2,'0'),1155,671,48,22,15,C.gray);}return s;}
'''+src[end:]
src=src.replace("dark?'#D6B77F':C.green", "C.green").replace('dark?C.white:C.ink','C.ink')
start=src.index('// 1\n')
end=src.index('// 2\n',start)
src=src[:start]+'''// Cover
{
 const s=slide('');n3logo(s,76,72,345,77);
 text(s,'DIGITAL PRESENCE TRANSFORMATION',76,214,1100,32,22,C.green,true);
 text(s,'Nettur Opticals\\nWebsite Relaunch Proposal',76,276,1110,145,58,C.ink,true);
 text(s,'A premium digital presence that reflects Nettur’s optical expertise\\nand creates clear paths to store visits, online purchases and appointments.',76,451,1100,95,28,C.gray);
 text(s,'Prepared by N3 Global Tech\\nPrepared for Nettur Opticals, Thalassery\\n10 December 2026',76,599,1000,78,20,C.gray);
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
'''+src[end:]
src=src.replace("C.white);", "C.ink);").replace("C.white,true);", "C.ink,true);")
src=src.replace("'#D6B77F'",'C.green').replace("'#B9CFCA'",'C.gray')
src=src.replace('The previous website is offline following a missed domain renewal, as reported in the project brief.', 'The previous website is offline following a missed domain renewal. The relaunch needs a confirmed domain and clear ownership of future renewals.')
src=src.replace("'The website relaunch begins with the domain'", "'Current state and domain recovery'")
src=src.replace("'Optical expertise should lead the brand story'", "'Brand positioning and credibility'")
src=src.replace("'A premium direction for the new website'", "'Proposed website design direction'")
src=src.replace("'A phased route to launch'", "'Phased delivery roadmap'")
start=src.index('// 12\n')
src=src[:start]+'''// Delivery and investment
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
 block(s,'Nibras S','Founder & Chief Executive Officer\\n\\nBusiness strategy, client relationships and project direction.',76,222,340);
 block(s,'Nabeel P P','Co-Founder & Chief Technology Officer\\n\\nTechnology strategy, system architecture and technical planning.',474,222,340);
 block(s,'Nafih','Co-Founder & Chief Operating Officer\\n\\nProject delivery, operational planning and stakeholder coordination.',872,222,332);
 text(s,'Design, development and quality team',76,535,1100,38,28,C.green,true);
 text(s,'Supports the website experience, development, content integration, testing and deployment.',76,586,1100,70,26);
 note(s,'Leadership names, titles and roles sourced from the existing N3 Global Tech master proposal identity and Section 10 of clients/abdul_sathar/FINAL_N3GLOBALTECH_Proposal.pdf. No team profiles from KLAY or Flyger references have been reused.');
}
// Closing
{
 const s=slide('Next steps with N3 Global Tech');
 text(s,'Confirm the website approach and initial scope',76,205,1100,65,38,C.ink,true);
 text(s,'Approve the showcase or ecommerce direction.\\nConfirm the founding year, catalogue and available services.\\nAssign a client contact for content and operational decisions.\\nReview the detailed quotation and delivery milestones.',76,316,1100,185,29);
 text(s,'Contact N3 Global Tech',76,548,1100,38,28,C.green,true);
 text(s,'nibras@n3global.tech     info@n3global.tech\\nwww.n3global.tech',76,596,1100,62,24);
 note(s,'Contact details sourced from Section 10 of the existing N3 Global Tech proposal. Initial scope and commercial terms need client agreement. Approach 1 remains available and optional virtual try-on can follow a later release.');
}
await fs.mkdir(build+'/.codex-finalizer-n3',{recursive:true});
const candidate=build+'/.codex-finalizer-n3/candidate.pptx';
await (await PresentationFile.exportPptx(p)).save(candidate);
console.log('Exported '+p.slides.items.length+' slides to '+candidate);
'''
(root/'tmp/nettur-presentation/build-n3.mjs').write_text(src)
