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
          "title": "1. Who OSR Manage and GSD Staffing Are",
          "explain": "Think of OSR and GSD as sister companies that power your role from two different angles. OSR Manage (Osprey Strategic Research) is the sales-management and training engine—they recruit, coach, and build outbound sales systems for IT companies (MSPs). GSD Staffing is your nearshore operations home—connecting U.S. and Canadian businesses with vetted professionals across Latin America working in aligned time zones.",
          "points": [
            [
              "OSR Manage",
              "Provides the sales methodology, training, talk tracks, and coaching accountability."
            ],
            [
              "GSD Staffing",
              "Provides the nearshore talent infrastructure (SDRs, BDRs, support, and ops) in LATAM."
            ]
          ]
        },
        {
          "title": "2. How We Work with Your Client MSP",
          "explain": "Neither OSR nor GSD fixes computers or sells antivirus directly to businesses. Your assigned client MSP is the actual IT service provider. On every call and LinkedIn message, you represent that specific MSP's brand, territory, and approved offer—using OSR's sales process to create qualified opportunities for them.",
          "points": [
            [
              "SDR role",
              "Opens outbound conversations, identifies the prospect's current IT setup, and books qualified discovery calls."
            ],
            [
              "BDR role",
              "Advances new-business opportunities after initial appointments and runs targeted field/account follow-up."
            ]
          ],
          "example": {
            "title": "IN PRACTICE · INTRODUCING YOURSELF ON A CALL",
            "situation": "A receptionist asks: 'Wait, what company are you with?'",
            "bad": "'I'm with GSD Staffing calling on behalf of OSR Manage, and we help MSPs grow sales.'",
            "good": "'I'm calling from [Assigned MSP Name]—we support local businesses with managed IT and cybersecurity, and I'm reaching out to [Contact Name] regarding your IT setup.'",
            "why": "Prospects only care about the local IT provider who would support their business. Keep internal company names behind the scenes."
          },
          "quickCheck": {
            "prompt": "If a prospect asks whether you recruit staff or manage IT networks, what guides your answer?",
            "options": [
              {
                "text": "Your assigned MSP's approved identity and IT offer.",
                "ok": true,
                "why": "Exactly—you represent the client MSP on that campaign."
              },
              {
                "text": "Pitch GSD Staffing's recruiting services instead.",
                "ok": false,
                "why": "GSD Staffing is our internal home, not the MSP offer you're prospecting for."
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
      "terms": [],
      "whyItMatters": "Before dialing a single prospect, you need to know who you work for, who you represent on the phone, and why three different company names exist (GSD, OSR, and your client MSP). Getting this clear prevents awkward intros and keeps your positioning sharp."
    },
    {
      "id": "sdr-role",
      "phase": "orientation",
      "title": "Your Role & How MSP Lab Works",
      "subtitle": "Learn here, practice here, and arrive at live check-ins ready.",
      "cards": [
        {
          "title": "1. What Success Actually Looks Like on a Call",
          "explain": "Your goal is NOT to close a deal on the phone or force someone onto a calendar. Success means listening for a real business opening, identifying their IT setup, and earning the right next step—whether that is a discovery call, a confirmed callback, a corporate routing path, or a polite exit when there is no fit.",
          "example": {
            "title": "IN PRACTICE · WHEN A PROSPECT ASKS FOR PRICE",
            "situation": "Prospect: 'Before we talk, how much do you charge per user?'",
            "bad": "'Usually around $125 per user per month, depending on your servers.'",
            "good": "'Pricing depends on your users, devices, and what you actually want covered—our specialist puts exact numbers together after a quick discovery chat. To see if that's even worth your time, how are you handling IT support right now?'",
            "why": "You stay honest, avoid quoting unapproved numbers, and smoothly pivot back to discovery."
          },
          "quickCheck": {
            "prompt": "A branch office manager says corporate HQ handles all IT decisions and gives you HQ's number. Is that a failed call?",
            "options": [
              {
                "text": "No—confirming the real corporate contact route is a valid, useful next step.",
                "ok": true,
                "why": "Right! You uncovered where authority actually lives instead of pitching the wrong person."
              },
              {
                "text": "Yes—if they didn't book a meeting on the spot, the call failed.",
                "ok": false,
                "why": "Forcing a meeting with someone who has zero authority wastes everyone's time."
              }
            ]
          }
        },
        {
          "title": "2. How to Move Through MSP Lab in Order",
          "explain": "MSP Lab is built to teach and test you directly so you don't need hours of live lectures before making calls. Follow this exact order:",
          "points": [
            [
              "Step 1 · Who We Are & Foundations",
              "Understand OSR/GSD/MSPs, IT support models, talk tracks, and LinkedIn social selling—and pass each check."
            ],
            [
              "Step 2 · Practice Lab (85 Scenarios)",
              "Practice real-world objections, gatekeepers, and discovery moments with instant coaching."
            ],
            [
              "Step 3 · Call Lab (4 Full Calls)",
              "Run complete start-to-finish branching calls before live dialing."
            ],
            [
              "Anytime · Glossary",
              "Use the Glossary as your quick dictionary whenever you see an unfamiliar IT term."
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
      "terms": [],
      "whyItMatters": "New reps often burn out trying to 'win' every call or answer technical pricing questions they aren't supposed to touch. This lesson defines your exact lane and shows you the order to use MSP Lab so your manager check-ins are fast and focused."
    },
    {
      "id": "msp-model",
      "phase": "foundations",
      "title": "What an MSP actually does",
      "subtitle": "Understand ongoing IT ownership and service models.",
      "cards": [
        {
          "title": "1. Ongoing Management Under an Agreed Scope",
          "explain": "An MSP (Managed Service Provider) assumes ongoing responsibility for agreed IT functions—such as help desk, 24/7 monitoring, patching, cloud administration, backups, and security—under a defined service agreement. Managed IT does NOT mean unlimited free coverage for every project or hardware purchase.",
          "points": [
            [
              "Proactive core",
              "Continuous monitoring, maintenance, and vendor coordination between incidents."
            ],
            [
              "Scope boundaries",
              "Exact hours, onsite visits, and major projects depend on the client MSP's agreement."
            ]
          ]
        },
        {
          "title": "2. Full Outsourcing vs. Co-Managed IT",
          "explain": "Small businesses often outsource all IT to an MSP. Mid-sized companies with internal IT staff often use Co-Managed IT—sharing help desk overflow, after-hours NOC/SOC, or specialized projects.",
          "example": {
            "title": "IN PRACTICE · EXPLAINING AN MSP WITHOUT OVERPROMISING",
            "situation": "Business owner: 'If we hire an MSP, does that mean every IT problem is 100% covered forever?'",
            "bad": "'Yes, everything is covered 24/7 for one flat price.'",
            "good": "'An MSP handles the ongoing day-to-day support, monitoring, and maintenance you agree to in the plan—and major projects or special hardware are scoped clearly upfront. What systems matter most to your team right now?'",
            "why": "Honest about scope while pivoting smoothly into discovery."
          },
          "quickCheck": {
            "prompt": "Does 'Managed IT' automatically include unlimited hardware and every major migration project?",
            "options": [
              {
                "text": "No—coverage depends on the agreed service scope, hours, and project terms.",
                "ok": true,
                "why": "Exact scope is always defined in the agreement and confirmed by the specialist."
              },
              {
                "text": "Yes, every MSP includes unlimited free hardware.",
                "ok": false,
                "why": "Hardware (like HaaS) and major projects are scoped separately."
              }
            ]
          }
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
      "topic": "MSP Core",
      "whyItMatters": "If you don't know what an MSP actually takes responsibility for—and what stays outside its scope—you risk overpromising on calls or getting stumped when a prospect asks 'So what do you actually do?'"
    },
    {
      "id": "service-map",
      "phase": "foundations",
      "title": "The MSP service map",
      "subtitle": "Look beyond cybersecurity.",
      "cards": [
        {
          "title": "1. The 6 Pillars of an MSP Service Map",
          "explain": "Most MSP offerings group into six practical areas that solve everyday business friction:",
          "points": [
            [
              "1. User Support & Help Desk",
              "Day-to-day ticket resolution, onboarding/offboarding, and escalation paths."
            ],
            [
              "2. Devices & Infrastructure (RMM / NOC)",
              "Monitoring workstations, servers, switches, Wi-Fi, and patching."
            ],
            [
              "3. Cloud & Microsoft 365",
              "Email, Teams/SharePoint, licensing cleanup, and cloud migrations."
            ],
            [
              "4. Backup & Business Continuity (BDR)",
              "Tested backups and disaster recovery plans to resume work fast."
            ],
            [
              "5. Cybersecurity",
              "MFA, endpoint protection (EDR), phishing defense, and security monitoring (SOC)."
            ],
            [
              "6. Advisory & Projects (vCIO)",
              "IT roadmaps, budgeting, and planned upgrades."
            ]
          ]
        },
        {
          "title": "2. Listen for the Symptom, Map to the Service",
          "explain": "You don't need to recite all six pillars on a call. Listen for one pain or change, connect it to the relevant pillar, and ask one focused question.",
          "example": {
            "title": "IN PRACTICE · CONNECTING ONE CLUE TO A SERVICE",
            "situation": "Operations Manager: 'We're hiring 12 people next month and setting up their laptops always takes forever.'",
            "bad": "'We do help desk, cloud, backups, firewalls, and cybersecurity—let's meet!'",
            "good": "'User onboarding can slow down a whole launch. Who coordinates laptop setup and Microsoft 365 access for new hires today?'",
            "why": "Maps their exact clue to User Support & M365 without dumping a full catalog."
          },
          "quickCheck": {
            "prompt": "A prospect says 'We're worried about old software licenses piling up.' Which pillar does that connect to?",
            "options": [
              {
                "text": "Cloud & Microsoft 365 administration / vCIO lifecycle review.",
                "ok": true,
                "why": "License management and M365 governance sit right there."
              },
              {
                "text": "Physical office cabling.",
                "ok": false,
                "why": "Cabling is infrastructure, not cloud licensing."
              }
            ]
          }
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
      "topic": "MSP Core",
      "whyItMatters": "Prospects rarely say 'I need an MSP.' They say 'onboarding new hires takes days' or 'Microsoft 365 is messy.' Mapping what you hear to the 6 core service areas lets you ask smart follow-up questions without lecturing."
    },
    {
      "id": "support-delivery",
      "phase": "foundations",
      "title": "How support gets delivered",
      "subtitle": "Tickets, priority, escalation, and accountability.",
      "cards": [
        {
          "title": "1. Help Desk, Escalation & Onsite vs. Remote",
          "explain": "Good support isn't just answering the phone. Most routine issues (password resets, software glitches) are solved remotely via help desk (Level 1–2), while complex server/network issues escalate to senior engineers (Level 3–4) or require local onsite hands.",
          "points": [
            [
              "Response time vs. Resolution time",
              "Response time is how fast they acknowledge the ticket; resolution time is when work actually resumes."
            ],
            [
              "Coverage hours",
              "Business-hours support is very different from 24/7/365 NOC monitoring."
            ]
          ]
        },
        {
          "title": "2. Spot Delivery Friction Without Attacking",
          "explain": "Ask neutral process questions that let the prospect reveal delays on their own.",
          "example": {
            "title": "IN PRACTICE · PROBING SUPPORT DELIVERY",
            "situation": "Office Manager: 'Yeah, we have an IT guy we call when things break.'",
            "bad": "'So your response times must be terrible.'",
            "good": "'When someone on your team has an urgent issue during a busy morning—or when your tech is out—how long does it usually take before they're back up and running?'",
            "why": "Separates response vs. resolution and exposes coverage gaps naturally."
          },
          "quickCheck": {
            "prompt": "A vendor promises a '15-minute SLA response time.' Does that mean the problem is fixed in 15 minutes?",
            "options": [
              {
                "text": "No—response time is initial acknowledgment/engagement, not guaranteed resolution time.",
                "ok": true,
                "why": "Never confuse initial response with full fix time."
              },
              {
                "text": "Yes, SLA response always guarantees a 15-minute fix.",
                "ok": false,
                "why": "Complex issues take longer to resolve."
              }
            ]
          }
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
      "topic": "MSP Core",
      "whyItMatters": "Every prospect says 'Our support is fine' until you ask how tickets actually get resolved, who covers after hours, or what happens when an issue escalates. Knowing delivery mechanics helps you ask sharper questions."
    },
    {
      "id": "devices-networks",
      "phase": "foundations",
      "title": "Devices, networks, and everyday friction",
      "subtitle": "Recognize the service area without diagnosing.",
      "cards": [
        {
          "title": "1. Endpoints, Networks & RMM in Plain English",
          "explain": "An endpoint is any user device connected to business systems (laptops, desktops, tablets, servers). The network (routers, switches, Wi-Fi access points, firewall, ISP line) connects those endpoints to cloud apps and files. RMM (Remote Monitoring & Management) is the software an MSP uses to watch device health and push patches silently in the background.",
          "points": [
            [
              "Patch management",
              "Keeping OS and apps updated so bugs and security holes don't pile up."
            ],
            [
              "LAN vs. WAN",
              "LAN is inside one office; WAN/VPN connects multiple sites or remote workers."
            ]
          ]
        },
        {
          "title": "2. Don't Diagnose—Explore Business Impact",
          "explain": "Even if a prospect describes slow Wi-Fi or aging servers, never play technician on the phone. Ask how it affects staff and who owns maintaining it.",
          "example": {
            "title": "IN PRACTICE · AGING HARDWARE SIGNAL",
            "situation": "Prospect: 'Our office server is six years old and keeps rebooting.'",
            "bad": "'You need to virtualize that onto a new SAN with 64GB RAM right away.'",
            "good": "'When that server reboots mid-day, how many people get kicked out of their work—and do you already have a replacement plan on your roadmap?'",
            "why": "Explores operational impact and timeline, leaving technical design to the specialist."
          },
          "quickCheck": {
            "prompt": "If a prospect mentions 'slow internet across the warehouse,' should you diagnose whether it's the ISP or an access point?",
            "options": [
              {
                "text": "No—explore how the slowdown impacts operations and route technical diagnosis to a specialist.",
                "ok": true,
                "why": "Stay in your SDR/BDR lane: impact + ownership + next step."
              },
              {
                "text": "Yes—tell them to buy a new router before the discovery call.",
                "ok": false,
                "why": "Never prescribe hardware on a prospecting call."
              }
            ]
          }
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
      "topic": "MSP Core",
      "whyItMatters": "Prospects talk about 'slow Wi-Fi,' 'servers,' and 'new offices.' You don't need to configure a router, but you do need to know what endpoints, networks, and RMM mean so you sound credible."
    },
    {
      "id": "cloud",
      "phase": "foundations",
      "title": "Cloud and Microsoft 365 basics",
      "subtitle": "Licenses, administration, identity, and change.",
      "cards": [
        {
          "title": "1. Cloud Still Needs Administration & Support",
          "explain": "Moving email and files to Microsoft 365 or cloud servers (IaaS) eliminates some physical hardware, but someone still has to manage user accounts, permissions, licensing, MFA, migrations, and backups.",
          "points": [
            [
              "Microsoft 365",
              "Licensing tiers, Teams/SharePoint permissions, and onboarding/offboarding still need active admin."
            ],
            [
              "Cloud migration",
              "Moving workloads to the cloud requires planning, compatibility checks, and downtime control."
            ]
          ]
        },
        {
          "title": "2. Handle the 'Everything Is in the Cloud' Brush-Off",
          "explain": "Acknowledge their setup, then ask who handles user administration, security settings, and licensing cleanup.",
          "example": {
            "title": "IN PRACTICE · 'WE USE MICROSOFT 365, WE'RE GOOD'",
            "situation": "Prospect: 'We moved to Microsoft 365 two years ago, so we don't really have servers to manage.'",
            "bad": "'Actually, Microsoft 365 isn't backed up and you're vulnerable.'",
            "good": "'M365 simplifies a lot. When new staff join, someone leaves, or licenses need adjusting, who administers that day to day?'",
            "why": "Neutral question that uncovers who owns cloud admin and offboarding."
          },
          "quickCheck": {
            "prompt": "A prospect says 'We have Microsoft 365 and 2-step verification.' What does that prove?",
            "options": [
              {
                "text": "Some tools are in place, but support ownership, administration, and wider IT priorities still need context.",
                "ok": true,
                "why": "Tools alone don't tell you who manages them."
              },
              {
                "text": "They have zero IT needs.",
                "ok": false,
                "why": "M365 still requires ongoing user support, security, and backup."
              }
            ]
          }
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
      "topic": "MSP Core",
      "whyItMatters": "Almost every business uses Microsoft 365 or cloud apps, so prospects often think 'We're in the cloud, we don't need IT.' Knowing what cloud still requires prevents dead-end calls."
    },
    {
      "id": "continuity",
      "phase": "foundations",
      "title": "Backups and business continuity",
      "subtitle": "A copy of data and a workable recovery plan are different.",
      "cards": [
        {
          "title": "1. Backup vs. Business Continuity (BDR / BCDR)",
          "explain": "A basic backup copies files (sometimes onto a local NAS drive in the same office). Business Continuity & Disaster Recovery (BDR/BCDR) combines off-site/co-location redundancy with tested restore procedures so the business can keep operating during an outage.",
          "points": [
            [
              "Backup copy",
              "Just having files saved somewhere—useless if never tested or sitting on the same infected network."
            ],
            [
              "Recovery plan",
              "Defines which critical systems must come back first and how long downtime is tolerable."
            ]
          ]
        },
        {
          "title": "2. Ask the Restore Question",
          "explain": "Don't argue about backup software names. Ask what happens if an essential system stops tomorrow.",
          "example": {
            "title": "IN PRACTICE · 'OUR FILES ARE BACKED UP'",
            "situation": "Owner: 'Yeah, we have backups running every night.'",
            "bad": "'Which backup software? You probably need our BDR appliance.'",
            "good": "'Good that you have copies running. If your main server went down tomorrow morning, how long would it take to get the team back to work—and when was the last test restore?'",
            "why": "Separates having a copy from actual recovery speed."
          },
          "quickCheck": {
            "prompt": "Why is a local backup drive sitting next to the server not a complete disaster recovery plan?",
            "options": [
              {
                "text": "Fire, theft, power surges, or ransomware on the local network can wipe out both the server and the local backup.",
                "ok": true,
                "why": "True continuity needs off-site redundancy and tested restores."
              },
              {
                "text": "Because local drives cannot store files.",
                "ok": false,
                "why": "They store files, but lack off-site redundancy and tested continuity."
              }
            ]
          }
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
      "topic": "MSP Core",
      "whyItMatters": "Every business owner says 'We're backed up.' The real question isn't whether copies exist—it's how fast they can recover and keep working if a server fails or ransomware hits."
    },
    {
      "id": "security",
      "phase": "foundations",
      "title": "Security as part of managed IT",
      "subtitle": "Acknowledge protection without promising immunity.",
      "cards": [
        {
          "title": "1. Layered Security in Plain English",
          "explain": "Basic antivirus and a firewall are no longer enough on their own. Modern MSPs layer protection across people, devices, and monitoring:",
          "points": [
            [
              "MFA (Multi-Factor Authentication)",
              "Stops stolen passwords from granting instant access."
            ],
            [
              "EDR & SOC",
              "EDR detects suspicious behavior on laptops/servers; a 24/7 SOC investigates alerts."
            ],
            [
              "Phishing & Ransomware",
              "Deceptive emails that trick staff into handing over logins or encrypting company data."
            ]
          ]
        },
        {
          "title": "2. Educate Without Scare Tactics",
          "explain": "Never tell a prospect 'You're going to get hacked.' Connect security to compliance, cyber insurance requirements, or operational continuity.",
          "example": {
            "title": "IN PRACTICE · 'WE HAVE ANTIVIRUS & CYBER INSURANCE'",
            "situation": "Prospect: 'We already have antivirus and a cyber insurance policy.'",
            "bad": "'That won't save you—you're going to get hit with ransomware.'",
            "good": "'Cyber insurance is smart to have for financial recovery. A lot of carriers now require MFA, EDR, and 24/7 monitoring just to keep coverage valid—who handles those security checks for you today?'",
            "why": "Respects what they have while opening a practical conversation about prevention and policy compliance."
          },
          "quickCheck": {
            "prompt": "What is the key difference between a NOC and a SOC?",
            "options": [
              {
                "text": "NOC monitors network/server uptime and patches; SOC monitors and responds to cybersecurity threats.",
                "ok": true,
                "why": "Clean distinction that shows real MSP fluency."
              },
              {
                "text": "They are two names for the exact same help-desk team.",
                "ok": false,
                "why": "Infrastructure uptime (NOC) and security response (SOC) are separate functions."
              }
            ]
          }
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
      "topic": "MSP Core",
      "whyItMatters": "Cybersecurity is one of the strongest openers for MSPs—especially with rising AI phishing and ransomware. The key is educating without sounding like a fear-mongering salesperson."
    },
    {
      "id": "business-value",
      "phase": "foundations",
      "title": "Translate services into business value",
      "subtitle": "Explain the outcome and the conditions.",
      "cards": [
        {
          "title": "1. Feature → Operational Impact → Business Value",
          "explain": "Whenever you mention an IT service, translate it one step further into what it means for the owner, finance lead, or operations team:",
          "points": [
            [
              "24/7 Monitoring (Feature)",
              "Catches failing drives or alerts overnight → Prevents surprise morning downtime (Value)."
            ],
            [
              "Predictable Monthly Fee (Feature)",
              "Replaces erratic hourly bills → Easier budgeting and cost control (Value)."
            ],
            [
              "Co-Managed Overflow (Feature)",
              "Absorbs L1/L2 tickets → Frees internal IT or managers for strategic growth (Value)."
            ]
          ]
        },
        {
          "title": "2. Keep Claims Grounded",
          "explain": "Connect capabilities to potential benefits without inventing unapproved ROI numbers or guaranteeing 100% immunity.",
          "example": {
            "title": "IN PRACTICE · TRANSLATING VALUE",
            "situation": "Prospect asks: 'Why would we switch from our current setup to a managed service?'",
            "bad": "'We guarantee zero downtime and 40% cost savings in month one.'",
            "good": "'Instead of reacting when staff get stuck and paying surprise hourly bills, you get proactive monitoring and a predictable monthly plan so your team stays focused on their real work.'",
            "why": "Clear, believable value without unapproved guarantees."
          },
          "quickCheck": {
            "prompt": "Which statement is an honest, value-focused positioning line?",
            "options": [
              {
                "text": "'Proactive support helps reduce repeat interruptions and keeps IT costs predictable.'",
                "ok": true,
                "why": "Grounded, clear, and focused on business outcomes."
              },
              {
                "text": "'We guarantee you will never have an IT issue or pay extra again.'",
                "ok": false,
                "why": "Never make absolute guarantees."
              }
            ]
          }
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
      "topic": "MSP Core",
      "whyItMatters": "Prospects don't buy 'RMM agents' or 'patching.' They buy less downtime, predictable budgets, faster onboarding, and peace of mind. This lesson connects technical features to real business outcomes."
    },
    {
      "id": "assessments",
      "phase": "foundations",
      "title": "Third-party assessments",
      "subtitle": "Earn interest through a clear, permission-based scope.",
      "cards": [
        {
          "title": "1. What an Assessment Is (And Isn't)",
          "explain": "A third-party IT network or security risk assessment gives leadership an objective baseline of vulnerabilities, aging hardware, licensing waste, and backup gaps. It is a scoped review—not an automatic contract to switch providers.",
          "points": [
            [
              "Paid vs. Free",
              "Never assume an assessment is free. Always check your assigned MSP's client brief first."
            ],
            [
              "Second opinion",
              "Even satisfied prospects sometimes welcome an outside baseline every 2–3 years."
            ]
          ]
        },
        {
          "title": "2. Handling Assessment Fee & Scope Questions",
          "explain": "If a prospect asks whether the assessment costs anything and your brief doesn't specify, be transparent and offer to confirm exact terms.",
          "example": {
            "title": "IN PRACTICE · 'IS THE ASSESSMENT FREE?'",
            "situation": "Prospect: 'Before I agree to a call, is this security assessment free?'",
            "bad": "'Yes, assessments are always free intro offers.'",
            "good": "'I want to give you the exact answer—our team scopes assessments based on environment size, so let me confirm whether there is a fee for your setup before we schedule anything.'",
            "why": "Protects trust and never invents commercial terms."
          },
          "quickCheck": {
            "prompt": "Your client brief doesn't say whether the third-party assessment is free or paid. A prospect asks. What do you say?",
            "options": [
              {
                "text": "Offer to confirm the exact scope and any fee before they decide.",
                "ok": true,
                "why": "Honest, accurate, and keeps credibility intact."
              },
              {
                "text": "Say it's free so they book the meeting.",
                "ok": false,
                "why": "Promising 'free' when an MSP charges breaks trust immediately."
              }
            ]
          }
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
      "topic": "MSP Core",
      "whyItMatters": "Many MSP campaigns lead with a third-party network or security assessment. Remember Robb's rule: some MSPs offer free assessments and others charge a fee—never guess or promise 'free' unless your approved brief confirms it."
    },
    {
      "id": "breakfix-vs-msp",
      "phase": "foundations",
      "topic": "IT Support Models & Talk Tracks",
      "title": "Break-Fix vs. Managed Services & Tech Tiers",
      "subtitle": "Compare reactive billing, internal tech levels, and buyer-level language.",
      "cards": [
        {
          "title": "1. Fire Truck vs. Smoke Detector (Break/Fix vs. MSP)",
          "explain": "In Break/Fix, the client calls a 'trunk slammer' or hourly tech only after something breaks—often billed in 15-, 30-, or 60-minute minimums even for a 7-minute password reset. Meanwhile, employees waste paid hours trying DIY fixes or sitting idle, and the tech only gets paid when things fail. An MSP is a smoke detector: 24/7 proactive monitoring, predictable monthly spend, and aligned incentives.",
          "example": {
            "title": "IN PRACTICE · REFRAMING 'WE ONLY PAY WHEN IT BREAKS'",
            "situation": "Owner: 'We have a local tech we call when something breaks. Why pay every month?'",
            "bad": "'Because Break/Fix is outdated and your network is going to get hacked.'",
            "good": "'That makes sense if nothing ever slows down. Most owners realize the real invoice isn't the hourly tech bill—it's 10 employees sitting idle waiting for a callback. How much downtime have you run into this year?'",
            "why": "Shifts the conversation from hourly rates to lost productivity without attacking their current tech."
          }
        },
        {
          "title": "2. IT Tech Levels 0–5 & Hiring-Offset Math",
          "explain": "Internal IT spans Level 0 (Intern) through Level 5 (Enterprise Engineer): L1 (~60% of tickets, $40–$50k), L2 (~25%, $50–$70k), L3 (~10%, $60–$80k), L4 (~5%, $70–$105k). Most SMBs can't afford every tier, and one solo tech leaves gaps during vacations or illness (major IT failures put nearly 50% of impacted companies out of business within a year). Even better: if an internal team is hiring another tech, an MSP offsets that salary, commission, and benefits with a predictable monthly fee—freeing budget for servers or projects.",
          "quickCheck": {
            "prompt": "An IT Manager says: 'We're actually in the middle of hiring another person for our team.' What is your best angle?",
            "options": [
              {
                "text": "Position the MSP as a predictable-cost Wingman that can offset that new hire requisition so they can reallocate budget.",
                "ok": true,
                "why": "Exact OSR play: you aren't replacing their team—you're saving them salary/benefits overhead."
              },
              {
                "text": "Tell them to fire their current team and outsource everything.",
                "ok": false,
                "why": "Threatening their jobs shuts the call down immediately."
              }
            ]
          }
        },
        {
          "title": "3. Translate IT Into Their Money Language (The Law Firm Lesson)",
          "explain": "Never pitch the same way to a SysAdmin, an Office Manager, and a CEO/Partner. Manager Level cares about ease of use, fast implementation, and low maintenance. VP/Director Level cares about sustainability, transparency, risk aversion, and budget. Executives care about IT roadmap, ROI, stability, and productivity.",
          "example": {
            "title": "REAL OSR CASE · CLOSING A SEATTLE LAW FIRM",
            "situation": "A law firm's servers kept freezing. Paralegals kept walking away to the break room for coffee until IT remoted in. The Office Administrator loved the MSP proposal, but the senior partners wouldn't sign.",
            "bad": "Repeating technical specs about outdated hardware and server patches to the attorneys.",
            "good": "Sitting down with the partners and framing it in their currency: 'Think about the billable hours walking out the door into the break room every time a paralegal's screen freezes.'",
            "why": "Attorneys understand billable time. Always translate IT downtime into the prospect's specific business metric."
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
      ],
      "whyItMatters": "9 out of 10 prospects you reach already work with an IT provider—many on Break/Fix or hourly blocks. Knowing how to reframe hidden costs and translate IT problems into the buyer's business language (like 'billable time' for a law firm) is what turns a brush-off into a booked meeting."
    },
    {
      "id": "wingman-comanaged",
      "phase": "foundations",
      "topic": "IT Support Models & Talk Tracks",
      "title": "Co-Managed IT: The Wingman Approach",
      "subtitle": "Position the MSP alongside internal IT rather than against it.",
      "cards": [
        {
          "title": "1. The Wingman Approach: Where Internal IT & MSP Meet",
          "explain": "Co-Managed IT means sharing the workload so nobody burns out. Internal IT keeps what they know best—strategic planning, company-specific applications, risk mitigation, and business context. The MSP team plugs in behind them with 24/7 help desk, security monitoring, BDR, specialized engineering, and project muscle. Where they overlap is pure business value: scalability, productivity, efficiency, continuity, and cost reduction.",
          "example": {
            "title": "IN PRACTICE · DISARMING AN INTERNAL IT MANAGER",
            "situation": "IT Manager: 'I handle all the IT here myself, so we don't need an outside provider.'",
            "bad": "'Usually one IT person costs more than an MSP and can't keep up with cybersecurity.'",
            "good": "'That makes sense—you know your environment best. Most solo IT leads we work with aren't looking to be replaced; they use us as a wingman to absorb repetitive help-desk noise or cover vacations and big projects. When you're out for a week, who backs you up?'",
            "why": "You validate their ownership, remove the fear of replacement, and uncover real overflow or coverage gaps."
          }
        },
        {
          "title": "2. Six Wingman Angles to Keep in Your Pocket",
          "explain": "Depending on what the internal IT contact or owner mentions, lean on one of these six benefits:",
          "points": [
            [
              "1. Alleviate stress",
              "Offload repetitive L1/L2 password resets and ticket overflow."
            ],
            [
              "2. Fill skill gaps",
              "Bring in specialists for security, cloud, or complex networks."
            ],
            [
              "3. Boost morale",
              "Free internal staff from boring tickets so they can do strategic work."
            ],
            [
              "4. Cheaper than hiring",
              "Add capacity faster without recruiting, salary, and benefits."
            ],
            [
              "5. Eliminate single-point dependency",
              "Coverage continues during vacations, illness, or turnover."
            ],
            [
              "6. Project partnership",
              "Extra hands for migrations, office moves, and hardware rollouts."
            ]
          ],
          "quickCheck": {
            "prompt": "Why should you never imply an MSP will replace an internal IT person?",
            "options": [
              {
                "text": "Because internal IT is often the influencer or decision-maker—if they feel threatened, they will block the meeting.",
                "ok": true,
                "why": "Exactly. Turn them into an ally by offering wingman support."
              },
              {
                "text": "Because MSPs are legally barred from working with internal IT.",
                "ok": false,
                "why": "Co-Managed partnerships are one of the fastest-growing MSP models."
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
      ],
      "whyItMatters": "When a prospect says 'We already have an IT person,' rookie reps hang up. In reality, solo IT staff and small internal teams are some of our best opportunities—if you know how to position the MSP as their Wingman instead of a threat."
    },
    {
      "id": "it-support-talk-tracks",
      "phase": "foundations",
      "topic": "IT Support Models & Talk Tracks",
      "title": "IT Support Types & Talk Tracks",
      "subtitle": "Identify the prospect’s current IT setup and choose the matching talk track.",
      "cards": [
        {
          "title": "1. The 4 Internal IT Setups (Team, Solo, Corporate, DIY)",
          "explain": "When IT is handled in-house, listen for which of the four setups you have on the line:",
          "points": [
            [
              "Internal Team",
              "Larger firms (10-person team >$1M/yr). Don't try to take over—pitch Wingman helpdesk, BDR, projects, or offsetting a new hire requisition."
            ],
            [
              "Internal Individual",
              "Solo IT person ($70k+ + benefits). Their hair goes up if you sound like you want their job—position as their Wingman for vacations, nights, and overflow."
            ],
            [
              "Internal Corporate",
              "Branch office governed by HQ (e.g., calling Virginia, HQ is in Seattle). Ask if the local branch has any say; if not, don't spin your wheels—pitch local boots-on-the-ground only if they influence decisions."
            ],
            [
              "Internal DIY",
              "Small business (20–25 PCs) where the owner or office manager wears the IT hat. Lead with empathy ('you're juggling a lot of plates') and proactive 'smoke before the fire'—though some owners won't spend until pain hits."
            ]
          ],
          "example": {
            "title": "IN PRACTICE · INTERNAL DIY OPENER",
            "situation": "Owner: 'I'm technical enough, I just handle the computers myself or have a buddy help.'",
            "bad": "'You shouldn't do that yourself—it's super risky.'",
            "good": "'Man, you're juggling a lot of plates! Right now you're stuck being reactive when someone yells about a blue screen. When IT pulls you away from running the company, what gets put on hold?'",
            "why": "Empathy + proactive 'smoke before the fire' without lecturing them."
          }
        },
        {
          "title": "2. The 5 Outsourced IT Setups (And When to Ask About the Out Clause)",
          "explain": "When they already use an outside provider, match your move to their agreement:",
          "points": [
            [
              "Under Contract (CED)",
              "1–5 yr terms (often tied to hardware warranties). Apply the 6-Month Rule: <6 mo left → book an apples-to-apples comparison; >6 mo left → nurture with LinkedIn, newsletter, and quarterly follow-up so you're first in line at month 6. Only ask about a 30/60/90-day out clause IF they share real pain (like slow ticket response)—never if they say 'we're happy.'"
            ],
            [
              "Month-to-Month (m2m)",
              "Like having '12 CEDs a year'—no lock-in, though the MSP can also drop or change terms. Note: happy m2m accounts with a full stack can actually be harder to move than Break/Fix."
            ],
            [
              "Break/Fix (B/F)",
              "Paying a 'trunk slammer' time & materials per incident. Easy to position predictable monthly spend and proactive care."
            ],
            [
              "Blocks of Time (BoT)",
              "Example: paying $2,900 upfront for 20 hours. Ask Q1: 'How many blocks do you have left?' and Q2: 'How many do you burn per month?' A 15-min onsite fix with 1 hr drive each way burns ~2.5 hours!"
            ],
            [
              "Friend, Family, or Client (FFC)",
              "Hardest to displace ('if they bring donuts on Friday, they won't switch'). Stay polite—people retire, move, or relationships change."
            ]
          ],
          "quickCheck": {
            "prompt": "A prospect says: 'We're in a 3-year MSP contract with 18 months left, and honestly we have zero issues with them.' Should you ask what their out clause is?",
            "options": [
              {
                "text": "No—they just told you they're happy. Note the CED, ask when they review vendors, and set a quarterly/6-month nurture.",
                "ok": true,
                "why": "Exactly! An out clause only makes sense when a prospect already expressed dissatisfaction or pain."
              },
              {
                "text": "Yes—always push them to check their 30-day termination clause right away.",
                "ok": false,
                "why": "Pushing an exit clause when there is zero pain sounds pushy and tone-deaf."
              }
            ]
          }
        },
        {
          "title": "3. Co-Managed (Hybrid) & Software Waste Example",
          "explain": "Many businesses combine an internal setup with an outsourced setup (e.g., Internal Individual + Outsource m2m or BoT). Another great MSP value angle is remediating forgotten software/cloud licenses—just like realizing you have 3 streaming subscriptions at home, companies keep paying for 30 Microsoft 365 licenses when only 27 staff remain.",
          "callout": {
            "label": "REAL-WORLD HOOK",
            "text": "\"A lot of teams we talk to end up paying for 30 licenses when only 27 people are still there—an MSP catches and cleans that up automatically.\""
          }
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
      ],
      "whyItMatters": "Around 9 out of 10 companies you call already have an IT setup—either internal staff, an MSP under contract, or an informal arrangement. Identifying which of the 9 setups they use tells you immediately what to ask (and what NOT to ask, like pushing an out clause when they have zero pain)."
    },
    {
      "id": "linkedin-profile-brand",
      "phase": "foundations",
      "topic": "Social Selling & LinkedIn",
      "title": "Social Selling Impact & LinkedIn Profile",
      "subtitle": "Build a credible profile before prospects look you up.",
      "cards": [
        {
          "title": "1. Fix Your Banner, Contact Info & Privacy Settings First",
          "explain": "LinkedIn is not Facebook or Instagram. Keep your profile clean, searchable, and easy to verify:",
          "points": [
            [
              "Banner",
              "Use a clean tech backdrop or your assigned company/OSR logo—never a personal photo with your dog or vacation."
            ],
            [
              "Business Email in Contact Info",
              "Add your actual company email (never Hotmail/personal). If someone tries to connect and LinkedIn asks for your email—or wants to verify you really work for the MSP—they'll walk away if it's missing."
            ],
            [
              "Open connection settings",
              "Check your Privacy settings so new prospects aren't blocked from sending you a connection request or message."
            ],
            [
              "URL & Review",
              "Set a custom profile URL (linkedin.com/in/your-name) and run a free check on resumeworded.com."
            ]
          ]
        },
        {
          "title": "2. Before vs. After: What a Strong MSP Profile Looks Like",
          "explain": "Treat your profile like a mobile-friendly landing page. Compare a weak default profile against a strong MSP sales profile:",
          "example": {
            "title": "PROFILE MAKEOVER · HEADLINE, ABOUT & EXPERIENCE",
            "situation": "Prospect clicks your name after a cold call or connection invite.",
            "bad": "Headline: 'SDR at OSR Manage' | About: (blank) | Experience: 'Making cold calls and booking meetings.'",
            "good": "Headline: 'Helping Growing Businesses Simplify IT, Cloud & Cybersecurity | Business Development at [Assigned MSP]' | About: 'I partner with business owners and operations leaders to keep technology reliable—connecting teams with Managed IT, M365, BDR, and Security guidance. Expertise: Managed Services · Co-Managed IT · Infrastructure · Security Assessments.' | Experience: Quantified outreach (40+ targeted decision-makers weekly) & co-managed IT discovery.",
            "why": "In 5 seconds on a phone screen, the prospect sees who you help, that you're credible, and why talking to you is relevant."
          },
          "mockup": {
            "banner": "OSR MANAGE · MANAGED IT & CYBERSECURITY PARTNER",
            "initials": "DM",
            "name": "Daniel Murphy · 1st",
            "headline": "Helping Growing Businesses Simplify IT, Cloud & Cybersecurity | Business Development at [Assigned MSP]",
            "email": "dmurphy@assignedmsp.com",
            "url": "linkedin.com/in/daniel-murphy-it",
            "about": "I partner with business owners and operations leaders to keep technology reliable—connecting teams with Managed IT, Microsoft 365, BDR, and Security guidance. Expertise: Managed Services · Co-Managed IT · Infrastructure · Security Assessments.",
            "experience": "Business Development · [Assigned MSP] — Partnering with internal IT teams and executives on co-managed support, licensing cleanup, and IT roadmaps."
          }
        },
        {
          "title": "3. Connections vs. Followers & Real-World Posting",
          "explain": "Connecting is mutual and unlocks standard DMs (up to 30,000; pending invites expire after 6 months). Following is one-way and unlimited. Aim to post ~3 times a week mixing company insights (e.g., 'New year, new goals—is your IT ready?' or catching unused software licenses) with human moments (team events, Chamber mixers, or your new-employee spotlight). Keep blurbs short—people don't read walls of text on LinkedIn.",
          "quickCheck": {
            "prompt": "Why should you put your assigned company email in LinkedIn Contact Info instead of a personal Hotmail/Gmail?",
            "options": [
              {
                "text": "It proves you represent the company and prevents prospects from getting blocked if LinkedIn asks for your email to connect.",
                "ok": true,
                "why": "Exactly—if LinkedIn asks for an email to verify a connection and yours isn't there, prospects give up."
              },
              {
                "text": "Because LinkedIn deletes accounts that use personal email.",
                "ok": false,
                "why": "LinkedIn doesn't delete it, but prospects can't verify you or bypass connection blocks."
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
      ],
      "whyItMatters": "Before a prospect returns your call or accepts your invite, 82% check you on LinkedIn. Worse: if your privacy settings block strangers or your business email isn't in Contact Info, prospects and managers literally can't connect with you if LinkedIn asks for your email!"
    },
    {
      "id": "linkedin-outreach-cadence",
      "phase": "foundations",
      "topic": "Social Selling & LinkedIn",
      "title": "LinkedIn Prospecting & Cold Messaging",
      "subtitle": "Connect first, personalize briefly, and earn a conversation without pitching too soon.",
      "cards": [
        {
          "title": "1. First Contact: Connect First, Pitch Never",
          "explain": "Use standard or Boolean search (and Sales Navigator if available) to find ~40 target contacts per list. Your connection request has one job: get accepted. Never pitch a product or ask for a meeting in the invite—give a genuine, brief reason to connect.",
          "example": {
            "title": "IN PRACTICE · CONNECTION REQUEST TEMPLATES",
            "bad": "'Hi John, we are a top MSP offering 24/7 help desk and cybersecurity. Let's jump on a 15-min call!'",
            "good": "'Hi John, I noticed we share a mutual connection in Matthew and both work in the manufacturing space. I'd love to connect and follow your work at XYZ Company.'",
            "why": "Short, personal, zero pressure—it shows you actually looked at their profile."
          }
        },
        {
          "title": "2. Second Contact: The 3-Attempt Sequence (<50 Words)",
          "explain": "Once they accept, run a spaced 3-attempt messaging sequence—each message brief (<50 words), polite, and focused on them rather than a product brochure:",
          "points": [
            [
              "Attempt 1 (Opener)",
              "Thank them for connecting, share a brief observation or commonality, and ask if they're open to a 15-min intro call."
            ],
            [
              "Attempt 2 (Circle back)",
              "Reference your mutual connection or industry context and ask again if they'd be open to a quick chat."
            ],
            [
              "Attempt 3 (Final check-in)",
              "Acknowledge busy schedules, name one specific topic (e.g., IT roadmap or support coverage), and offer a low-pressure exit."
            ]
          ],
          "example": {
            "title": "IN PRACTICE · FIRST MESSAGE AFTER CONNECTING",
            "good": "'Hi John — thanks for connecting! Saw XYZ Company is expanding this year. Would you be open to a brief 15-minute intro call next week to learn about your business and see if our IT team could ever be a helpful resource?'",
            "why": "Under 50 words, personalized observation, and asks for openness to talk—not demanding their calendar."
          }
        },
        {
          "title": "3. Do’s, Don’ts & InMail Credits",
          "explain": "Keep every message human: personalize the greeting/subject line, ask about their business before talking about yours, offer a helpful article when relevant, and never nag. If you use InMail (for non-connections): Free accounts get 0 credits, Premium gets 15/mo, Sales Navigator gets 20/mo, and Team gets 30/mo. You cannot send a second InMail until they reply, and replies within 90 days refund your credit.",
          "quickCheck": {
            "prompt": "Which closing line works best in a cold LinkedIn message?",
            "options": [
              {
                "text": "'Let me know if you'd be open to a quick 15-minute intro call.'",
                "ok": true,
                "why": "Low-pressure and respectful—asks for openness rather than pushing."
              },
              {
                "text": "'Send me your calendar link so I can book a 45-minute demo.'",
                "ok": false,
                "why": "Too aggressive for a cold message before rapport is built."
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
      ],
      "whyItMatters": "Nobody replies to a 200-word copy-paste sales pitch on LinkedIn. If you pitch in the connection request or send walls of text, you get ignored or blocked. Here is the exact 2-step sequence that turns cold connections into real conversations."
    },
    {
      "id": "linkedin-weekly-rhythm",
      "phase": "foundations",
      "topic": "Social Selling & LinkedIn",
      "title": "Weekly LinkedIn Content & Engagement Cadence",
      "subtitle": "Stay visible with a Monday–Friday rhythm that builds trust.",
      "cards": [
        {
          "title": "1. The Monday–Friday Posting Cadence",
          "explain": "Aim to post every other day (or follow the 5-day rhythm below), include real photos of people or your team, and always reply to comments to boost visibility:",
          "points": [
            [
              "Motivational Monday",
              "A thought-provoking quote that positions you as a business partner, not just an IT rep."
            ],
            [
              "Tech Tip Tuesday",
              "One practical cybersecurity tip (turn on MFA, hover over phishing links, use a password manager) or the 3 Rs of Cybersecurity: Reduce attack surfaces, Replace end-of-support devices, Recover quickly."
            ],
            [
              "Industry Wednesday",
              "A short statistic or insight tied to a specific industry you prospect."
            ],
            [
              "Tech Tip Thursday",
              "Four core habits everyone should take: avoid/report phishing, strong passwords, MFA, and update software (+ backups, encryption, and logging)."
            ]
          ]
        },
        {
          "title": "2. Friday Engagement Polls (Busting Cybersecurity Myths)",
          "explain": "End the week with a one-click LinkedIn Poll that educates small-business owners and invites comments without fear-mongering:",
          "points": [
            [
              "Myth 1: 'We're too small to be targeted'",
              "Reality: Over 40% of cyberattacks hit small businesses."
            ],
            [
              "Myth 2: 'Our IT guy handles everything'",
              "Reality: Day-to-day IT maintenance is not 24/7 security monitoring."
            ],
            [
              "Myth 3: 'Antivirus & firewalls are enough'",
              "Reality: Phishing and stolen credentials bypass basic perimeter tools."
            ],
            [
              "Myth 4: 'We have cyber insurance'",
              "Reality: Insurance pays after the damage—it doesn't prevent downtime."
            ]
          ],
          "example": {
            "title": "IN PRACTICE · FRIDAY POLL POST",
            "good": "'Quick Friday poll for business owners: Which cybersecurity myth puts companies most at risk? (A) We're too small (B) Our IT guy handles it (C) Antivirus is enough (D) Cyber insurance covers us'",
            "why": "Polls are easy to vote on, spark real debate in the comments, and give you natural follow-up hooks."
          },
          "quickCheck": {
            "prompt": "A prospect comments on your poll: 'We have cyber insurance so we're covered.' What's the real distinction?",
            "options": [
              {
                "text": "Insurance helps pay after an incident, but it doesn't prevent downtime or data loss.",
                "ok": true,
                "why": "Clean, factual distinction without scare tactics."
              },
              {
                "text": "Tell them cyber insurance is completely useless.",
                "ok": false,
                "why": "Never dismiss their safeguards—clarify prevention vs. financial recovery."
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
      ],
      "whyItMatters": "Posting consistently means prospects see helpful, human content from you instead of a blank profile—warming up your cold calls without sounding salesy. Here is OSR's exact Monday-to-Friday rhythm."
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
