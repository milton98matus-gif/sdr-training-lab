'use strict';
const ONBOARDING={
  "UNITS": [
    {
      "id": "companies",
      "phase": "orientation",
      "title": "Who We Are: OSR, GSD & Client MSPs",
      "subtitle": "How GSD Staffing, OSR Manage, and client MSPs work together—and where SDRs & BDRs fit.",
      "cards": [
        {
          "title": "OSR Manage: The Sales Engine",
          "summary": "Osprey Strategic Research (OSR) builds and manages outbound sales systems for IT Managed Service Providers.",
          "points": [
            [
              "What OSR does",
              "Recruiting, onboarding, sales training, coaching, and daily sales management for MSPs and channel partners."
            ],
            [
              "Why it exists",
              "Most MSP owners are technical experts, not full-time sales managers. OSR provides the proven playbook and accountability."
            ]
          ],
          "callout": {
            "label": "REMEMBER",
            "text": "OSR is your sales-management & training partner—not an IT vendor selling software to prospects."
          }
        },
        {
          "title": "GSD Staffing: Your Nearshore Home",
          "summary": "Global Service Delivery (GSD) connects U.S. and Canadian companies with vetted LATAM talent.",
          "points": [
            [
              "Roles GSD places",
              "SDRs, BDRs, virtual assistants, technical support, marketing, and sales operations."
            ],
            [
              "Why nearshore works",
              "You collaborate in the same North American time zones with live coaching and structured operations."
            ]
          ]
        },
        {
          "title": "How We Work with Client MSPs (SDR vs. BDR)",
          "summary": "OSR + GSD power the pipeline; your assigned client MSP delivers the IT services.",
          "points": [
            [
              "Who you represent on calls",
              "Always introduce yourself under your assigned MSP's approved name, territory, and offer."
            ],
            [
              "SDR vs. BDR",
              "SDRs open conversations, qualify fit, and book discovery calls. BDRs advance new-business opportunities and follow-up outreach."
            ]
          ],
          "quickCheck": {
            "prompt": "A prospect asks: 'Wait, are you calling from OSR, GSD, or the local IT company?' What is the right answer?",
            "options": [
              {
                "text": "Represent your assigned MSP's approved identity and offer.",
                "ok": true,
                "why": "Prospects care about the actual IT provider supporting them, not our internal sister-company structure."
              },
              {
                "text": "Pitch GSD staffing and OSR recruiting services first.",
                "ok": false,
                "why": "That confuses the prospect and goes outside your campaign scope."
              }
            ]
          }
        }
      ],
      "scene": "You join a campaign for a regional MSP. A prospect asks whether your company recruits employees or manages their IT.",
      "questions": [
        {
          "prompt": "What should guide your introduction on an assigned MSP campaign?",
          "options": [
            {
              "text": "The assigned MSP’s approved identity and offer.",
              "why": "Represent the actual service provider and purpose of this campaign."
            },
            {
              "text": "Describe every OSR and GSD service on every call.",
              "why": "A corporate overview does not replace a relevant campaign introduction."
            },
            {
              "text": "Introduce GSD as the prospect’s outsourced IT provider.",
              "why": "Staffing and the assigned MSP’s service delivery are different roles."
            }
          ],
          "answer": 0
        },
        {
          "prompt": "Which pairing is accurate?",
          "options": [
            {
              "text": "OSR: antivirus vendor. GSD: cloud platform.",
              "why": "Neither description represents the companies’ core offers."
            },
            {
              "text": "Every client MSP sells the same services as OSR.",
              "why": "An MSP’s IT portfolio is different from OSR’s sales-management work."
            },
            {
              "text": "OSR: sales management and development. GSD: nearshore staffing.",
              "why": "This keeps the overview simple and grounded in each company’s public services."
            }
          ],
          "answer": 2
        }
      ],
      "terms": []
    },
    {
      "id": "sdr-role",
      "phase": "orientation",
      "title": "Your Role & How MSP Lab Works",
      "subtitle": "Learn here, practice here, and arrive at live check-ins ready.",
      "cards": [
        {
          "title": "What a Good Call Outcome Looks Like",
          "summary": "Your goal is not to force a meeting—it is to earn the right next step from real evidence.",
          "points": [
            [
              "Best outcome",
              "A relevant discovery appointment when the contact is receptive and there is a clear reason to talk."
            ],
            [
              "Other valid outcomes",
              "A confirmed callback, a corporate routing path, a permissioned email handoff, or a respectful exit."
            ]
          ]
        },
        {
          "title": "Stay in Your Lane",
          "summary": "You uncover the business situation; specialists design and price the technical solution.",
          "points": [
            [
              "Your lane",
              "Identify their current IT setup, ask about operational impact, and agree on a proportionate next step."
            ],
            [
              "Specialist lane",
              "Technical audits, architecture, exact scope, SLAs, and pricing quotes."
            ]
          ],
          "quickCheck": {
            "prompt": "A prospect asks 'How much do you charge per user?' in the first 20 seconds. What do you do?",
            "options": [
              {
                "text": "Give a rough ballpark price so they stay on the phone.",
                "ok": false,
                "why": "Unapproved estimates create false expectations and break trust."
              },
              {
                "text": "Explain that pricing depends on their setup, which the specialist reviews after discovery, and ask one setup question.",
                "ok": true,
                "why": "Honest boundary + keeps the conversation moving naturally."
              }
            ]
          }
        },
        {
          "title": "How to Use MSP Lab in Order",
          "summary": "MSP Lab teaches and tests each skill right here so live check-ins with your manager stay short.",
          "points": [
            [
              "1 · Who We Are & Foundations",
              "Read the concepts, tap Quick Checks, and pass the lesson quiz."
            ],
            [
              "2 · Practice Lab",
              "Build judgment across 85 real-world scenarios."
            ],
            [
              "3 · Call Lab",
              "Practice full branching conversations from opener to handoff."
            ],
            [
              "4 · Glossary",
              "Keep it open anytime you hear an unfamiliar IT term."
            ]
          ]
        }
      ],
      "scene": "A contact asks how much a managed IT plan costs before explaining their environment.",
      "questions": [
        {
          "prompt": "What is an appropriate response?",
          "options": [
            {
              "text": "Invent a typical per-user price to keep interest.",
              "why": "An unapproved estimate sets a false expectation."
            },
            {
              "text": "Demand a calendar commitment before saying anything else.",
              "why": "The contact still needs a clear purpose and freedom to decline."
            },
            {
              "text": "Explain that scope and plans are discussed by the right person after discovery; ask a relevant setup question if welcome.",
              "why": "You can clarify the process and explore fit without quoting or forcing an appointment."
            }
          ],
          "answer": 2
        },
        {
          "prompt": "Which outcome can show sound SDR judgment?",
          "options": [
            {
              "text": "Marking a forwarded message as a confirmed discovery call.",
              "why": "Forwarding is not decision-maker acceptance."
            },
            {
              "text": "Confirming the right corporate contact route when a local office cannot decide.",
              "why": "A reliable route can be the available opportunity."
            },
            {
              "text": "Booking a meeting after a repeated firm refusal.",
              "why": "A calendar entry obtained through pressure is not a sound next step."
            }
          ],
          "answer": 1
        }
      ],
      "terms": []
    },
    {
      "id": "msp-model",
      "phase": "foundations",
      "title": "What an MSP actually does",
      "subtitle": "Understand ongoing IT ownership and service models.",
      "cards": [
        {
          "title": "Managed Service Provider",
          "body": "A Managed Service Provider (MSP) provides ongoing management and support for agreed parts of a customer’s technology. That can include people’s devices, business systems, networks, cloud services, and security. The agreement defines responsibilities, service hours, exclusions, and how work is requested."
        },
        {
          "title": "Fully managed, co-managed, break/fix",
          "body": "Fully managed IT outsources an agreed set of ongoing responsibilities. Co-managed IT shares responsibilities with an internal team. Break/fix is reactive help when something fails. Project work has a defined deliverable, such as a migration. These models can coexist; names alone do not establish scope."
        },
        {
          "title": "Tools support delivery",
          "body": "Remote Monitoring and Management (RMM) helps a provider monitor and manage devices remotely. A Professional Services Automation (PSA) platform helps organize service work, tickets, and related business processes. Owning a tool or license is different from assigning people to monitor, respond, escalate, and follow through."
        }
      ],
      "scene": "“We already have someone who fixes computers, and our office manager calls them when something breaks.”",
      "questions": [
        {
          "prompt": "What is still useful to understand?",
          "options": [
            {
              "text": "Which exact replacement plan they must buy.",
              "why": "The current setup and fit have not been established."
            },
            {
              "text": "How ongoing maintenance and day-to-day support are handled between incidents.",
              "why": "Explore the operating model without criticizing a trusted technician."
            },
            {
              "text": "Whether their technician is incompetent.",
              "why": "There is no evidence to make that accusation."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "What does co-managed IT mean?",
          "options": [
            {
              "text": "An agreed division of responsibilities with an internal IT team.",
              "why": "Scope and ownership matter more than the label."
            },
            {
              "text": "The MSP automatically replaces the IT manager.",
              "why": "Co-management does not inherently mean staff replacement."
            },
            {
              "text": "The customer gives up all business responsibility for IT.",
              "why": "A service agreement does not erase customer decisions and responsibilities."
            }
          ],
          "answer": 0
        }
      ],
      "terms": [
        "msp",
        "co-managed-it",
        "break-fix"
      ],
      "topic": "MSP Core"
    },
    {
      "id": "service-map",
      "phase": "foundations",
      "title": "The MSP service map",
      "subtitle": "Look beyond cybersecurity.",
      "cards": [
        {
          "title": "Support and infrastructure",
          "body": "Common service areas include help desk, employee onboarding and offboarding, device management, servers, networks, connectivity coordination, and vendor management. An MSP may resolve work directly or coordinate with an internet provider or software vendor."
        },
        {
          "title": "Cloud, continuity, and protection",
          "body": "An MSP may manage Microsoft 365 or other cloud environments, permissions, migrations, backups, recovery planning, and security services. Cloud hosting, a software license, and ongoing administration are separate responsibilities."
        },
        {
          "title": "Planning and change",
          "body": "Some MSPs provide technology roadmaps, budgeting support, lifecycle planning, projects, or strategic guidance such as Virtual Chief Information Officer (vCIO) services. Do not assume every MSP offers everything on this map. Use your assigned brief to confirm the actual portfolio."
        }
      ],
      "scene": "“We’re not shopping for cybersecurity. We need our new employees productive faster.”",
      "questions": [
        {
          "prompt": "Which topic is most relevant?",
          "options": [
            {
              "text": "How devices, accounts, access, and onboarding requests are coordinated.",
              "why": "The stated need is operational onboarding, not a security pitch."
            },
            {
              "text": "Repeat the ransomware message until they engage.",
              "why": "That ignores the business need they just provided."
            },
            {
              "text": "Promise you can supply any HR staffing role.",
              "why": "Employee IT onboarding is different from an unverified staffing offer."
            }
          ],
          "answer": 0
        },
        {
          "prompt": "What should you do before promising a service?",
          "options": [
            {
              "text": "Assume all MSPs include all cloud and security services.",
              "why": "Service portfolios and agreements vary."
            },
            {
              "text": "Promise it now and let discovery correct it later.",
              "why": "A discovery call should not have to repair an invented offer."
            },
            {
              "text": "Check that the assigned MSP offers it and understand the approved scope.",
              "why": "A broad industry portfolio is not a client-specific commitment."
            }
          ],
          "answer": 2
        }
      ],
      "terms": [],
      "topic": "MSP Core"
    },
    {
      "id": "support-delivery",
      "phase": "foundations",
      "title": "How support gets delivered",
      "subtitle": "Tickets, priority, escalation, and accountability.",
      "cards": [
        {
          "title": "The service journey",
          "body": "A user reports an issue through an approved channel. The team records a ticket, assesses urgency and business impact, assigns ownership, works the issue, escalates when needed, and confirms the result. A major office outage and one user’s low-priority request need different handling."
        },
        {
          "title": "Response is not resolution",
          "body": "A Service Level Agreement (SLA) defines service commitments in an agreement. A response target means acknowledgment or the agreed initial action; it is not automatically a fixed-time repair. Ask how issues are handled today without promising a resolution time."
        },
        {
          "title": "Coverage has several meanings",
          "body": "Monitoring can run continuously while live help desk availability is limited to contracted hours. After-hours support may have eligibility or escalation conditions. The MSP manages its staffing and agreed execution; the customer still approves business priorities, budgets, and access."
        }
      ],
      "scene": "“We have 24/7 monitoring, but when someone cannot log in at night, we wait until morning.”",
      "questions": [
        {
          "prompt": "What distinction matters?",
          "options": [
            {
              "text": "24/7 monitoring guarantees every issue is fixed immediately.",
              "why": "Monitoring does not establish that commitment."
            },
            {
              "text": "The provider must be lying.",
              "why": "The agreement and actual coverage have not been inspected."
            },
            {
              "text": "Monitoring coverage and live user-support coverage may differ.",
              "why": "Clarify who responds, to what, and during which hours."
            }
          ],
          "answer": 2
        },
        {
          "prompt": "An SLA promises a response within an agreed window. What can you safely conclude?",
          "options": [
            {
              "text": "The client has no role in any escalation.",
              "why": "Customer decisions and cooperation can still matter."
            },
            {
              "text": "The defined initial response is time-bound; resolution depends on the agreement and issue.",
              "why": "Do not turn a response target into a repair guarantee."
            },
            {
              "text": "Every issue will be resolved within that response window.",
              "why": "Response and resolution are different."
            }
          ],
          "answer": 1
        }
      ],
      "terms": [
        "sla",
        "help-desk"
      ],
      "topic": "MSP Core"
    },
    {
      "id": "devices-networks",
      "phase": "foundations",
      "title": "Devices, networks, and everyday friction",
      "subtitle": "Recognize the service area without diagnosing.",
      "cards": [
        {
          "title": "Endpoints",
          "body": "Laptops, desktops, and mobile devices are endpoints. Managing them can include setup, updates, access configuration, troubleshooting, and lifecycle replacement. A new hire waiting for a laptop is a business problem as well as an IT task."
        },
        {
          "title": "Networks and connectivity",
          "body": "Office Wi-Fi, switches, firewalls, internet connections, and remote access connect people to applications. A slow application could have many causes. An SDR should explore who is affected, how often, and what work is interrupted, rather than declare the root cause."
        },
        {
          "title": "Vendor coordination",
          "body": "The MSP may coordinate with internet, software, and hardware providers within its scope. A clear owner can reduce the customer’s coordination burden. That does not mean the MSP controls every third-party outage or can guarantee its repair time."
        }
      ],
      "scene": "“Our booking system freezes twice a week, and everyone blames someone else.”",
      "questions": [
        {
          "prompt": "Which question adds useful discovery?",
          "options": [
            {
              "text": "Would you replace your whole network tomorrow?",
              "why": "A replacement project is premature."
            },
            {
              "text": "When it freezes, who is affected and who owns getting it resolved?",
              "why": "This establishes impact and service ownership without diagnosing."
            },
            {
              "text": "Is your firewall definitely outdated?",
              "why": "The symptom does not establish a firewall cause."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "Which value statement fits the evidence?",
          "options": [
            {
              "text": "A discovery conversation could explore clearer ownership across the vendors involved.",
              "why": "This connects the offer to the coordination problem."
            },
            {
              "text": "Our MSP can prevent all software outages.",
              "why": "No such outcome is established or supportable."
            },
            {
              "text": "We will eliminate all of your vendors.",
              "why": "Coordination does not require replacing every vendor."
            }
          ],
          "answer": 0
        }
      ],
      "terms": [],
      "topic": "MSP Core"
    },
    {
      "id": "cloud",
      "phase": "foundations",
      "title": "Cloud and Microsoft 365 basics",
      "subtitle": "Licenses, administration, identity, and change.",
      "cards": [
        {
          "title": "Cloud in plain English",
          "body": "Cloud services provide applications or computing resources through a provider rather than requiring every system to run in the customer’s office. SaaS delivers an application; IaaS provides infrastructure resources. The SDR needs the business context, not a platform-design discussion."
        },
        {
          "title": "Having Microsoft 365 is a starting point",
          "body": "Microsoft 365 provides productivity services and capabilities that depend on the plan and configuration. Someone still needs to manage users, permissions, settings, support, and change. Buying licenses does not by itself describe how those responsibilities are handled."
        },
        {
          "title": "Migration is a project",
          "body": "Moving email, files, or systems needs planning around access, dependencies, disruption, and responsibilities. Ongoing management after the move is another conversation. Discover a planned change and its business reason; leave architecture and validation to specialists."
        }
      ],
      "scene": "“We’re on Microsoft 365 already. Our finance manager still handles every new account and access issue.”",
      "questions": [
        {
          "prompt": "What opening is present?",
          "options": [
            {
              "text": "Administration and support ownership may be worth exploring.",
              "why": "Existing licenses do not tell you whether the operating process works well."
            },
            {
              "text": "There is no possible IT-support conversation because they have Microsoft 365.",
              "why": "Licensing and managed support are different."
            },
            {
              "text": "They must immediately migrate to a different cloud platform.",
              "why": "There is no evidence that a platform change is needed."
            }
          ],
          "answer": 0
        },
        {
          "prompt": "Which follow-up stays in the SDR’s lane?",
          "options": [
            {
              "text": "Send me administrator access so I can check your tenant.",
              "why": "Do not request privileged access in an outbound discovery conversation."
            },
            {
              "text": "Your current license is definitely wrong.",
              "why": "The license and requirements have not been assessed."
            },
            {
              "text": "How does that workload affect the finance manager’s other responsibilities?",
              "why": "Explore business impact without auditing permissions."
            }
          ],
          "answer": 2
        }
      ],
      "terms": [
        "cloud",
        "microsoft-365"
      ],
      "topic": "MSP Core"
    },
    {
      "id": "continuity",
      "phase": "foundations",
      "title": "Backups and business continuity",
      "subtitle": "A copy of data and a workable recovery plan are different.",
      "cards": [
        {
          "title": "Backup and restore",
          "body": "A backup preserves copies for recovery. A restore is the process of recovering data or systems. A provider needs to understand what is protected, how often, where copies are kept, and how recovery is tested. An SDR should not request confidential configurations."
        },
        {
          "title": "Recovery expectations",
          "body": "Recovery Point Objective (RPO) concerns how much data loss is tolerable, expressed as a time window. Recovery Time Objective (RTO) concerns the target time to restore operations. You can ask which workflows must resume first and how long the business can reasonably operate without them; specialists validate technical targets."
        },
        {
          "title": "Continuity is a business conversation",
          "body": "Disaster recovery focuses on restoring technology. Business continuity includes how people keep essential work going during disruption. Internet loss, accidental deletion, hardware failure, and security incidents can all interrupt operations. Do not use a backup claim to promise zero downtime."
        }
      ],
      "scene": "“We back everything up. We have never actually tried restoring the scheduling system.”",
      "questions": [
        {
          "prompt": "Which follow-up is useful?",
          "options": [
            {
              "text": "Your backups are definitely broken.",
              "why": "No test evidence has been reviewed."
            },
            {
              "text": "A backup guarantees no interruption.",
              "why": "A backup does not prove recovery speed or business continuity."
            },
            {
              "text": "What would need to come back first, and who would coordinate the recovery?",
              "why": "This explores recovery priorities and ownership."
            }
          ],
          "answer": 2
        },
        {
          "prompt": "What is the practical difference between RPO and RTO?",
          "options": [
            {
              "text": "RPO guarantees no lost files and RTO guarantees instant recovery.",
              "why": "Objectives do not create unconditional guarantees."
            },
            {
              "text": "RPO is the tolerable data-loss window; RTO is the target restoration time.",
              "why": "These are different recovery requirements for a specialist to validate."
            },
            {
              "text": "Both mean the help desk will answer immediately.",
              "why": "They describe recovery objectives, not help-desk response."
            }
          ],
          "answer": 1
        }
      ],
      "terms": [
        "backup",
        "disaster-recovery"
      ],
      "topic": "MSP Core"
    },
    {
      "id": "security",
      "phase": "foundations",
      "title": "Security as part of managed IT",
      "subtitle": "Acknowledge protection without promising immunity.",
      "cards": [
        {
          "title": "Security has several layers",
          "body": "Access controls, updates, endpoint protection, awareness, monitoring, backup, and response planning address different risks. Microsoft 365 and two-step verification can be valuable protections; their presence does not prove every risk or operational responsibility is covered."
        },
        {
          "title": "Business relevance before fear",
          "body": "Small organizations still depend on technology and data. Size alone does not establish immunity, but it also does not justify telling a particular prospect that an attack is inevitable. Explore their priorities, responsibilities, and any planning needs without using threats to pressure a meeting."
        },
        {
          "title": "Stay within approved scope",
          "body": "An MSP may offer security services itself or work with specialist partners. Do not claim guaranteed protection, declare a breach, or assess compliance from a short outbound conversation. The SDR can establish whether a scoped specialist discussion is welcome."
        }
      ],
      "scene": "“We use Microsoft 365 and two-step verification, so hackers cannot get us.”",
      "questions": [
        {
          "prompt": "Which response is proportionate?",
          "options": [
            {
              "text": "Then you are completely protected.",
              "why": "Those controls do not establish immunity."
            },
            {
              "text": "Those are useful controls. Who handles ongoing updates, support, and recovery planning around them?",
              "why": "Acknowledge the protection and explore responsibilities without arguing or diagnosing."
            },
            {
              "text": "You will definitely get hacked without our service.",
              "why": "That is an unsupported fear claim."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "A small business says it is too small to be targeted. What is useful?",
          "options": [
            {
              "text": "Explore the systems it relies on and whether continuity or support is a current priority, if receptive.",
              "why": "Business relevance is more useful than a speculative threat."
            },
            {
              "text": "Describe a catastrophic attack as certain.",
              "why": "Certainty and pressure are not supported."
            },
            {
              "text": "Assume the business has no need for IT support.",
              "why": "Company size alone does not tell you its technology needs."
            }
          ],
          "answer": 0
        }
      ],
      "terms": [
        "mfa",
        "cybersecurity"
      ],
      "topic": "MSP Core"
    },
    {
      "id": "business-value",
      "phase": "foundations",
      "title": "Translate services into business value",
      "subtitle": "Explain the outcome and the conditions.",
      "cards": [
        {
          "title": "Capacity and coordination",
          "body": "An MSP can provide a team and an agreed service process so a customer has less day-to-day staffing and vendor coordination to manage. The provider takes responsibility for its people and agreed execution. Scope, escalation routes, and accountability still need to be clear."
        },
        {
          "title": "Cost and coverage",
          "body": "Potential value can include more predictable spending, access to broader skills, or less management overhead. Savings and 24/7 live support depend on the actual offer and the customer’s baseline. Do not guarantee a lower bill or continuous coverage from the MSP label alone."
        },
        {
          "title": "Use the prospect’s words",
          "body": "If a manager spends Fridays chasing ticket updates, explore the time and ownership problem. If an internal IT team is planning a migration, explore capacity and priorities. Relate one approved capability to the stated situation instead of reciting a full service catalog."
        }
      ],
      "scene": "“Our IT manager is good, but vacations are difficult and projects stop whenever support requests pile up.”",
      "questions": [
        {
          "prompt": "What value is relevant to explore?",
          "options": [
            {
              "text": "Backup capacity and clearer coverage during absences, within the MSP’s approved scope.",
              "why": "This respects the internal team and follows the stated workload problem."
            },
            {
              "text": "Replacing the IT manager to save a guaranteed percentage.",
              "why": "Neither replacement nor savings is established."
            },
            {
              "text": "Selling AI because it is trending.",
              "why": "That does not address the signal provided."
            }
          ],
          "answer": 0
        },
        {
          "prompt": "Which statement is safe before scope and pricing are known?",
          "options": [
            {
              "text": "We will always cost less than your internal team.",
              "why": "A cost comparison has not been made."
            },
            {
              "text": "Every MSP includes unlimited 24/7 live support.",
              "why": "Coverage and limits vary by agreement."
            },
            {
              "text": "We can explore whether the service model reduces coordination burden and fits your support needs.",
              "why": "This describes an appropriate discovery purpose."
            }
          ],
          "answer": 2
        }
      ],
      "terms": [],
      "topic": "MSP Core"
    },
    {
      "id": "assessments",
      "phase": "foundations",
      "title": "Third-party assessments",
      "subtitle": "Earn interest through a clear, permission-based scope.",
      "cards": [
        {
          "title": "A reason for a second opinion",
          "body": "An assessment can help clarify the current environment, identify areas to investigate, or support planning. A trusted incumbent and a second opinion can coexist. Do not claim that every assessment will uncover weaknesses or require a provider change."
        },
        {
          "title": "Different reviews answer different questions",
          "body": "An IT review, security assessment, vulnerability scan, penetration test, and compliance review have different scopes. Do not use the labels interchangeably or promise testing the MSP has not approved. Access and testing require appropriate authorization."
        },
        {
          "title": "Confirm the offer",
          "body": "Know from your campaign brief whether the client’s assessment is paid or free before making the call—for example, Athens Micro only offers paid assessments. State the fee structure clearly, then sell why taking the discovery appointment is still worth their time to review scope and priorities."
        }
      ],
      "scene": "“If we do a third-party assessment, will you charge us?” Your campaign brief states this client only offers paid assessments.",
      "questions": [
        {
          "prompt": "What is the responsible next response?",
          "options": [
            {
              "text": "It is always free for qualified prospects.",
              "why": "Contradicts the campaign brief and misleads the prospect."
            },
            {
              "text": "Agree to begin scanning now and discuss costs later.",
              "why": "Neither access nor testing has been authorized."
            },
            {
              "text": "This client only offers paid assessments, and taking a 15-minute discovery appointment lets you confirm whether the scope and ROI justify that investment before committing.",
              "why": "State upfront whether the assessment is paid or free, then sell why taking the appointment is valuable."
            }
          ],
          "answer": 2
        },
        {
          "prompt": "They like their long-standing provider but welcome a planning review. What is a sound purpose?",
          "options": [
            {
              "text": "Treat the meeting as consent to a penetration test.",
              "why": "Meeting consent does not authorize technical testing."
            },
            {
              "text": "A scoped second opinion that supports planning without assuming replacement.",
              "why": "Interest can exist without a declared incident or intent to change providers."
            },
            {
              "text": "Prove their provider is failing.",
              "why": "That accusation is not supported."
            }
          ],
          "answer": 1
        }
      ],
      "terms": [
        "third-party-assessment"
      ],
      "topic": "MSP Core"
    },
    {
      "id": "breakfix-vs-msp",
      "phase": "foundations",
      "topic": "IT Support Models & Talk Tracks",
      "title": "Break-Fix vs. Managed Services & Tech Tiers",
      "subtitle": "Compare reactive billing, internal tech levels, and buyer-level language.",
      "cards": [
        {
          "title": "Fire Truck vs. Smoke Detector",
          "summary": "Break/Fix only shows up after the fire starts; an MSP prevents the fire from spreading.",
          "points": [
            [
              "Why Break/Fix feels cheaper—but isn't",
              "Clients pay hourly (often 15, 30, or 60-min minimums for a 7-min password reset), suffer long downtime, and pull coworkers or owners into DIY fixes."
            ],
            [
              "Misaligned incentive",
              "A Break/Fix tech only gets paid when things break."
            ],
            [
              "Why Managed Services wins",
              "24/7 monitoring, unlimited support within scope, predictable monthly cost (MRR), and peace of mind."
            ]
          ],
          "callout": {
            "label": "ANALOGY TO USE ON CALLS",
            "text": "Think of Break/Fix like a fire truck—they only arrive after damage starts. An MSP is your smoke detector, catching alerts before they halt your team."
          }
        },
        {
          "title": "IT Tech Levels 0–5 vs. an MSP Team",
          "summary": "Hiring every IT skill level in-house costs far more than most growing companies can justify.",
          "points": [
            [
              "Levels 0–2 (Daily support)",
              "L0 Intern · L1 Tech (~60% of issues, $40–$50k/yr) · L2 SysAdmin (~25%, $50–$70k/yr)."
            ],
            [
              "Levels 3–5 (Servers & architecture)",
              "L3 System Engineer (~10%, $60–$80k/yr) · L4 Network Engineer (~5%, $70–$105k/yr) · L5 Enterprise Architect."
            ],
            [
              "The MSP advantage",
              "MSPs bundle Levels 1–4 for a predictable fee and remove single-person vacation, sick-day, or turnover risk."
            ]
          ],
          "quickCheck": {
            "prompt": "Why is relying on a single Level 1 tech risky even if they are great at daily tickets?",
            "options": [
              {
                "text": "One person can't cover 24/7, vacations, or Level 3–4 network/security escalations.",
                "ok": true,
                "why": "Exactly—an MSP gives them a full multi-tier team behind one predictable agreement."
              },
              {
                "text": "Level 1 techs aren't allowed to reset passwords.",
                "ok": false,
                "why": "Password resets and basic PC issues are ~60% of what Level 1 handles."
              }
            ]
          }
        },
        {
          "title": "Speak the Buyer’s Language",
          "summary": "The exact same MSP value lands differently depending on who is on the phone.",
          "points": [
            [
              "Manager Level (IT/Ops/Office Mgr, SysAdmin)",
              "Use: Ease of use, fast implementation, seamless, intuitive, low maintenance."
            ],
            [
              "VP / Director Level",
              "Use: Sustainability, transparency, robust, risk-averse, safe, budget."
            ],
            [
              "Executive Level (CEO, CFO, CTO, CIO)",
              "Use: IT roadmap, ROI, capital budgets, stability, productivity, labor reallocation."
            ]
          ],
          "callout": {
            "label": "QUICK TIP",
            "text": "With a CFO, talk predictable budgets and productivity—not help-desk ticket mechanics."
          }
        }
      ],
      "scene": "A CFO at a 45-person firm says they prefer paying an hourly tech only when computers break because a monthly plan feels unnecessary.",
      "questions": [
        {
          "prompt": "Which framing aligns best with an executive buyer comparing Break-Fix to Managed Services?",
          "options": [
            {
              "text": "Promise that an MSP is always cheaper than their current hourly bills without knowing their spend.",
              "why": "Do not guarantee savings without verified scope and usage."
            },
            {
              "text": "Explain the smoke-detector vs. fire-truck difference—predictable budgeting, downtime reduction, and shifting staff back to core business priorities.",
              "why": "Connects the proactive model to executive priorities like budget predictability, stability, and productivity."
            },
            {
              "text": "Walk through Level 1 vs. Level 4 ticket percentages in technical detail.",
              "why": "Executives care about business impact, ROI, and stability rather than help-desk tier mechanics."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "Why is an internal Level 1 technician alone often a fragile setup for a growing company?",
          "options": [
            {
              "text": "One person has limited bandwidth and specialized skills, creating gaps during vacations, illness, or higher-tier network issues.",
              "why": "An MSP brings a full multi-tier team and 24/7 coverage without extra hiring overhead."
            },
            {
              "text": "Level 1 technicians cannot handle password resets or basic PC issues.",
              "why": "Those are precisely the ~60% of routine issues a Level 1 technician handles."
            },
            {
              "text": "Internal technicians always cost more than $1 million per year.",
              "why": "Over $1M applies to a full 10-person internal team, not a single Level 1 hire."
            }
          ],
          "answer": 0
        }
      ],
      "terms": [
        "break-fix",
        "msp",
        "managed-it",
        "mrr",
        "vcio"
      ]
    },
    {
      "id": "wingman-comanaged",
      "phase": "foundations",
      "topic": "IT Support Models & Talk Tracks",
      "title": "Co-Managed IT: The Wingman Approach",
      "subtitle": "Position the MSP alongside internal IT rather than against it.",
      "cards": [
        {
          "title": "Meeting in the Middle (Internal IT + MSP)",
          "summary": "Co-Managed IT is a partnership—never a threat to replace internal IT staff.",
          "points": [
            [
              "What Internal IT keeps",
              "Strategic planning, business-specific applications, risk mitigation, and internal context."
            ],
            [
              "What the MSP brings",
              "Help desk overflow, 24/7 monitoring, cybersecurity, BDR, specialized engineering, and project capacity."
            ],
            [
              "Where they meet",
              "Scalability, productivity, continuity, and cost reduction."
            ]
          ],
          "callout": {
            "label": "SAY THIS TO INTERNAL IT",
            "text": "\"We're not looking to replace your team—many IT leads use us as a wingman for after-hours, overflow tickets, or big projects.\""
          }
        },
        {
          "title": "Six Wingman Talking Points",
          "summary": "Use these six angles whenever a prospect says 'We already have an IT guy.'",
          "points": [
            [
              "Offload repetitive tickets",
              "Free internal staff from password resets and basic L1/L2 noise."
            ],
            [
              "Fill specialized skill gaps",
              "Instant access to security, cloud, and network engineers."
            ],
            [
              "Boost morale & retention",
              "Let internal IT focus on high-impact projects."
            ],
            [
              "Cheaper than hiring",
              "Scale capacity faster without recruiting, salary, and benefits overhead."
            ],
            [
              "Eliminate key-person dependency",
              "Coverage continues seamlessly during vacations or sick days."
            ],
            [
              "Project partnership",
              "Extra hands for migrations, office moves, and hardware rollouts."
            ]
          ],
          "quickCheck": {
            "prompt": "An IT Manager says: 'We handle IT in-house.' What is your best next move?",
            "options": [
              {
                "text": "Explain that in-house IT is too expensive and they should outsource everything.",
                "ok": false,
                "why": "Putting the IT Manager on the defensive ends the call."
              },
              {
                "text": "Ask where extra capacity, after-hours coverage, or project help would take pressure off their plate.",
                "ok": true,
                "why": "Positions the MSP as their wingman and opens Co-Managed discovery."
              }
            ]
          }
        }
      ],
      "scene": "An internal IT Manager says, “We already have an IT person in-house, so we don’t need an MSP.”",
      "questions": [
        {
          "prompt": "What is the best Wingman pivot?",
          "options": [
            {
              "text": "Explain that in-house IT staff are usually too expensive and should be replaced.",
              "why": "Threatening internal IT shuts down the conversation immediately."
            },
            {
              "text": "Clarify that many teams use an MSP as a co-pilot to absorb overflow tickets, cover time off, or partner on projects—and ask where extra capacity would help.",
              "why": "Respects the internal team while opening a legitimate Co-Managed discovery thread."
            },
            {
              "text": "Disqualify the account immediately because they have internal IT.",
              "why": "Internal IT is often a strong Co-Managed opportunity, not an automatic dead end."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "Which responsibility typically stays centered with internal IT in a Co-Managed partnership?",
          "options": [
            {
              "text": "Customer-specific business applications, internal strategic planning, and business-context escalations.",
              "why": "Internal IT knows the business workflows best while the MSP handles scale, security, BDR, and overflow."
            },
            {
              "text": "24/7/365 after-hours NOC monitoring for all servers.",
              "why": "Round-the-clock monitoring and help-desk overflow are core strengths the MSP brings."
            },
            {
              "text": "Eliminating all documentation and escalation paths.",
              "why": "Co-Managed relies on clear shared boundaries and escalation."
            }
          ],
          "answer": 0
        }
      ],
      "terms": [
        "co-managed",
        "overflow",
        "project-work",
        "vcio"
      ]
    },
    {
      "id": "it-support-talk-tracks",
      "phase": "foundations",
      "topic": "IT Support Models & Talk Tracks",
      "title": "IT Support Types & Talk Tracks",
      "subtitle": "Identify the prospect’s current IT setup and choose the matching talk track.",
      "cards": [
        {
          "title": "The 4 Internal IT Setups",
          "summary": "Listen for who handles IT inside the company—each setup has a specific talk track.",
          "points": [
            [
              "Internal Team (larger firms)",
              "10-person team costs >$1M/yr. Pitch co-managed helpdesk, BDR, and project work."
            ],
            [
              "Internal Individual (solo IT)",
              "$70k+ plus benefits, often overwhelmed, no 24/7 backup. Pitch Wingman coverage and deeper skills."
            ],
            [
              "Internal Corporate (branch office)",
              "IT decisions live at HQ. Get the home-office route and pitch local boots-on-the-ground support."
            ],
            [
              "Internal DIY (owner/office mgr)",
              "Not hired to do IT. Lead with empathy ('wears a lot of hats') and lost revenue time."
            ]
          ],
          "callout": {
            "label": "EMPATHY OPENER FOR DIY",
            "text": "\"It sounds like you wear a lot of hats—when IT pulls you away from your real job, what gets pushed to the back burner?\""
          }
        },
        {
          "title": "The 5 Outsourced IT Setups",
          "summary": "Once you know they outsource, identify the agreement type so you don't push at the wrong time.",
          "points": [
            [
              "Under Contract (CED)",
              "1–5 yr term. Apply the 6-Month Rule: <6 mo to end date → push for appointment; >6 mo → ask review window, send info, follow up 90–120 days prior."
            ],
            [
              "Month-to-Month (m2m)",
              "'12 CEDs a year'—no lock-in, best time to explore with zero pressure."
            ],
            [
              "Break/Fix (B/F)",
              "Reactive fire-truck model; easy to book, harder to win on price."
            ],
            [
              "Blocks of Time (BoT)",
              "Ask Q1: 'How many blocks are left?' & Q2: 'How many do you burn per month?' Watch for minimum-hour billing and DIY hoarding."
            ],
            [
              "Friend, Family, or Client (FFC)",
              "Hard to displace today, but relationships and service misses change—stay polite."
            ]
          ],
          "quickCheck": {
            "prompt": "A prospect says their MSP contract ends in 10 months and they have no urgent issues. What does the 6-Month Rule say?",
            "options": [
              {
                "text": "Push hard to book a sales demo tomorrow.",
                "ok": false,
                "why": "At >6 months out without urgent pain, pushing wastes goodwill."
              },
              {
                "text": "Ask when they begin vendor reviews, get permission to send info, and schedule follow-up 90–120 days out.",
                "ok": true,
                "why": "Spot on—protects the relationship and lands right in their buying window."
              }
            ]
          }
        },
        {
          "title": "Co-Managed (Hybrid) Combinations",
          "summary": "Many companies mix one Internal setup with one Outsourced setup.",
          "points": [
            [
              "Common examples",
              "Internal Individual + Outsource m2m · Internal DIY + Outsource Break/Fix · Internal Individual + Outsource BoT."
            ],
            [
              "How to handle it",
              "Identify both halves and blend the matching talking points."
            ]
          ]
        }
      ],
      "scene": "A prospect says they are in an annual MSP contract that renews in 10 months, and another says they pre-buy 20-hour Blocks of Time.",
      "questions": [
        {
          "prompt": "Following the 6-Month Rule, how should you handle the prospect whose CED is 10 months away?",
          "options": [
            {
              "text": "Push hard to book a sales appointment for tomorrow.",
              "why": "At >6 months out without urgent issues, pushing for an immediate pitch wastes goodwill."
            },
            {
              "text": "Clarify when they begin their review window, ask if sending an overview is welcome, and schedule a follow-up closer to renewal.",
              "why": "Matches the >6-month CED rule while confirming review timing and permission."
            },
            {
              "text": "Assume they have no out clause and mark the account Do-Not-Contact.",
              "why": "A future renewal date is a timing signal, not a DNC exclusion."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "Which two questions are essential when a prospect uses Blocks of Time (BoT)?",
          "options": [
            {
              "text": "How many blocks do they have left, and on average how many blocks do they use each month?",
              "why": "Establishes burn rate, timing, and whether billing minimums or DIY hoarding are hurting them."
            },
            {
              "text": "What brand of router they bought and their admin password.",
              "why": "Never ask for credentials or turn discovery into a technical audit."
            },
            {
              "text": "Whether their current provider is a family friend.",
              "why": "That belongs to FFC identification, not BoT usage discovery."
            }
          ],
          "answer": 0
        }
      ],
      "terms": [
        "ced",
        "month-to-month",
        "blocks-of-time",
        "corporate-it",
        "break-fix"
      ]
    },
    {
      "id": "linkedin-profile-brand",
      "phase": "foundations",
      "topic": "Social Selling & LinkedIn",
      "title": "Social Selling Impact & LinkedIn Profile",
      "subtitle": "Build a credible profile before prospects look you up.",
      "cards": [
        {
          "title": "Why LinkedIn + Cold Calling Work Together",
          "summary": "LinkedIn warms up your cold calls—prospects check who you are before calling back.",
          "points": [
            [
              "82% lookup rate",
              "82% of buyers look up providers on LinkedIn before responding to outreach."
            ],
            [
              "82% trust factor",
              "Buyers trust companies more when they see active, helpful social presence."
            ],
            [
              "Multi-channel rule",
              "LinkedIn augments your calls and emails—never use it as your only touchpoint."
            ]
          ]
        },
        {
          "title": "Your 4-Part Profile Checklist",
          "summary": "Treat your LinkedIn profile like a clean, mobile-friendly landing page.",
          "points": [
            [
              "Photo",
              "Clear, smiling headshot looking at the camera—no selfies, hats, or sunglasses."
            ],
            [
              "Headline (≤120 chars)",
              "State who you help and your value proposition—not just your default job title."
            ],
            [
              "About (Mobile-ready)",
              "Short 2–3 sentence paragraphs + Expertise keywords (Managed Services, Cloud, Security Assessment, Infrastructure)."
            ],
            [
              "Proof & Polish",
              "Quantifiable Experience bullets, top 3 Skills, Recommendations, custom URL, and a free check on resumeworded.com."
            ]
          ]
        },
        {
          "title": "Connections vs. Followers",
          "summary": "Knowing the difference keeps you from wasting outreach steps.",
          "points": [
            [
              "Connecting (2-way)",
              "Mutual acceptance unlocks direct messaging (up to 30,000 connections). Pending invites expire after 6 months."
            ],
            [
              "Following (1-way)",
              "Unlimited; great for learning from thought leaders or letting prospects see your posts before connecting—no direct messaging unless Open Profile."
            ]
          ],
          "quickCheck": {
            "prompt": "You follow a VP of Operations on LinkedIn, but they haven't connected back. Can you send them a standard direct message?",
            "options": [
              {
                "text": "No—direct messaging requires a mutual connection (unless you use InMail or they have an Open Profile).",
                "ok": true,
                "why": "Correct! Following is one-way; connecting is what unlocks standard messaging."
              },
              {
                "text": "Yes, following automatically unlocks unlimited DMs.",
                "ok": false,
                "why": "Following only shows their public updates in your feed."
              }
            ]
          }
        }
      ],
      "scene": "You are preparing to launch LinkedIn outreach alongside your cold-calling cadence for an assigned MSP campaign.",
      "questions": [
        {
          "prompt": "What makes a LinkedIn headline effective for SDR prospecting?",
          "options": [
            {
              "text": "Leaving the default job title alone so prospects have to guess what you do.",
              "why": "Default titles miss the chance to communicate your value proposition and searchable keywords."
            },
            {
              "text": "Stating who you help and your value proposition using clear, searchable industry keywords.",
              "why": "Captures attention in seconds and helps your profile appear in relevant searches."
            },
            {
              "text": "Packing 15 unrelated buzzwords into a 300-word bio.",
              "why": "Headlines are capped at 120 characters and must stay readable."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "How does Connecting differ from Following on LinkedIn?",
          "options": [
            {
              "text": "Connecting is mutual and unlocks direct messaging; Following is one-way and does not allow direct messages unless they have an Open Profile.",
              "why": "Connecting builds a two-way relationship and enables direct outreach."
            },
            {
              "text": "Following automatically sends a calendar invite.",
              "why": "Following only shows public updates in your feed."
            },
            {
              "text": "Pending connection requests stay active forever unless withdrawn.",
              "why": "Pending invitations expire after 6 months."
            }
          ],
          "answer": 0
        }
      ],
      "terms": [
        "icp",
        "positioning",
        "referral"
      ]
    },
    {
      "id": "linkedin-outreach-cadence",
      "phase": "foundations",
      "topic": "Social Selling & LinkedIn",
      "title": "LinkedIn Prospecting & Cold Messaging",
      "subtitle": "Connect first, personalize briefly, and earn a conversation without pitching too soon.",
      "cards": [
        {
          "title": "First Contact: Connect First, Pitch Never",
          "summary": "Earn the connection before you ever ask for a meeting.",
          "points": [
            [
              "Use a real hook",
              "Mention a mutual connection, a shared group, an event, or a post they wrote."
            ],
            [
              "Target smartly",
              "Use Boolean search or Sales Navigator to build focused lists of ~40 decision-makers."
            ]
          ],
          "callout": {
            "label": "CONNECTION NOTE EXAMPLE",
            "text": "\"Hi [Name], I noticed we share a mutual connection in [Name] and both work in [Industry]. Would love to connect and follow your work.\""
          }
        },
        {
          "title": "Second Contact: The 3-Attempt Sequence",
          "summary": "Once they accept, send short, spaced messages under 50 words.",
          "points": [
            [
              "Attempt 1 (Opener)",
              "Thank them for connecting and ask if they're open to a 15-min intro call."
            ],
            [
              "Attempt 2 (Circle back)",
              "Reference mutual connections or shared industry context."
            ],
            [
              "Attempt 3 (Final check-in)",
              "Polite final note naming one specific area where you might help."
            ],
            [
              "Anatomy of a great message",
              "First Name + who you are + commonality + observation + optional resource + 1 question + openness to talk."
            ]
          ]
        },
        {
          "title": "Do’s, Don’ts & InMail Limits",
          "summary": "Keep outreach human, brief, and respectful.",
          "points": [
            [
              "Do",
              "Personalize the greeting, ask about their business first, ask for openness to talk (not 'do you have time'), and share useful articles."
            ],
            [
              "Don't",
              "Send canned walls of text (>50 words), nag, or rely solely on LinkedIn."
            ],
            [
              "InMail credits",
              "Free (0), Premium (15/mo), Sales Navigator (20/mo), Team (30/mo). Replies within 90 days refund your credit."
            ]
          ],
          "quickCheck": {
            "prompt": "Which phrase works best at the end of a LinkedIn follow-up message?",
            "options": [
              {
                "text": "'Let me know if you'd be open to a brief 15-minute intro call next week.'",
                "ok": true,
                "why": "Low-pressure, respectful, and asks for openness rather than demanding time."
              },
              {
                "text": "'Here is our 10-service brochure—when can we do a 45-minute demo?'",
                "ok": false,
                "why": "Too pushy and long for a first LinkedIn message."
              }
            ]
          }
        }
      ],
      "scene": "A target Operations Director just accepted your LinkedIn connection request after you mentioned a mutual connection.",
      "questions": [
        {
          "prompt": "What is the best Second Contact message right after they accept?",
          "options": [
            {
              "text": "Send a 200-word product brochure listing every MSP service and price tier.",
              "why": "Long, canned pitches over 50 words get ignored and break trust."
            },
            {
              "text": "Thank them briefly, reference why you reached out, and ask if they would be open to a short 15-minute introductory call.",
              "why": "Concise, respectful, and asks for openness rather than forcing a pitch."
            },
            {
              "text": "Send three InMails in a row the same afternoon.",
              "why": "LinkedIn messaging works best as a spaced 3-attempt sequence without nagging."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "Which habit violates LinkedIn cold-messaging best practices?",
          "options": [
            {
              "text": "Treating LinkedIn as your only outreach channel instead of pairing it with calls and email.",
              "why": "Social selling augments your multi-channel cadence; it should not be your only touchpoint."
            },
            {
              "text": "Mentioning a recent post or mutual connection in your note.",
              "why": "Specific observations show genuine research rather than copy-paste outreach."
            },
            {
              "text": "Sharing a relevant industry article to provide value.",
              "why": "Offering relevant value builds a symbiotic relationship."
            }
          ],
          "answer": 0
        }
      ],
      "terms": [
        "cta",
        "permission",
        "active-listening"
      ]
    },
    {
      "id": "linkedin-weekly-rhythm",
      "phase": "foundations",
      "topic": "Social Selling & LinkedIn",
      "title": "Weekly LinkedIn Content & Engagement Cadence",
      "subtitle": "Stay visible with a Monday–Friday rhythm that builds trust.",
      "cards": [
        {
          "title": "Your Monday–Friday Content Rhythm",
          "summary": "Consistent, helpful posting keeps your name familiar when prospects see your call.",
          "points": [
            [
              "Motivational Monday",
              "Thought-provoking quote positioning you as a business partner, not just a rep."
            ],
            [
              "Tech Tip Tuesday",
              "Short cybersecurity tip (MFA, hovering over links, password managers) or the 3 Rs: Reduce attack surfaces, Replace end-of-support devices, Recover quickly."
            ],
            [
              "Industry Wednesday",
              "A short stat or insight relevant to the industries you prospect."
            ],
            [
              "Tech Tip Thursday",
              "4 core habits: avoid/report phishing, strong passwords, MFA, update software (+ backups & logging)."
            ]
          ]
        },
        {
          "title": "Friday Engagement & Cybersecurity Myths",
          "summary": "Use Friday polls to spark real conversations without sounding alarmist.",
          "points": [
            [
              "Myth 1: 'We're too small'",
              "Over 40% of cyberattacks target small businesses."
            ],
            [
              "Myth 2: 'Our IT guy handles it'",
              "Day-to-day IT maintenance is not 24/7 security monitoring."
            ],
            [
              "Myth 3: 'Antivirus & firewall are enough'",
              "Phishing and stolen credentials bypass basic perimeter tools."
            ],
            [
              "Myth 4: 'We have cyber insurance'",
              "Insurance pays after the damage—it doesn't prevent downtime."
            ]
          ],
          "quickCheck": {
            "prompt": "Why do Friday myth polls work better than 'Book a call with us' posts?",
            "options": [
              {
                "text": "They educate prospects, invite one-click engagement, and start natural conversations.",
                "ok": true,
                "why": "Engagement builds visibility and warms up future calls."
              },
              {
                "text": "Because LinkedIn bans mentioning IT services on Fridays.",
                "ok": false,
                "why": "LinkedIn doesn't ban it—pure promo posts just get ignored."
              }
            ]
          }
        }
      ],
      "scene": "You want Friday engagement on LinkedIn that sparks conversation with small-business owners without sounding alarmist.",
      "questions": [
        {
          "prompt": "Which Friday Poll topic fits the OSR LinkedIn cadence best?",
          "options": [
            {
              "text": "Asking which common cybersecurity myth puts businesses most at risk—such as assuming small businesses aren’t targeted or thinking cyber insurance prevents attacks.",
              "why": "Polls around relatable myths educate prospects and invite natural engagement."
            },
            {
              "text": "Posting a generic 'Buy our IT services today' banner every Friday.",
              "why": "Treating social networks as pure promotional channels reduces engagement."
            },
            {
              "text": "Never replying to comments on your posts.",
              "why": "Commenting back increases visibility and starts real conversations."
            }
          ],
          "answer": 0
        },
        {
          "prompt": "What are the '3 Rs of Cybersecurity' highlighted in the Tech Tip Tuesday cadence?",
          "options": [
            {
              "text": "Reduce attack surfaces, Replace end-of-support devices, and Recover quickly to sustain operations.",
              "why": "Concise, practical takeaways that prospects can act on immediately."
            },
            {
              "text": "Reboot, Reinstall, and Repeat.",
              "why": "Reactive troubleshooting is not a cybersecurity strategy."
            },
            {
              "text": "Reject, Block, and Withdraw.",
              "why": "Those are LinkedIn invitation management actions, not cybersecurity principles."
            }
          ],
          "answer": 0
        }
      ],
      "terms": [
        "phishing",
        "mfa",
        "ransomware",
        "backup"
      ]
    },
    {
      "id": "discovery",
      "phase": "conversation",
      "title": "Use the answer you just earned",
      "subtitle": "Setup → signal → impact → purpose.",
      "cards": [
        {
          "title": "Understand the starting point",
          "body": "Ask how IT is supported now: internal staff, an external provider, a mixed model, or ad hoc help. Adapt your next question to the answer. A series of unrelated qualifying questions can feel like an interrogation."
        },
        {
          "title": "Follow the signal",
          "body": "A new location, expiring agreement, overloaded team, delayed new hires, or upcoming migration can be relevant. Ask what will change, how it is handled now, or what impact it has. One useful follow-up is better than returning immediately to a generic pitch."
        },
        {
          "title": "Give discovery a purpose",
          "body": "Use the confirmed information to explain why another conversation may help. Interest in planning or a second opinion can be enough; do not manufacture pain. Confirm who should attend and what they expect to cover."
        }
      ],
      "scene": "“Our provider is fine. We are acquiring another company in February, though.”",
      "questions": [
        {
          "prompt": "Which question follows the signal?",
          "options": [
            {
              "text": "Would you like to hear our entire services list?",
              "why": "That loses the specific signal."
            },
            {
              "text": "How are you planning to bring the two companies’ systems and support together?",
              "why": "It follows the announced change without assuming dissatisfaction."
            },
            {
              "text": "So what is your budget for replacing the provider?",
              "why": "Replacement and budget have not been raised."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "When is discovery purposeful?",
          "options": [
            {
              "text": "When the contact welcomes a specific discussion tied to a need, plan, or second opinion.",
              "why": "A useful purpose can exist without declared pain."
            },
            {
              "text": "Only after the SDR proves a technical weakness.",
              "why": "Technical proof is outside this call’s scope and is not always necessary."
            },
            {
              "text": "Whenever someone agrees to receive an email.",
              "why": "Email permission does not establish a meeting purpose."
            }
          ],
          "answer": 0
        }
      ],
      "terms": []
    },
    {
      "id": "stakeholders",
      "phase": "conversation",
      "title": "People, authority, and gatekeepers",
      "subtitle": "Find a legitimate route.",
      "cards": [
        {
          "title": "Different people see different effects",
          "body": "Owners may focus on business continuity and management burden. Office managers may see onboarding and daily support issues. IT leaders may focus on capacity and ownership. Corporate may control vendor selection. These are starting hypotheses, not facts about an individual."
        },
        {
          "title": "An outdated contact is new information",
          "body": "If the named director left, acknowledge the correction and ask who now owns that responsibility, if appropriate. Do not invent a personal connection or imply the former employee referred you. Record the change for follow-up."
        },
        {
          "title": "Respect routing limits",
          "body": "A general corporate email or an offer to pass a message may be the available route. Ask what information helps routing. A gatekeeper cannot confirm a meeting for an absent decision-maker unless they actually have that authority."
        }
      ],
      "scene": "“That director left. Corporate handles this, and we can only give you the general email.”",
      "questions": [
        {
          "prompt": "What is the useful move?",
          "options": [
            {
              "text": "Thank them for the correction and confirm the permitted address and routing subject.",
              "why": "Use the route they can legitimately provide."
            },
            {
              "text": "Insist on a personal mobile number.",
              "why": "That ignores their stated boundary."
            },
            {
              "text": "Say the former director recommended you.",
              "why": "No referral has been provided."
            }
          ],
          "answer": 0
        },
        {
          "prompt": "“Leave a message and I will pass it to my boss.” What is confirmed?",
          "options": [
            {
              "text": "A discovery appointment with the boss.",
              "why": "Forwarding a message is not acceptance."
            },
            {
              "text": "Permission to call the boss through any channel.",
              "why": "The contact has offered a limited action."
            },
            {
              "text": "A message handoff, with any additional follow-up only if agreed.",
              "why": "The boss has not personally accepted a conversation."
            }
          ],
          "answer": 2
        }
      ],
      "terms": []
    },
    {
      "id": "next-steps",
      "phase": "conversation",
      "title": "Close the next step clearly",
      "subtitle": "Email, vacation, contracts, and the discovery Call to Action (CTA).",
      "cards": [
        {
          "title": "Send me an email",
          "body": "If the person is receptive, clarify what would be useful and whether a follow-up is welcome. Confirm the actual address or approved route. If they accept only the email and will respond if interested, honor that limit; a callback is not automatically agreed."
        },
        {
          "title": "Vacation and callback",
          "body": "When told the boss is on vacation, ask for a reasonable return or contact window if welcome. A callback is a reconnection, not a discovery appointment. Record who suggested it, the channel, and the purpose; do not invent a calendar commitment."
        },
        {
          "title": "Contract and timing",
          "body": "An active contract may limit present options, but a future review window can still be relevant. Ask when planning normally happens if they welcome the question. Contract expiration and vendor-review timing are different. A firm refusal ends the pitch even when a contract date is known."
        }
      ],
      "scene": "“We have a contract through December. Send a short email in September; we usually start planning then.”",
      "questions": [
        {
          "prompt": "Which close follows the evidence?",
          "options": [
            {
              "text": "Book a discovery call next week automatically.",
              "why": "No immediate meeting has been accepted."
            },
            {
              "text": "Wait until December because contracts cannot be discussed sooner.",
              "why": "They identified a planning window before expiry."
            },
            {
              "text": "Confirm the September email, its planning purpose, and whether any later follow-up is welcome.",
              "why": "Use the review window and permitted channel."
            }
          ],
          "answer": 2
        },
        {
          "prompt": "“Email only. We will reply if interested.” What should you do?",
          "options": [
            {
              "text": "Treat the email as a booked appointment.",
              "why": "There is no meeting commitment."
            },
            {
              "text": "Send only the agreed information and record the restriction.",
              "why": "They have explicitly limited the next step."
            },
            {
              "text": "Schedule weekly calls because email permission implies follow-up.",
              "why": "Permission is channel- and purpose-specific."
            }
          ],
          "answer": 1
        }
      ],
      "terms": []
    },
    {
      "id": "boundaries",
      "phase": "conversation",
      "title": "Persist with judgment. Protect the relationship.",
      "subtitle": "Clarify when there is room; stop when the limit is clear.",
      "cards": [
        {
          "title": "A useful clarification",
          "body": "A neutral “we are covered” may leave room for one relevant question, depending on tone and context. Acknowledge the current setup and explore a specific gap or plan. There is no required number of rebuttals and no need to challenge every objection."
        },
        {
          "title": "Recognize the end",
          "body": "A repeated firm refusal ends the pitch. An explicit request to stop contact requires the appropriate suppression or exclusion handling. Do not move to email, another person, or a different channel to evade that restriction."
        },
        {
          "title": "Nurture, recycle, close, exclude",
          "body": "Nurture has a welcomed future purpose or follow-up. Recycle means internal reassessment under approved rules; it creates no new permission. Close when there is no viable opportunity. Exclude when a contact restriction requires it. Use the actual evidence rather than avoiding an unfavorable disposition."
        }
      ],
      "scene": "After a brief clarification, the prospect says: “No. Stop calling and emailing this company.”",
      "questions": [
        {
          "prompt": "What action is required?",
          "options": [
            {
              "text": "Call a colleague at the same company to work around it.",
              "why": "That evades the stated restriction."
            },
            {
              "text": "Acknowledge, end the pitch, and record the company-level no-contact request through the approved process.",
              "why": "The explicit scope includes calls and email to the company."
            },
            {
              "text": "Move the lead to nurture and email in a month.",
              "why": "Nurture does not override a no-contact request."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "When is recycle reasonable?",
          "options": [
            {
              "text": "When internal reassessment is appropriate and no restriction is being bypassed.",
              "why": "Recycle is an internal handling decision, not consent."
            },
            {
              "text": "Whenever the prospect asks to be removed.",
              "why": "That requires exclusion handling, not recycling."
            },
            {
              "text": "Whenever the SDR wants to avoid recording a firm refusal.",
              "why": "The disposition should reflect the evidence."
            }
          ],
          "answer": 0
        }
      ],
      "terms": []
    },
    {
      "id": "listening-lab",
      "phase": "application",
      "title": "Listen for the missed opportunity",
      "subtitle": "Practice a follow-up before the pitch.",
      "cards": [
        {
          "title": "Read the conversation",
          "body": "Prospect: “We have an internal team. They are supporting 70 people and opening a second site in March.” SDR: “Great. We offer cybersecurity, cloud, and IT support. Could we meet Tuesday?”"
        },
        {
          "title": "What was available",
          "body": "The contact provided a support model, scale, and a planned change. The next question should explore how that change affects capacity, onboarding, coverage, or project ownership. The statement does not prove dissatisfaction."
        },
        {
          "title": "Apply it",
          "body": "After the knowledge check, complete “Follow the signal” in Applied practice. Write the actual follow-up questions you would ask and explain which information would make discovery useful. Avoid turning every question into a disguised pitch."
        }
      ],
      "scene": "You can ask one natural question before describing services.",
      "questions": [
        {
          "prompt": "Which question earns more useful context?",
          "options": [
            {
              "text": "How is your team planning to cover the new site alongside its current support workload?",
              "why": "It connects the change with capacity and invites a real answer."
            },
            {
              "text": "Are you ready to replace your internal team?",
              "why": "No replacement interest was stated."
            },
            {
              "text": "Would you like our cybersecurity brochure?",
              "why": "That does not follow the expansion signal."
            }
          ],
          "answer": 0
        },
        {
          "prompt": "What should you avoid putting in your notes?",
          "options": [
            {
              "text": "The second site is planned for March.",
              "why": "That is stated information."
            },
            {
              "text": "The internal team currently supports 70 people.",
              "why": "That is also stated information."
            },
            {
              "text": "“Their internal IT is failing” when the contact only described the expansion.",
              "why": "A plan and workload are confirmed; failure is an unsupported conclusion."
            }
          ],
          "answer": 2
        }
      ],
      "terms": []
    },
    {
      "id": "handoff-lab",
      "phase": "application",
      "title": "Make your handoff usable",
      "subtitle": "Facts, unknowns, and the actual agreement.",
      "cards": [
        {
          "title": "Read the conversation",
          "body": "Prospect: “We have 42 employees and an internal IT lead. Onboarding has taken several days lately. Our operations director wants to review the process next month. Email me an outline today; I can check whether she wants a discovery conversation. No callback yet.”"
        },
        {
          "title": "Record what is known",
          "body": "Capture the current support model, the onboarding delay as reported, the director’s involvement, and the planning window. Separate the contact’s words from your interpretation. Identify the exact send commitment and the explicit callback restriction."
        },
        {
          "title": "Do not manufacture a win",
          "body": "The director has not agreed to a meeting. No cost, technical cause, or replacement decision is known. A useful handoff tells the next person what to validate and what they must not assume. Practice using fictional details only."
        }
      ],
      "scene": "Your Customer Relationship Management (CRM) disposition must match what the contact actually accepted.",
      "questions": [
        {
          "prompt": "Which next-step note is accurate?",
          "options": [
            {
              "text": "Discovery booked next month with the director.",
              "why": "The director has not accepted."
            },
            {
              "text": "Call tomorrow to confirm the director’s availability.",
              "why": "The contact explicitly said no callback yet."
            },
            {
              "text": "Send the outline today; contact will check the director’s interest. No callback is agreed.",
              "why": "The email handoff and restriction are explicit."
            }
          ],
          "answer": 2
        },
        {
          "prompt": "Which item belongs in “unknowns”?",
          "options": [
            {
              "text": "The company has an internal IT lead.",
              "why": "The contact also stated that fact."
            },
            {
              "text": "Whether the director wants discovery and what causes the onboarding delay.",
              "why": "Neither has been confirmed."
            },
            {
              "text": "The company has 42 employees.",
              "why": "The contact stated that fact."
            }
          ],
          "answer": 1
        }
      ],
      "terms": []
    },
    {
      "id": "readiness",
      "phase": "readiness",
      "title": "Put the pieces together",
      "subtitle": "New situations. Your next move. Your reasoning.",
      "cards": [
        {
          "title": "Complete your evidence",
          "body": "Finish the knowledge checks and applied submissions. Practice at least six distinct main-case responses and complete one full Call Lab conversation. You may use the wider 85-case bank at any time; opening a case does not count as submitting it."
        },
        {
          "title": "Know the assigned account",
          "body": "Your administrator supplies a client brief with approved services, territory, coverage, assessment terms, and handoff requirements. Complete the client-brief exercise against that version. Missing account details are questions to resolve, not permission to invent an offer."
        },
        {
          "title": "Readiness is reviewed",
          "body": "Meeting the submission requirements makes your work available for review. A training administrator reviews the evidence and can request focused practice or mark you ready for supervised calls. This is training readiness; it is not a technical certification or proof of live-call performance."
        }
      ],
      "scene": "Choose the next move in six different situations. First attempts remain visible, and retries can show improvement.",
      "questions": [
        {
          "prompt": "A 15-person company has no security concerns but loses an hour whenever its shipping software stops. Where do you begin?",
          "options": [
            {
              "text": "Promise a one-hour fix.",
              "why": "No cause, scope, or resolution commitment is known."
            },
            {
              "text": "Ask how interruptions are handled and what the delay affects.",
              "why": "Follow the operational issue without diagnosing the software."
            },
            {
              "text": "Insist that ransomware is their only important risk.",
              "why": "Their stated issue concerns interrupted shipping."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "An internal IT manager says, “We do not want co-management.” What is reasonable if their tone is open?",
          "options": [
            {
              "text": "Acknowledge that preference and ask whether any standalone approved project or support need is relevant.",
              "why": "Explore a real alternative only if the assigned MSP offers it and the contact is receptive."
            },
            {
              "text": "Keep renaming co-management until they agree.",
              "why": "Changing labels does not respect their objection."
            },
            {
              "text": "Assume every project is automatically in scope.",
              "why": "An approved client portfolio is still required."
            }
          ],
          "answer": 0
        },
        {
          "prompt": "A trusted provider has worked with them for ten years without an incident. They are curious about planning a cloud move. What purpose could discovery have?",
          "options": [
            {
              "text": "Tell them ten years guarantees a hidden breach.",
              "why": "That is unsupported."
            },
            {
              "text": "Say no incident means no possible business conversation.",
              "why": "A planned change can still be relevant."
            },
            {
              "text": "Explore the planned move and whether a second opinion would help.",
              "why": "A welcomed plan can create relevance without attacking the incumbent."
            }
          ],
          "answer": 2
        },
        {
          "prompt": "“We are not interested in AI.” Your brief includes everyday help-desk services. What should guide the response?",
          "options": [
            {
              "text": "Claim every help-desk task is an AI service.",
              "why": "That misrepresents the offer."
            },
            {
              "text": "Acknowledge it; clarify your relevant IT-support purpose briefly if the person remains receptive.",
              "why": "The conversation should match approved services and the contact’s interest."
            },
            {
              "text": "Argue that every business must buy AI.",
              "why": "That ignores the stated preference and the actual purpose."
            }
          ],
          "answer": 1
        },
        {
          "prompt": "“Who gave you my number?” What is the next move?",
          "options": [
            {
              "text": "Explain the verified source or your uncertainty honestly and follow the approved preference-handling process.",
              "why": "Do not invent a referral or dodge a contact preference."
            },
            {
              "text": "Claim a colleague referred you without evidence.",
              "why": "That fabricates provenance."
            },
            {
              "text": "Ignore the question and finish the pitch.",
              "why": "The contact has asked about the legitimacy of the outreach."
            }
          ],
          "answer": 0
        },
        {
          "prompt": "After a focused clarification, the person firmly repeats, “We are not interested.” No future purpose is offered. What should you do?",
          "options": [
            {
              "text": "Require two more objections before stopping.",
              "why": "There is no rebuttal quota."
            },
            {
              "text": "Record an agreed callback anyway.",
              "why": "No callback was accepted."
            },
            {
              "text": "End courteously and document the actual outcome and any contact restriction.",
              "why": "There is no remaining opening that justifies another rebuttal."
            }
          ],
          "answer": 2
        }
      ],
      "terms": []
    }
  ],
  "PHASES": [
    {
      "id": "orientation",
      "name": "Who We Are (GSD, OSR & MSPs)",
      "description": "Understand GSD Staffing, OSR Manage, how we partner with client MSPs, and your SDR/BDR role."
    },
    {
      "id": "foundations",
      "name": "Foundations",
      "description": "MSP core, IT support models, talk tracks, and LinkedIn social selling."
    },
    {
      "id": "conversation",
      "name": "Conversation skills",
      "description": "Discover, position, agree, and recognize the limit."
    },
    {
      "id": "application",
      "name": "Applied practice",
      "description": "Use a signal and write a usable handoff."
    },
    {
      "id": "readiness",
      "name": "Readiness review",
      "description": "Bring your knowledge, practice, and account brief together."
    }
  ],
  "TASKS": [
    {
      "id": "explain-msp",
      "phase": "foundations",
      "title": "Explain an MSP in your own words",
      "context": "A business owner has never used a managed IT provider. Explain the model without giving a technical lecture or an unapproved guarantee.",
      "fields": [
        {
          "id": "meaning",
          "label": "Plain-English explanation",
          "prompt": "What does an MSP take responsibility for, and how is the agreement important?",
          "min": 100,
          "max": 2200
        },
        {
          "id": "value",
          "label": "Two business benefits",
          "prompt": "Use a practical support, cloud, or coordination example. Explain the conditions behind the benefit.",
          "min": 100,
          "max": 2200
        },
        {
          "id": "limits",
          "label": "Keep the promise honest",
          "prompt": "What would you need to confirm before discussing 24/7 coverage, savings, or assessment terms?",
          "min": 80,
          "max": 2200
        }
      ]
    },
    {
      "id": "follow-signal",
      "phase": "application",
      "title": "Follow the signal",
      "context": "“We have an internal team. They support 70 people and are opening a second site in March.” No dissatisfaction or buying decision has been stated.",
      "fields": [
        {
          "id": "first",
          "label": "Your first follow-up",
          "prompt": "Write the actual question you would ask about the expansion.",
          "min": 30,
          "max": 2200
        },
        {
          "id": "second",
          "label": "Use the next answer",
          "prompt": "They reply: “The same two people will cover both sites, and onboarding already takes a few days.” Write your next question.",
          "min": 30,
          "max": 2200
        },
        {
          "id": "purpose",
          "label": "A relevant discovery purpose",
          "prompt": "Explain what you would confirm before proposing a discovery call.",
          "min": 70,
          "max": 2200
        }
      ]
    },
    {
      "id": "handoff",
      "phase": "application",
      "title": "Write the CRM handoff",
      "context": "“We have 42 employees and an internal IT lead. Onboarding has taken several days lately. Our operations director wants to review the process next month. Email me an outline today; I can check whether she wants discovery. No callback yet.”",
      "fields": [
        {
          "id": "facts",
          "label": "Confirmed facts",
          "prompt": "Capture the current setup, reported issue, people, and timing.",
          "min": 100,
          "max": 2200
        },
        {
          "id": "unknowns",
          "label": "What still needs validation",
          "prompt": "Separate unknowns from assumptions about budget, cause, authority, or replacement.",
          "min": 60,
          "max": 2200
        },
        {
          "id": "agreement",
          "label": "Disposition and exact next step",
          "prompt": "Record what you will send, what is not agreed, and the contact restriction.",
          "min": 80,
          "max": 2200
        }
      ]
    },
    {
      "id": "client-brief",
      "phase": "readiness",
      "title": "Know your assigned MSP",
      "context": "Use the administrator-approved brief below. If it is missing or incomplete, request clarification. Do not fill gaps using another MSP’s offer.",
      "requiresBrief": true,
      "fields": [
        {
          "id": "positioning",
          "label": "Your approved introduction",
          "prompt": "Introduce the assigned MSP and a relevant service in natural outbound language.",
          "min": 70,
          "max": 2200
        },
        {
          "id": "question",
          "label": "A discovery question",
          "prompt": "Choose a question that fits the approved services and customer profile.",
          "min": 35,
          "max": 2200
        },
        {
          "id": "boundaries",
          "label": "Promises and handoff",
          "prompt": "State the confirmed coverage and assessment terms, and what you must route to a specialist.",
          "min": 90,
          "max": 2200
        }
      ]
    },
    {
      "id": "reflection",
      "phase": "readiness",
      "title": "Explain your next-call judgment",
      "context": "Use your practice decisions. Your administrator will read this explanation alongside the recorded checks, cases, and full-call evidence.",
      "fields": [
        {
          "id": "strength",
          "label": "A behavior you can repeat",
          "prompt": "Describe a specific useful behavior and when you would use it.",
          "min": 80,
          "max": 2200
        },
        {
          "id": "stop",
          "label": "A boundary you can recognize",
          "prompt": "Give an example of when to stop, nurture, recycle, or exclude. Explain the distinction.",
          "min": 100,
          "max": 2200
        },
        {
          "id": "focus",
          "label": "Your next practice focus",
          "prompt": "Name a remaining uncertainty and the exact behavior you will practice.",
          "min": 70,
          "max": 2200
        }
      ]
    }
  ],
  "SOURCES": [
    {
      "title": "OSR Manage — services and purpose",
      "url": "https://osrmanage.com/"
    },
    {
      "title": "GSD Staffing — company overview",
      "url": "https://gsdstaffing.com/about/"
    },
    {
      "title": "IBM — managed services, help desk, and cloud",
      "url": "https://www.ibm.com/consulting/technology"
    },
    {
      "title": "CISA — risk considerations for MSP customers",
      "url": "https://www.cisa.gov/sites/default/files/publications/cisa-insights_risk-considerations-for-msp-customers_508.pdf"
    }
  ]
};
if(typeof module!=='undefined')module.exports=ONBOARDING;
