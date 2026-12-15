from pathlib import Path
p=Path('tmp/nettur-presentation/build-short.mjs')
s=p.read_text().replace("slide('Website relaunch')","slide('Phase 1: Website relaunch')").replace("slide('Two website approaches')","slide('Phase 1: Two website approaches')")
s=s.replace("'The new website will let customers explore the collection and choose how to purchase or visit the store.'","'Phase 1 follows Nettur’s preference: a product showcase or an ecommerce website.'")
pos=s.index('// 6\n')
s=s[:pos]+'''// Phase 2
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
'''
p.with_name('build-phases.mjs').write_text(s)
f=p.with_name('finalize-short.mjs').read_text().replace('.codex-finalizer-short','.codex-finalizer-phases').replace('Proposal_Concise.pptx','Proposal_Phases.pptx').replace("'--require-native-table-slide','3'","'--require-native-table-slide','3','--require-native-table-slide','7'").replace('requiredNativeTableOwnerSlides:[3]','requiredNativeTableOwnerSlides:[3,7]')
p.with_name('finalize-phases.mjs').write_text(f)
