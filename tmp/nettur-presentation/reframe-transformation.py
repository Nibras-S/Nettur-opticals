from pathlib import Path
p=Path('tmp/nettur-presentation/build-phases.mjs')
s=p.read_text()
s=s.replace("'Website Relaunch Proposal'","'Digital Transformation Proposal'")
s=s.replace("text(s,'Prepared by N3 Global Tech',76,565,1050,40,26,C.gray);", "text(s,'A connected customer and store experience',76,457,1100,50,30,C.green);\n text(s,'Prepared by N3 Global Tech',76,585,1050,40,26,C.gray);")
a=s.index('// 2\n');b=s.index('// 3\n',a)
s=s[:a]+'''// Business direction
{
 const s=slide('A connected digital future for Nettur');
 text(s,'Present Nettur’s optical expertise online and connect the customer journey with daily store operations.',76,205,1100,100,35,C.ink,true);
 block(s,'Phase 1: Customer experience','Relaunch the website with a professional brand presence. Help customers explore products, visit the store, book appointments or purchase online.',76,355,510);
 block(s,'Phase 2: Store operations','Bring inventory, billing, staff and customer records into a centralized system, with agreed connections to the website.',685,355,510);
 text(s,'Nettur can begin with its preferred website approach and add the business system when ready.',76,590,1100,65,26,C.gray);
 note(s,'Proposed direction based on the user brief. These are target capabilities, not claims that the current website or Tradeflow already supports every function. No founding year or business performance figures are asserted.');
}
'''+s[b:]
s=s.replace("note(s,'Both approaches are proposed scope.", "text(s,'Phase 1 starts with domain recovery or registration and the approved website design.',76,600,1100,50,25,C.gray);\n note(s,'The user reports a missed domain renewal. Domain availability and recovery remain unverified. Both approaches are proposed scope.")
s=s.replace("'Recommended: Ecommerce with bookings'","'Phase 1: Ecommerce and customer convenience'")
s=s.replace("'Prescription orders include staff verification before fulfilment.'","'Customers can shop or book a visit through the same website.'")
s=s.replace("'Launch when the team is ready to maintain stock, process orders and manage bookings.'","'The store verifies prescription orders before fulfilment. Delivery and booking services follow the agreed scope.'")
s=s.replace("'Optional: Camera virtual try-on'","'Optional customer feature: Virtual try-on'")
s=s.replace("'Customers use their camera to preview how selected frames look on their face.'","'Help customers shortlist frames with a camera preview before buying or visiting the store.'")
s=s.replace("'After the website, connect daily store operations through one shared system.'","'Give the team a shared view of products, sales and customers across the website and store.'")
s=s.replace("'Phase 2 can follow when Nettur is ready. Website integration will form part of the agreed scope.'","'The aim is to reduce duplicate entry and give staff clearer information for daily decisions.'")
pos=s.index('// Phase 2 options')
s=s[:pos]+'''// Connected operations
{
 const s=slide('How the proposed system connects');
 const vals=[['Business activity','Connected workflow','Value for Nettur'],['Product or stock update','Share approved product and availability data with the website','Keep customer-facing information consistent'],['Online or store sale','Record the sale and update stock through the agreed workflow','Reduce separate entries and stock mismatches'],['Customer purchase or booking','Link relevant history to a customer record','Help staff provide informed follow-up'],['Staff activity','Apply role-based access and record key actions','Make responsibilities and updates easier to track']];
 const t=s.tables.add({rows:vals.length,columns:3,left:76,top:215,width:1128,height:370,columnWidths:[250,475,403],values:vals});
 t.borders.assign({style:'solid',fill:'#D3DCD5',width:1});
 for(let r=0;r<vals.length;r++)for(let c=0;c<3;c++){const cell=t.getCell(r,c);cell.fill=r===0?C.ink:C.white;cell.text.style={typeface:'Arial',fontSize:23,color:r===0?C.white:C.ink,bold:r===0||c===0};}
 text(s,'Exact data flows depend on the selected system and confirmed integration scope.',76,615,1100,40,23,C.gray);
 note(s,'Illustrative target workflows for the proposed connected system. Confirm data ownership, synchronization rules, prescription handling, existing billing tools and migration requirements during discovery. These workflows are not verified current Tradeflow capabilities. Benefits are intended outcomes, not quantified guarantees.');
}
'''+s[pos:]
s=s.replace("'Phase 2: Two system options'","'Phase 2: Tradeflow or a custom system'")
s=s.replace("'Scope to confirm'","'A phased investment, with a clear next step'")
s=s.replace("'Choose showcase or ecommerce. Confirm the catalogue, booking services and whether to include virtual try-on.'","'Agree the website approach and initial customer features. Confirm the catalogue, brand content and domain before design begins.'")
s=s.replace("'Review the store’s requirements and a Tradeflow demo. Choose SaaS or a custom system, including the required website connections.'","'Review Nettur’s workflow and a Tradeflow demo. Choose SaaS or custom development, then confirm the integrations and rollout.'")
s=s.replace("'N3 Global Tech will quote each phase separately after confirming the scope and delivery sequence.'","'Recommended next step: Confirm Phase 1 and schedule the Phase 2 requirements review. Each phase will have a separate scope and quotation.'")
s=s.replace('.codex-finalizer-phases','.codex-finalizer-transformation')
p.with_name('build-transformation.mjs').write_text(s)
f=p.with_name('finalize-phases.mjs').read_text().replace('.codex-finalizer-phases','.codex-finalizer-transformation').replace('Proposal_Phases.pptx','Digital_Transformation_Proposal.pptx').replace("'--require-native-table-slide','7'","'--require-native-table-slide','7','--require-native-table-slide','8'").replace('requiredNativeTableOwnerSlides:[3,7]','requiredNativeTableOwnerSlides:[3,7,8]')
p.with_name('finalize-transformation.mjs').write_text(f)
