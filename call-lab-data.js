'use strict';
// Fictional, authored training paths. No live calls, customer records, or AI scoring.
const CALL_LAB_DATA=(()=>{
 const c=(label,say,next,grade,coach)=>({label,say,next,grade,coach});
 const n=(stage,line,skill,options)=>({stage,line,skill,options});
 const end=(line,outcome,title,note)=>({end:true,line,outcome,title,note});
 const calls=[{
  id:'expansion',number:'01',title:'Growing pains. Shared decisions.',tag:'Discovery & ownership',duration:'2–7 decisions',company:'Northline Studio',person:'Jordan · Operations lead',initials:'JS',color:'olive',
  summary:'An internal IT team. Two new offices. A decision that sits with corporate.',
  brief:'Fictional 75-person design business opening two offices. You reach the operations lead. Local needs and buying authority have not been established.',
  approved:'The training MSP offers IT support, cloud projects, and additional project capacity. Service scope and commercial terms need specialist review. No instant-resolution or savings guarantees are approved.',
  opening:'Hi Jordan, this is Alex with an IT services provider. We help businesses with support and cloud projects. How are you handling IT today?',
  start:'internal',nodes:{
   internal:n('Connect','We have our own IT person. We’re opening two offices, so it’s a busy time.','Discovery',[
    c('Explore the change','How will the two openings affect what your IT person needs to cover?','capacity','supported','Uses the expansion signal to explore impact before positioning a service.'),
    c('Lead with a meeting','Would you take fifteen minutes to hear about our services?','skeptical','partial','Asks for time before learning whether the openings create a useful reason to meet.'),
    c('Make an assumption','One IT person definitely won’t be enough. You need an MSP.','defensive','gap','Treats headcount as proof of inadequate support and challenges a setup you have not explored.')]),
   skeptical:n('Discover','Possibly, but why would we need that? We already have support.','Discovery',[
    c('Connect to their plans','You mentioned two openings. Is the existing team fully covered for those, or is there an extra workload?','capacity','supported','Returns to a prospect-supplied signal and tests relevance without assuming a problem.'),
    c('Push the calendar','It’s only fifteen minutes. Are you free tomorrow?','stop','gap','Repeats the ask without supplying a reason the prospect considers useful.')]),
   defensive:n('Recover','Our IT person is excellent. I’m not interested in replacing them.','Listening & boundaries',[
    c('Repair the assumption','You’re right; I assumed too much. Are the openings already covered, or is there a project workload worth understanding?','capacity','supported','Acknowledges the unsupported assumption and offers a focused clarification. Repair does not erase the earlier gap.'),
    c('Challenge their setup','That’s what everyone says until their IT person can’t keep up.','stop','gap','Dismisses the contact’s answer and increases pressure instead of gathering evidence.')]),
   capacity:n('Discover','The day-to-day is fine. The office setups and moving files into the cloud will take time we don’t really have.','Discovery',[
    c('Understand the impact','What could slip if the office setups and file move land on top of day-to-day support?','impact','supported','Explores the business effect of a specific workload the prospect has identified.'),
    c('Skip to a product','We have cybersecurity services. Can we discuss those?','offtrack','gap','Misses an explicit support-and-cloud need and substitutes an unrelated pitch.')]),
   offtrack:n('Recover','Security isn’t the issue I’m describing. It’s having enough time to get the offices ready.','Positioning',[
    c('Return to the actual need','Understood. Which part of getting the offices ready is hardest to resource?','impact','supported','Corrects the mismatch and explores capacity. The original missed signal remains available for coaching.'),
    c('Continue the security pitch','Security has to come first, regardless.','stop','gap','Ignores the clarified business need and insists on your preferred agenda.')]),
   impact:n('Relate','We could miss the opening date or leave our current staff waiting for help. Corporate selects vendors, though.','Positioning',[
    c('Relate capacity to ownership','Extra project capacity may be relevant here. How do local teams bring that kind of need to corporate?','corporate','supported','Connects verified services to the stated impact, then explores the decision route.'),
    c('Promise a result','We guarantee both openings will be on time and every ticket will be fixed immediately.','promise','gap','Commits to project and resolution outcomes that the approved brief does not support.'),
    c('Treat corporate as a dead end','Then there’s nothing we can discuss. Goodbye.','premature','gap','Closes before checking whether a legitimate route to corporate exists.')]),
   promise:n('Recover','How can you guarantee that before seeing the work?','Positioning',[
    c('Correct the commitment','I can’t guarantee it. I overstated that. A specialist would first need to understand the scope. How would corporate review that?','corporate','supported','Corrects the false commitment and returns to scope and ownership. The earlier promise still needs coaching.'),
    c('Double down','It’s just what an MSP does.','unreliable','gap','Repeats an unverified promise rather than clarifying its limits.')]),
   corporate:n('Advance','I can introduce you to our corporate IT lead by email. They’re reviewing project help next month.','Agreement & handoff',[
    c('Define a useful introduction','Would a short note on office setup and cloud project capacity be useful for that introduction? I’ll let corporate decide whether a discovery call makes sense.','introduced','supported','Agrees a relevant route without treating the local contact as the buyer or the introduction as a booked meeting.'),
    c('Claim a meeting','Great, I’ll mark a discovery appointment with corporate for next month.','notbooked','gap','An offered introduction and review window do not constitute an accepted appointment.')]),
   introduced:end('Yes. Send it to me, and I’ll make the introduction. Wait for us to reply; don’t call corporate directly.','route','A useful route is an outcome.','Signal: office setup and cloud migration capacity may affect opening dates. Jordan offered an email introduction to corporate IT during next month’s review. Send the agreed short note to Jordan. Await the introduction or reply; no direct corporate call is authorized. No discovery appointment is booked.'),
   notbooked:end('I haven’t agreed to a meeting. I only offered to forward an introduction. Please send the note and wait for our reply.','route','Correct the record before advancing.','Jordan offered an email introduction, not a meeting. Send only the relevant office-and-cloud capacity note and await a reply. Corporate owns vendor selection. Do not record a booked appointment or invent a callback.'),
   premature:end('Okay, goodbye.','close','A potential route went unexplored.','Current conversation ended after the SDR declined to explore corporate routing. Expansion workload was mentioned; corporate selection authority was known. No future contact, introduction, or appointment was agreed. Do not record the account as categorically unqualified.'),
   stop:end('We’re not interested. Please leave it there.','recycle','The next good move is to stop.','The contact gave a firm refusal after the SDR’s approach. End the pitch respectfully. No future contact was agreed. Recycle is an internal reassessment state, not permission to call again.'),
   unreliable:end('We won’t proceed on that basis. Please end the call.','close','Trust is part of the opportunity.','The contact declined the current approach after unsupported commitments. End the call. No appointment or future contact is agreed. The overpromise requires coaching and correction; do not claim verified service guarantees.')
  },
 },{
  id:'covered',number:'02',title:'“We’re already covered.”',tag:'Positioning & boundaries',duration:'1–6 decisions',company:'Harbor Accounting',person:'Taylor · Office manager',initials:'TM',color:'coral',
  summary:'Microsoft 365 and Multi-Factor Authentication (MFA) are in place. The next question has to earn its place.',
  brief:'Fictional 30-person accounting business. The office manager answers. Support ownership, unmet needs, and interest in a second opinion are not yet known.',
  approved:'The training MSP offers support, cloud services, and security services. Per this campaign brief, third-party assessments are paid engagements. State whether the assessment is paid or free upfront, then sell why taking the discovery appointment is worth their time.',
  opening:'Hi Taylor, Alex here with an IT services provider. We help with day-to-day support, cloud services, and security. How is IT supported at your office?',start:'m365',nodes:{
   m365:n('Connect','We use Microsoft 365 and two-step verification. We’re already covered.','Positioning',[
    c('Acknowledge and clarify scope','That’s helpful context. Who handles day-to-day support and cloud changes when your team needs help?','support','supported','Acknowledges the existing controls and explores broader IT ownership without making a security diagnosis.'),
    c('Use a fear-based rebuttal','Those won’t stop hackers. You could be attacked any day.','defensive','gap','Uses an unverified threat claim about this account instead of establishing a business need.'),
    c('Assume no fit','Then you don’t need any IT services. Goodbye.','assumed','gap','Treats two named controls as proof that all support, cloud, and service needs are covered.')]),
   defensive:n('Recover','We’re comfortable with our setup. I don’t want a scare pitch.','Listening & boundaries',[
    c('Repair and ask permission','Fair point. I shouldn’t make assumptions about your setup. Is there a support or cloud project worth discussing, or should I leave it here?','covered','supported','Repairs the unsupported premise and gives the contact an easy way to close the conversation.'),
    c('Escalate the fear','People only think that until they get blackmailed.','firm','gap','Ignores the objection to the approach and adds pressure without evidence.')]),
   support:n('Discover','Our internal person does support. We sometimes have a backlog during busy season.','Discovery',[
    c('Explore the backlog','What tends to wait during busy season, and how does that affect the team?','impact','supported','Explores the type and effect of a stated service issue without proposing replacement.'),
    c('Assume a security need','That proves you need a security assessment.','misread','gap','A support backlog does not establish a security weakness or interest in an assessment.'),
    c('Push co-management immediately','Then let’s book a co-managed IT presentation.','comanage','partial','Introduces a service model before understanding the effect of the backlog or whether support help is welcome.')]),
   misread:n('Recover','I said tickets wait. I didn’t say we have a security problem.','Discovery',[
    c('Use the correction','You’re right. What kinds of tickets wait, and is that something you’d actually want help with?','impact','supported','Corrects the inference and checks the prospect’s actual support need.'),
    c('Continue the assessment pitch','The assessment will find something. They always do.','firm','gap','Invents a guaranteed finding and disregards the clarified concern.')]),
   comanage:n('Discover','We’re not looking for co-management.','Listening & boundaries',[
    c('Clarify once, without arguing','Understood. Is the backlog something you want to address another way, or is it acceptable for now?','covered','supported','Uses one proportionate clarification to understand whether any relevant need remains.'),
    c('Repackage the same offer','It’s not really co-management if we call it support coverage.','firm','gap','Renames a rejected offer instead of respecting the stated preference.')]),
   impact:n('Relate','New employee access waits a few days. It holds up client work. We’d be open to a second opinion, but are you going to charge us for an assessment?','Positioning',[
    c('Be precise about what is unknown','Our assessments are paid engagements, not free scans. That is exactly why a 15-minute discovery call is worthwhile—you can review your onboarding delays with a specialist and see whether the scope and value justify an assessment before committing.','willing','supported','States clearly that the assessment is paid per the campaign brief and sells why the discovery appointment is valuable.'),
    c('Call the assessment free','It’s free and there’s no obligation. Let’s book it.','fees','gap','Promises assessment terms that the approved brief does not verify.')]),
   fees:n('Recover','Where does it say it’s free? I don’t want a surprise bill.','Agreement & handoff',[
    c('Correct the claim','I shouldn’t have said it was free. Those terms aren’t confirmed. We can first discuss scope and fees in discovery without authorizing an assessment. Would that be useful?','willing','supported','Retracts the invented fee promise and separates a discovery appointment from assessment authorization.'),
    c('Brush off the concern','We can sort that out after the assessment.','firm','gap','Avoids the fee question and implies a review can proceed without clarified agreement.')]),
   willing:n('Advance','Yes. A fifteen-minute discovery call on Thursday at ten would work. I’ll bring our IT lead.','Agreement & handoff',[
    c('Confirm the purpose and attendees','Thursday at ten for fifteen minutes, with you and the IT lead, to discuss access delays and clarify review scope and any fees. Which time zone and email should I use for the invitation?','booked','supported','Confirms purpose and attendees and resolves logistics. It does not represent discovery as an authorized assessment.'),
    c('Record assessment approval','Great. I’ll mark the assessment approved and tell the team to start testing.','unauthorized','gap','Confuses an accepted discovery conversation with permission to perform an assessment.')]),
   covered:n('Reassess','It’s covered now. We’ve cleared the backlog, no changes are planned, and we don’t want another provider conversation.','Listening & boundaries',[
    c('Accept the clarified situation','Understood. Thanks for clarifying. I’ll leave it there.','resolved','supported','Recognizes that the original possible need has been resolved and the contact has declined further discussion.'),
    c('Try another offer','What about a security assessment anyway?','firm','gap','Switches the pitch after the contact clarified the issue is resolved and declined another provider conversation.')]),
   firm:end('We are not interested. Please stop the pitch.','recycle','A firm refusal changes the next move.','Stop the pitch. The contact firmly declined further discussion. No follow-up or appointment was agreed. Internal recycle does not authorize another contact. The call does not establish a technical weakness.'),
   resolved:end('Thanks. Goodbye.','recycle','Resolved need. Respectful exit.','The possible backlog is now resolved. No changes or provider discussions are wanted. End respectfully; no future contact was agreed. Reassess internally only if a legitimate new basis emerges and contact rules allow it.'),
   assumed:end('Okay, goodbye.','close','The scope was never explored.','The SDR ended the current conversation after hearing M365 and MFA were in place. Broader support needs and interest remain unknown. Do not label the account technically covered in every area or unqualified on that basis.'),
   booked:end('Eastern time. Send it to my work email on file and I’ll include the IT lead. We’ll review scope and costs before approving any assessment.','book','Discovery is agreed. Scope stays open.','Discovery accepted: Thursday 10 a.m. Eastern, fifteen minutes, with office manager and IT lead, using the work email on file in this simulation. Purpose: employee access delays, review eligibility, scope, and any fees. No assessment, testing, free service, or commercial terms are authorized. Record this as an agreed appointment; invitation delivery is not verified.'),
   unauthorized:end('No. We only agreed to a discovery call, not testing. Keep it to Thursday’s discussion and clarify the terms first.','book','An appointment is not testing permission.','The contact retains the Thursday discovery discussion only. Clarify time zone and invitation details before recording complete logistics. Assessment and testing are explicitly not authorized. Coach the unauthorized commitment; no free-assessment terms are verified.')
  },
 },{
  id:'contract',number:'03',title:'The email is the agreement.',tag:'Next steps & restraint',duration:'3–7 decisions',company:'Cedar Logistics',person:'Morgan · Executive assistant',initials:'MA',color:'purple',
  summary:'An active contract. A director on vacation. Permission with a specific limit.',
  brief:'Fictional 50-person logistics business. The assistant answers the main business line. The director is away. You do not yet know vendor review timing or callback permission.',
  approved:'The training MSP offers general IT support and cloud services. No vendor replacement, cost saving, assessment price, or contract termination claim is verified. An assistant may coordinate a route without accepting a meeting for the director.',
  opening:'Hello, Alex calling about IT support and cloud services. Is the person who oversees your IT provider available?',start:'vacation',nodes:{
   vacation:n('Connect','My boss is on vacation, and we already have a contract.','Discovery',[
    c('Ask about a useful route','Understood. Do you coordinate IT provider inquiries, or is there a preferred way to pass along a brief introduction?','route','supported','Respects the absence and active contract while asking for an appropriate route.'),
    c('Assume callback permission','I’ll call your boss Monday morning then.','correction','gap','Invents a return date and permission to call based only on an absence.'),
    c('Attack the contract','You can probably cancel it. We’re likely cheaper.','defensive','gap','Makes unsupported claims about contract rights and savings.')]),
   correction:n('Recover','I didn’t say they’re back Monday, and I haven’t agreed to a callback.','Listening & boundaries',[
    c('Correct the assumption','You’re right. I shouldn’t assume either. Is there a preferred way to share a short introduction?','route','supported','Acknowledges both unsupported assumptions and lets the assistant define the route.'),
    c('Keep the invented callback','I’ll try Monday anyway.','dnc','gap','Overrides an explicit correction and risks the relationship.')]),
   defensive:n('Recover','We’re happy with them. Please don’t tell me how our contract works.','Listening & boundaries',[
    c('Repair the claim','That was an assumption, and I shouldn’t have made it. Is a brief introduction welcome for future reference, or should I leave it here?','route','supported','Retracts unsupported claims and asks permission to continue.'),
    c('Insist on replacing the provider','Every contract has a way out. Let’s discuss switching.','dnc','gap','Continues an unsupported replacement pitch after the contact objects.')]),
   route:n('Discover','You can send me an email and I’ll pass it along. We aren’t looking to switch now.','Agreement & handoff',[
    c('Clarify what would be useful','Would a short overview of support and cloud services be useful for future reference?','useful','supported','Makes the accepted email relevant without treating forwarding as buying interest.'),
    c('Convert forwarding into a meeting','Perfect. I’ll schedule your boss for a discovery meeting.','notmeeting','gap','Treats an assistant’s forwarding offer as the director’s meeting acceptance.')]),
   notmeeting:n('Recover','I only agreed to forward an email. My boss hasn’t agreed to speak with you.','Agreement & handoff',[
    c('Honor the actual agreement','Understood. I’ll keep it to a short introduction for you to forward. What should it focus on?','useful','supported','Corrects the recorded meaning of the agreement and seeks relevant content.'),
    c('Keep pressing for access','Can you give me the boss’s personal mobile instead?','dnc','gap','Escalates access after the assistant has clarified the limited handoff.')]),
   useful:n('Advance','Yes, support and cloud services only. Send it to the general inbox, addressed to me. No follow-up calls; we’ll reply if there’s interest.','Listening & boundaries',[
    c('Confirm the limited permission','I’ll send that short overview to the general inbox, addressed to you, and leave the next response with your team. No follow-up calls.','email','supported','Confirms the content, route, and contact restriction without adding an unsolicited callback.'),
    c('Ask for the review window anyway','When does the contract expire so I can follow up?','firm','gap','Adds an unsolicited follow-up agenda after the contact has explicitly limited permission to the send.'),
    c('Invent a callback','Great. I’ll call when your boss returns.','dnc','gap','Contradicts the express no-follow-up-call restriction.')]),
   firm:n('Reassess','I already said no follow-up. Just the email, please.','Listening & boundaries',[
    c('Stop probing','Understood. Just the agreed email, and no follow-up calls.','email','supported','Accepts the repeated limit and ends further discovery. The unnecessary probe remains a coaching gap.'),
    c('Try another channel','Then I’ll follow up on the director’s personal email.','dnc','gap','Attempts to evade the restriction through a different channel.')]),
   dnc:n('Honor the boundary','Actually, don’t email either. Remove our company from your outreach list.','Listening & boundaries',[
    c('Acknowledge and end','Understood. I’ll record the no-contact request through our process. Thank you for letting me know.','excluded','supported','Stops the pitch and acknowledges the explicit exclusion request. Completion of the operational process still requires verification.'),
    c('Treat it as a timing issue','I’ll recycle you and try again next quarter.','breach','gap','Misclassifies an explicit no-contact request as a future prospecting opportunity.')]),
   email:end('Thank you. That’s all we need.','nurture','A limited handoff can be complete.','Assistant accepts one short email on support and cloud services to the general inbox, addressed to them, for forwarding. Existing provider is satisfactory; no switch is sought. No follow-up calls are permitted; the team will reply if interested. No appointment or callback is agreed. This is a limited email handoff, not an active chase sequence. Email delivery remains unverified.'),
   excluded:end('Thank you. Goodbye.','exclude','Exclusion is a distinct outcome.','Explicit request: remove the company from outreach and do not email. End the pitch and follow the organization’s exclusion process. No nurture, alternate-channel outreach, or recycle-based recontact. Record the request accurately; process completion is not verified by the call alone.'),
   breach:end('No. Do not contact us again.','exclude','The request must be honored.','The contact explicitly prohibits further outreach. Correct any proposed recycle or future-contact plan and follow the exclusion process. The SDR’s stated recontact intention is a critical boundary gap. Completion of suppression must be verified separately.')
  },
 }
 ,{
  id:'all-set',number:'04',title:'“We’re all set.”',tag:'Objection handling',duration:'1–5 decisions',
  company:'Crestline Logistics',person:'Jordan · Operations Director',initials:'JL',color:'teal',
  summary:'Handle the most common brush-off by checking vendor tenure, AI security audits, and contract renewal timing.',
  brief:'Fictional 45-person logistics company. The operations director gives the classic “We’re all set” brush-off. Use the approved tenure, 3rd-party AI security audit, and contract renewal handler.',
  approved:'Acknowledge the brush-off, ask how long they have been with their current vendor, pivot to a 3rd-party IT audit for new AI security issues if over 2–3 years, and capture their contract renewal window if they decline an immediate audit.',
  opening:'Hi Jordan, Alex calling with an IT Managed Service Provider (MSP). I wanted to briefly introduce our team—how are things going with your current IT setup?',
  start:'brushoff',
  nodes:{
   brushoff:n('Connect','Thanks, but we already have an IT provider. We’re all set.','Objection handling',[
    c('End the call immediately','Okay, sorry to bother you. Have a great day.','dropped','gap','Accepts the reflex brush-off without checking vendor tenure or future renewal timing.'),
    c('Ask about current vendor tenure','I understand—how long have you been with your current vendor?','tenure','supported','Acknowledges their response smoothly and opens a non-confrontational question to gauge tenure.'),
    c('Attack their current provider','Most companies say that until their provider misses a major outage.','defensive','gap','Creates immediate defensiveness by criticizing an incumbent without any evidence.')]),
   defensive:n('Recover','Our provider has been fine. Why are you assuming they are missing things?','Listening & boundaries',[
    c('Reset and ask tenure','Fair point—I didn’t mean to assume anything. Out of curiosity, how long have you been working with them?','tenure','supported','Repairs the tone and returns to the approved tenure question.'),
    c('Double down on criticism','Because every incumbent gets complacent after year one.','firm_exit','gap','Argues with the prospect instead of earning permission to continue.')]),
   tenure:n('Discover','We’ve been with them for about three and a half years now.','Objection handling',[
    c('Pivot to AI security and 3rd-party audit','With all the new AI security issues, when was the last time you had a 3rd-party audit of your IT?','audit_check','supported','Uses the 2–3+ year tenure trigger to introduce an objective 3rd-party IT audit around emerging AI security risks.'),
    c('Push for an immediate switch','Three years is too long. You should switch to us this quarter.','firm_exit','gap','Demands replacement without establishing a reason or timing.')]),
   audit_check:n('Qualify','Honestly, we haven’t had a 3rd-party audit since we signed with them.','Value & renewal timing',[
    c('Pitch speed of technology & ask renewal date','Technology seems to change at the speed of light. What was a great deal 2 years ago may not be the best value next year. What I’d like to do is find out when your contract is coming up for renewal and I’ll contact you around then. That way, I can show you the value we bring to the table when you’re reviewing your current contract. You may find that you’re still all set, but maybe there’s new value out there that could help your business. When does your contract come up for renewal?','renewal_window','supported','Delivers the exact value-focused renewal handler: respects their current relationship while positioning a future apples-to-apples comparison.'),
    c('Offer a 3rd-party audit path','If you are open to a fresh set of eyes sooner, we can discuss how our team conducts a 3rd-party IT audit.','audit_interest','partial','Good fallback if they express immediate audit interest, though capturing the contract renewal date is key when they are not ready yet.')]),
   audit_interest:n('Advance','Actually, an audit before our busy season might be smart. Could we see how that works?','Agreement & handoff',[
    c('Book a 15-minute discovery call to discuss audit scope','Absolutely. Let’s set a 15-minute discovery call so our specialist can walk through how our audit works, scope, and fees. Does Thursday at 10 a.m. work?','booked_audit','supported','Converts audit interest into a clear, scoped discovery appointment.'),
    c('Promise an immediate free scan','Great, I’ll have our engineers run a free scan tomorrow.','firm_exit','gap','Promises unauthorized technical testing and unverified free terms.')]),
   renewal_window:n('Advance','Our agreement renews in September next year. You can reach back out in July when we review vendors.','Agreement & handoff',[
    c('Confirm the July follow-up window','July works great. I’ll note your September renewal and reach back out in July so you have a clear benchmark when you review options. Thanks, Jordan.','nurtured','supported','Locks in the exact Contract Expiration Date (CED) and vendor-review follow-up window respectfully.'),
    c('Push for a meeting this week anyway','Why wait until July? Let’s meet this Friday.','firm_exit','gap','Ignores the agreed review window and creates unnecessary friction.')]),
   dropped:end('Alright, goodbye.','close','Missed the brush-off handler.','Accepting “We’re all set” at face value misses vendor tenure, 3rd-party AI security audit opportunities, and the contract renewal window.'),
   firm_exit:end('We’re not interested. Please take us off your list.','exclude','Pressure triggered an opt-out.','Pushing without permission or attacking the incumbent turned a routine brush-off into a firm refusal.'),
   booked_audit:end('Thursday at 10 a.m. Eastern works. Send the invite to my work email.','book','Audit interest converted to discovery.','Prospect agreed to a 15-minute discovery call on Thursday at 10 a.m. Eastern to discuss how a 3rd-party IT audit works, including scope and fees.'),
   nurtured:end('Sounds good, talk to you in July.','nurture','Renewal window captured for nurture.','Recorded September contract renewal and agreed July follow-up window. The SDR turned a “We’re all set” brush-off into a qualified future benchmark.')
  }
 }
 ,{
  id:'gk-not-interested',number:'05',section:'gatekeeper',title:'“We’re not interested.”',tag:'Gatekeeper · Reflexive brush-off',duration:'1–4 decisions',
  company:'Beacon Manufacturing',person:'Sam · Front desk',initials:'BM',color:'coral',
  summary:'A front-desk gatekeeper says “not interested” before you reach the decision maker. Earn a route without pitching reception.',
  brief:'Fictional 65-person manufacturing plant. The front desk screens incoming vendor calls. You have not yet reached the operations or IT decision maker.',
  approved:'Do not pitch technical details to a receptionist. Clarify who oversees IT support or vendor reviews, respect firm refusals, and never argue with the front desk.',
  opening:'Hi, this is Alex calling from an IT services provider. Could you point me to the person who oversees your IT support?',
  start:'gk_reflex',
  nodes:{
   gk_reflex:n('Connect','We’re not interested. We don’t take sales calls here.','Gatekeeper poise',[
    c('Acknowledge calmly and clarify routing','Totally fair—I’m not looking to pitch you on the phone. Just so I update my notes accurately, who typically oversees your IT vendor relationships?','gk_role','supported','Keeps the tone calm, removes pressure from the receptionist, and asks a simple routing question.'),
    c('Pitch the receptionist anyway','Wait—before you hang up, we offer 24/7 monitoring, cloud backups, and cybersecurity that saves companies money.','gk_pushback','gap','Delivers an uninvited pitch to someone who does not buy IT services and already gave a brush-off.'),
    c('Hang up immediately','Okay, sorry to bother you. Bye.','gk_dropped','gap','Accepts a reflexive front-desk brush-off without a polite, low-friction routing check.')]),
   gk_pushback:n('Recover','I just answer the phones. Please don’t pitch me.','Listening & boundaries',[
    c('Apologize and ask a simple routing question','My apologies—I shouldn’t have jumped into that. Is there someone specific who handles IT vendor inquiries, or is it handled outside this office?','gk_role','supported','Owns the misstep immediately and asks a clean routing question.'),
    c('Insist on being transferred','Just put me through to the owner for two minutes.','gk_firm','gap','Pressures the gatekeeper after they asked you to stop pitching.')]),
   gk_role:n('Discover','That would be Dana, our Operations Manager, but she’s in a production meeting right now.','Gatekeeper routing',[
    c('Ask for the best route and timing','Got it, I don’t want to interrupt her meeting. Is it better to send Dana a brief intro note first, or try back another afternoon?','gk_route_ok','supported','Respects the decision maker’s time and lets the gatekeeper recommend the preferred path.'),
    c('Ask for Dana’s personal cell','Do you have her personal cell phone number so I can text her?','gk_firm','gap','Oversteps standard business boundaries with a gatekeeper.')]),
   gk_route_ok:n('Advance','You can send a short email to dana@beacon-example.com, or try her line on Thursday morning.','Agreement & handoff',[
    c('Confirm the name, email, and Thursday window','Thank you, Sam—I’ll keep the note brief for Dana and try Thursday morning if I haven’t heard back. Appreciate your help.','gk_routed','supported','Confirms the exact route and window without claiming a booked appointment.'),
    c('Mark it as a scheduled call','Great, put me down for a meeting with Dana on Thursday morning.','gk_misclassified','gap','Turns a gatekeeper’s suggested callback window into a confirmed meeting.')]),
   gk_routed:end('You’re welcome. Have a good day.','route','Clean gatekeeper route earned.','Gatekeeper provided Dana (Operations Manager), email route, and Thursday morning callback window. No meeting is booked and no discovery has happened yet.'),
   gk_misclassified:end('Whoa—Dana didn’t agree to a meeting. I just said you could try calling Thursday.','route','A callback window is not a meeting.','Correct the record: the gatekeeper only shared Dana’s email and a general Thursday morning window. Record as a contact route, never a booked appointment.'),
   gk_dropped:end('Goodbye.','recycle','Missed a low-friction routing check.','Ending at the first reflexive “not interested” leaves ownership and corporate vs. local decision structure unknown.'),
   gk_firm:end('We’re not taking vendor calls. Please take us off your list.','exclude','Pressure closed the door.','Pushing past a gatekeeper boundary or asking for personal contact info triggered a firm do-not-call request. Honor the exclusion.')
  }
 }
 ,{
  id:'gk-already-have',number:'06',section:'gatekeeper',title:'“We already have an IT guy.”',tag:'Gatekeeper · Incumbent screen',duration:'2–4 decisions',
  company:'Summit Dental Group',person:'Pat · Office coordinator',initials:'SD',color:'olive',
  summary:'The coordinator screens you out because they already have someone handling IT. Uncover whether it is internal or outsourced without challenging them.',
  brief:'Fictional 35-person dental group. The office coordinator answers the main line. You do not know whether their “IT guy” is internal staff, a solo break-fix tech, or a contracted MSP.',
  approved:'Never criticize the current IT person. Ask one respectful question to learn if support is internal or an outside vendor and who reviews that relationship.',
  opening:'Hi there, Alex calling with an IT services group. Could you tell me who oversees your IT support or vendor relationships?',
  start:'gk_have_one',
  nodes:{
   gk_have_one:n('Connect','We already have an IT guy we’ve used for years, so we’re good.','Gatekeeper discovery',[
    c('Acknowledge and clarify internal vs. outside','Glad to hear you’re taken care of. Quick question—is your IT person on staff there, or do you work with an outside company?','gk_type','supported','Validates their setup without friction and clarifies the support model in one neutral question.'),
    c('Challenge the incumbent','One IT guy usually can’t keep up with modern security and cloud tools.','gk_defensive','gap','Criticizes a trusted contact before knowing whether they are internal staff or a partner.'),
    c('Ask for a 15-minute meeting right away','Even if you have someone, can I book 15 minutes with the practice owner?','gk_defensive','gap','Asks for a meeting before giving any relevant reason or clarifying who handles IT.')]),
   gk_defensive:n('Recover','He’s been great to us for years. We aren’t looking to replace him.','Listening & boundaries',[
    c('Reset and clarify your intent','That’s great to hear, and I’m definitely not calling to knock someone who’s taking good care of you. Just for our records, is he on your internal team or an outside provider?','gk_type','supported','De-escalates cleanly and returns to understanding the support model.'),
    c('Double down on replacement','Everyone thinks their IT guy is great until something breaks.','gk_stop','gap','Argues with the coordinator about a long-standing relationship.')]),
   gk_type:n('Discover','He’s an outside solo tech who comes in when something breaks, and our Practice Administrator, Lee, handles his invoices.','Gatekeeper routing',[
    c('Ask to connect with Lee or leave a brief note','Thanks for clarifying. Since Lee manages outside IT vendors, is Lee available for a quick hello, or would a short email introduction be better?','gk_lee_route','supported','Uses the coordinator’s answer to target the actual vendor owner respectfully.'),
    c('Pitch break-fix vs. MSP to the coordinator','Break-fix is way too reactive—you guys really need a proactive MSP contract.','gk_stop','gap','Delivers a technical sales pitch to the coordinator instead of asking to reach Lee.')]),
   gk_lee_route:n('Advance','Lee is with a patient scheduling review right now. You can leave your name and number, or email lee@summit-example.com.','Agreement & handoff',[
    c('Confirm email route and polite follow-up','I’ll send Lee a short note with context and try back early next week if I don’t hear back. Thanks for your help, Pat.','gk_routed','supported','Captures the exact decision-maker route and keeps the interaction helpful and low-friction.'),
    c('Promise a free IT audit in the message','Tell Lee I have a free IT audit ready whenever they want it.','gk_bad_promise','gap','Promises unapproved free assessment terms through the gatekeeper.')]),
   gk_routed:end('Sounds good, I’ll let Lee know you’re sending an email.','route','Support model clarified and routed.','Learned the account uses an outside break-fix solo tech and Lee (Practice Administrator) owns vendor invoices. Coordinator provided Lee’s email. Route earned without friction.'),
   gk_bad_promise:end('Okay, I’ll write down “free audit,” though Lee usually asks about pricing first.','route','Remove unapproved free-audit promises.','You earned Lee’s route, but promising a “free audit” violates verified scope. Correct expectations in your follow-up note—never promise unverified free terms.'),
   gk_stop:end('We’re not interested. Please don’t call back.','recycle','Pushing the coordinator ended the call.','Criticizing their current IT guy or pitching the coordinator closed off a warm break-fix routing opportunity.')
  }
 }
 ,{
  id:'gk-leave-message',number:'07',section:'gatekeeper',title:'“I can take a message.”',tag:'Gatekeeper · Message & inbox trap',duration:'2–3 decisions',
  company:'Harborview Builders',person:'Riley · Reception',initials:'HB',color:'purple',
  summary:'The gatekeeper offers to take a message or send you to info@. Deliver a crisp, truthful message and avoid inventing callback commitments.',
  brief:'Fictional 55-person commercial builder. Reception offers to take a message or give you the general info@ inbox. The Controller oversees IT vendor contracts.',
  approved:'Keep messages under 15 seconds, state your name, company, and one plain reason for calling, and ask for the best direct route or callback window without inventing promises.',
  opening:'Hi, this is Alex with an IT services provider. Is the person who oversees your IT support available?',
  start:'gk_msg_offer',
  nodes:{
   gk_msg_offer:n('Connect','They’re away from their desk. I can take a message or give you our info@ email.','Gatekeeper poise',[
    c('Give a crisp message and ask for routing','I’d appreciate that—it’s Alex calling about IT support and vendor planning. Could you share who that message is going to, and whether a direct email or another time works better?','gk_clarify','supported','Gives a clear, truthful 1-sentence reason for calling while politely asking for the owner’s name and best channel.'),
    c('Use a vague urgency hook','Just tell them it’s urgent regarding their IT account and security compliance.','gk_vague','gap','Uses misleading urgency to trick reception into transferring or escalating a cold call.'),
    c('Dump a 45-second pitch for the sticky note','Write down that we do 24/7 help desk, Microsoft 365, backups, firewalls, and co-managed IT and can save them 30%.','gk_overloaded','gap','Overloads the receptionist with jargon and an unverified 30% savings claim.')]),
   gk_vague:n('Recover','Is this an existing support ticket or a billing issue? Who are you trying to reach?','Listening & boundaries',[
    c('Be transparent and reset','No, not a billing or ticket issue—my apologies if that sounded urgent. I’m calling to introduce our IT services to whoever oversees vendor reviews. Who would that be?','gk_clarify','supported','Corrects the misleading impression immediately and states the real purpose.'),
    c('Keep being evasive','It’s a private business matter for the owner.','gk_refused','gap','Maintains a deceptive pretext with reception, which destroys trust.')]),
   gk_overloaded:n('Recover','I can’t write all that down. Just give me a one-line reason and your number.','Gatekeeper poise',[
    c('Simplify to one clear line and ask who owns it','Fair enough—just “Alex calling to introduce our IT support services.” Who should I address a quick follow-up note to?','gk_clarify','supported','Pivots to a clean one-line message and asks for the decision maker’s name.'),
    c('Keep reading the feature list','Just put “managed IT and cybersecurity savings.”','gk_refused','gap','Ignores the receptionist’s direct request for a simple, clear message.')]),
   gk_clarify:n('Advance','It goes to Chris, our Controller. You can email chris@harborview-example.com, or I’ll pass along your message—no promises on when Chris calls back.','Agreement & handoff',[
    c('Thank Riley, confirm the note, and keep it truthful','Thanks, Riley. I’ll send Chris a brief intro email and leave the ball in their court—no pressure on a callback.','gk_clean_end','supported','Captures the Controller’s name and direct email, respects the “no promise” boundary, and classifies the outcome accurately.'),
    c('Log it as a scheduled callback','Perfect, I’ll put down that Chris is calling me back tomorrow afternoon.','gk_false_callback','gap','Invents a callback commitment that the receptionist explicitly said she could not promise.')]),
   gk_clean_end:end('Got it, I’ll pass your note along. Have a good one.','nurture','Clean message & direct email captured.','Left a concise, truthful message with Riley and obtained Chris (Controller) and direct email. No callback was promised; follow up within normal cadence.'),
   gk_false_callback:end('Hold on—I specifically said I can’t promise when Chris calls back.','nurture','Never invent a callback commitment.','You obtained Chris’s direct email, but logging an unpromised callback corrupts CRM accuracy. Record as a nurture/intro email route only.'),
   gk_refused:end('We don’t pass along vague vendor messages. Goodbye.','recycle','Trust lost at the front desk.','Using deceptive urgency or refusing to simplify a message caused reception to block the route.')
  }
 }
 ,{
  id:'gk-what-regarding',number:'08',section:'gatekeeper',title:'“What is this regarding?”',tag:'Gatekeeper · Clear reason & honesty',duration:'2–3 decisions',
  company:'MedLine Logistics',person:'Casey · Front desk',initials:'ML',color:'teal',
  summary:'Reception asks what your call is about and whether they are expecting you. Give one clear, honest reason instead of a vague “IT support” label.',
  brief:'Fictional 40-person medical supply company. You are new to the account and calling cold. The front desk screens every vendor call before transferring.',
  approved:'Never pretend a cold call is expected or an existing account issue. State your name, your company type, and one plain-English reason for calling so the gatekeeper knows who should take the call.',
  opening:'Hi there, this is Alex calling from an IT services company. Could you connect me with whoever handles your computer and office technology?',
  start:'gk_regarding',
  nodes:{
   gk_regarding:n('Connect','What is this regarding, and are they expecting your call?','Clear reason & honesty',[
    c('Be honest and give one concrete reason','No, they aren’t expecting my call—I’m Alex with an IT services firm. I’m calling to learn who oversees your computer support and backup planning for next year. Who usually handles that?','gk_referral','supported','Answers honestly without stalling, and replaces vague “IT support” with a plain reason the receptionist can easily repeat.'),
    c('Give a vague one-word answer','It’s just about IT support and following up.','gk_vague_reason','gap','Saying “IT support” or “following up” gives the gatekeeper no helpful context and makes it sound like you are hiding a sales call.'),
    c('Pretend they are expecting you','Yes, I’m following up on their account review with the manager.','gk_fake_expected','gap','Claiming they expect your call when it is a cold call breaks trust the moment reception checks.')]),
   gk_vague_reason:n('Recover','Okay, what specifically about IT support? Are you one of our current vendors?','Listening & clarity',[
    c('Clarify honestly in plain English','No, we’re not a current vendor—my mistake for being vague. I’m calling to introduce our IT support team and see who reviews outside computer vendors there.','gk_referral','supported','Fixes the vague opener immediately with plain, honest language that helps reception route you.'),
    c('Stay vague','I just need to speak with the person in charge of IT for two minutes.','gk_blocked','gap','Refusing to explain why you are calling gives the receptionist no reason to help you.')]),
   gk_fake_expected:n('Recover','I don’t see you on our vendor list, and nobody told me to expect a call. Who are you trying to reach?','Honesty & trust',[
    c('Own the mistake and reset','You’re right—this is an introductory call, not a scheduled follow-up. I’m hoping to learn who oversees your IT vendor decisions so I can send a brief introduction.','gk_referral','supported','Corrects the misleading claim right away and asks a simple, respectful routing question.'),
    c('Double down on the pretext','It’s an urgent business matter—just put me through.','gk_blocked','gap','Pushing a false pretext after getting caught closes the door.')]),
   gk_referral:n('Discover','Got it. That starts with Devon at our front office, who usually points IT questions to our Operations Director, Quinn. Let me transfer you to Devon, or I can give you Quinn’s email.','Gatekeeper routing',[
    c('Thank Casey and accept the warm path','Thank you, Casey—I really appreciate the help. If you can transfer me to Devon, I’ll keep it brief, and having Quinn’s email as a backup would be great too.','gk_routed','supported','Follows the real contact chain without skipping steps, and secures a backup email in case Devon is unavailable.'),
    c('Demand the Operations Director directly','Skip Devon—just give me Quinn’s direct cell number so I don’t waste time.','gk_blocked','gap','Rejects the helpful path the receptionist just offered and asks for personal contact info.')]),
   gk_routed:end('Sure thing, transferring you to Devon now—and Quinn’s email is quinn@medline-example.com just in case.','route','Clear reason earned a warm transfer.','Being honest and giving a plain-English reason helped the receptionist route you to Devon with Quinn’s email as backup. Follow the referral chain step by step.'),
   gk_blocked:end('We don’t transfer calls without a clear reason. Goodbye.','recycle','Vague or misleading answers stop the call.','If the receptionist cannot explain why you are calling—or catches a false pretext—they will block the transfer. Always keep your reason simple, specific, and true.')
  }
 }
 ,{
  id:'gk-in-meeting',number:'09',section:'gatekeeper',title:'“They’re in a meeting.”',tag:'Gatekeeper · Adapt to the clue',duration:'1–3 decisions',
  company:'Oakridge Accounting',person:'Taylor · Reception',initials:'OA',color:'olive',
  summary:'The decision maker is in meetings and reception says they do not transfer to voicemail. Adapt your next question instead of reciting your script.',
  brief:'Fictional 50-person accounting office. You are calling to reach Morgan, who oversees office IT. Reception says Morgan is busy and voicemail is not an option.',
  approved:'When a gatekeeper tells you the contact is unavailable, do not read your pitch script or ask reception about IT contracts. Ask one short question to learn the best callback time or who else coordinates.',
  opening:'Hi, this is Alex calling from an IT services provider. Is Morgan available for a quick hello?',
  start:'gk_busy',
  nodes:{
   gk_busy:n('Connect','Morgan is in meetings all morning, and we don’t transfer cold calls to voicemail.','Adapting to clues',[
    c('Ask for the best time to call back','Got it, thanks. Is there a better time to reach Morgan directly, or someone else who helps coordinate vendor schedules?','gk_window','supported','Uses the receptionist’s exact clue and asks one simple question that helps your next call succeed.'),
    c('Follow your script and ask about contracts','No problem—while I have you, are you guys currently in a contract with an IT provider?','gk_wrong_person','gap','Reads a discovery question to a receptionist who only manages the phones instead of asking when Morgan is free.'),
    c('Give up right away','Okay, thanks anyway. Bye.','gk_missed','gap','Ends the call politely without learning when to try again, so your next call starts from zero.')]),
   gk_wrong_person:n('Recover','I just answer the front desk—I don’t handle IT contracts at all.','Listening & adapting',[
    c('Pivot to what reception actually knows','Fair enough, my apologies! Do you know what days or times Morgan is usually easier to catch at their desk?','gk_window','supported','Stops pitching the front desk and asks a question the receptionist can actually answer.'),
    c('Keep asking about their setup','Do you at least know if your computers are supported by an outside company?','gk_firm_stop','gap','Keeps quizzing reception after they told you they do not handle IT.')]),
   gk_window:n('Discover','Morgan usually takes outside calls on Tuesday afternoons between 2 and 4 p.m. Our Office Admin, Pat, also helps manage Morgan’s calendar.','Gatekeeper routing',[
    c('Confirm the window and log it accurately','That’s super helpful—thank you, Taylor. I’ll try Morgan on Tuesday afternoon, and I won’t mark this as any kind of refusal since Morgan was just in a meeting.','gk_success','supported','Captures the exact Tuesday 2–4 p.m. window and remembers a key rule: reception saying someone is busy is NOT the decision maker saying “not interested.”'),
    c('Log it as “Decision maker not interested”','Got it, sounds like Morgan doesn’t want to talk. I’ll close the account out.','gk_mislogged','gap','Confuses “busy in a meeting” with a refusal from the decision maker.')]),
   gk_success:end('You’re welcome! Have a great rest of your day.','route','Useful callback window earned.','Learned Morgan takes outside calls Tuesdays 2–4 p.m. and Pat (Office Admin) helps with scheduling. Remember: Morgan has not refused—only reception said they were busy.'),
   gk_mislogged:end('Oh, Morgan didn’t say no—they’re just tied up in meetings this morning.','route','Separate “busy” from “not interested.”','In QA, never attribute a gatekeeper screen or busy schedule to the decision maker. Log the Tuesday 2–4 p.m. window as a route for your next attempt.'),
   gk_missed:end('Goodbye.','recycle','Left without a callback clue.','Being polite is good, but hanging up without asking “Is there a better time to reach them?” means your next call starts completely blind.'),
   gk_firm_stop:end('Please don’t ask me about our systems. Have a good day.','recycle','Do not quiz reception on IT contracts.','Front-desk staff rarely know vendor contracts. Stick to questions they can answer: best time to call, who handles scheduling, or best email.')
  }
 }
 ,{
  id:'gk-send-email',number:'10',section:'gatekeeper',title:'“Just send an email.”',tag:'Gatekeeper · Confirming next steps',duration:'1–2 decisions',
  company:'Crestview Construction',person:'Jordan · Front desk',initials:'CC',color:'amber',
  summary:'Reception tells you to “just send an email.” Do not just say “sure, thank you” and hang up—verify who it goes to and a clear next step.',
  brief:'Fictional 70-person construction company. Reception wants to brush off the call quickly by telling you to send an email.',
  approved:'When told “just send an email,” never accept it blindly without a person’s name. Confirm who should read it, keep the topic specific, and ask if a brief follow-up check-in is welcome.',
  opening:'Hi, this is Alex with an IT services group. I’m hoping to reach the person who oversees your office technology and vendor contracts.',
  start:'gk_email_brush',
  nodes:{
   gk_email_brush:n('Connect','They’re really busy right now. Just send an email and we’ll look at it if we need anything.','Closing with purpose',[
    c('Confirm the person, topic, and follow-up','Happy to do that. Just so it doesn’t get lost, who should I address it to, and is it okay if I check back briefly next Tuesday morning to make sure they saw it?','gk_details','supported','Turns a vague brush-off into a real action: confirms the decision maker’s name, keeps the email targeted, and asks permission for a follow-up.'),
    c('Say “Sure, thank you” and hang up','Sure, thank you! Have a great day.','gk_dead_end','gap','Accepts “send an email” without even getting an email address or a name, leaving no real way to follow up.'),
    c('Send it to info@ without asking','I’ll just send it to your info@ address on the website then.','gk_dead_end','gap','Sending a cold email to a generic info@ inbox without a recipient name rarely reaches the decision maker.')]),
   gk_details:n('Discover','Send it to Sam Rivera, our Controller, at sam@crestview-example.com. Put “IT support” in the subject. Just don’t call again until next week—Sam is swamped with payroll until Monday.','Listening & boundaries',[
    c('Confirm the details and honor the Tuesday limit','Got it—I’ll email Sam Rivera about IT support and vendor planning, and I won’t call until Tuesday afternoon. Thanks for steering me right, Jordan.','gk_clean_email','supported','Confirms Sam’s exact name, email, and the “no calls until Tuesday” boundary, giving you a concrete reason to follow up next week.'),
    c('Ignore the payroll boundary and call Friday','Thanks! I’ll send it today and call Sam tomorrow afternoon to follow up.','gk_boundary_broken','gap','Ignores the exact timing boundary Jordan just gave you.')]),
   gk_clean_email:end('Sounds good, Sam usually checks vendor emails on Tuesdays.','nurture','Email route + follow-up window confirmed.','Confirmed Sam Rivera (Controller), direct email sam@crestview-example.com, and permission to follow up Tuesday afternoon after payroll. Much stronger than a blind “Sure, thank you.”'),
   gk_boundary_broken:end('Please don’t call tomorrow—Sam won’t pick up during payroll anyway. Wait until Tuesday or just stick to email.','nurture','Respect the timing boundary you earned.','You got Sam’s name and email, but calling during payroll wastes the goodwill you built. Follow the agreed Tuesday window.'),
   gk_dead_end:end('Okay, bye.','close','Email brush-off became a dead end.','Saying “Sure, thank you” without asking who reads the email or when to check back leaves you with zero useful information for the next attempt.')
  }
 }
 ];
 // Vary answer placement; the recommended response is not always the first card.
 for(const call of calls)for(const [id,node]of Object.entries(call.nodes))if(!node.end){
  const shift=[...call.id+id].reduce((sum,ch)=>sum+ch.charCodeAt(0),0)%node.options.length;
  node.options=[...node.options.slice(shift),...node.options.slice(0,shift)];
 }
 return {calls};
})();
if(typeof module!=='undefined')module.exports=CALL_LAB_DATA;
