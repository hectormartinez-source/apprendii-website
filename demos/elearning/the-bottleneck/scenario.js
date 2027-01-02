/* Original fictional scenario · All figures illustrative. */
export const VERSION="1.1.0",org="Harbor & Finch Home";
export const rooms=[
  {
    "id": "office",
    "number": "01",
    "name": "Mezzanine office",
    "short": "Office",
    "art": "office",
    "palette": "amber",
    "person": "Maya Chen",
    "role": "Intake & dispatch lead",
    "tag": "Monday · 08:10",
    "intro": "It is Monday morning. Maya, the intake lead, has asked you to prepare a recovery plan for the 2 p.m. leadership meeting. The service team needs answers, but no one agrees on what is causing the delays.",
    "evidence": [
      "memo",
      "maya",
      "authority"
    ]
  },
  {
    "id": "floor",
    "number": "02",
    "name": "Inspection floor",
    "short": "Inspection",
    "art": "floor",
    "palette": "orange",
    "person": "Diego Alvarez",
    "role": "Senior verification technician",
    "tag": "Monday · 08:25",
    "intro": "Inspectors check the returned product and its supporting information before a refund, repair, or replacement can be approved. Diego can explain what happens on the inspection floor.",
    "evidence": [
      "diego",
      "shiftlog"
    ]
  },
  {
    "id": "service",
    "number": "03",
    "name": "Customer resolution desk",
    "short": "Customer cases",
    "art": "service",
    "palette": "plum",
    "person": "Priya Mehta",
    "role": "Customer resolution specialist",
    "tag": "Monday · 08:50",
    "intro": "Each unresolved return represents a customer waiting for a decision. Priya has selected three cases to help you understand what happens to customers.",
    "evidence": [
      "priya",
      "case1",
      "case2",
      "case3"
    ]
  },
  {
    "id": "planning",
    "number": "04",
    "name": "Process planning room",
    "short": "Workflow",
    "art": "planning",
    "palette": "blue",
    "person": null,
    "tag": "Monday · 09:15",
    "intro": "Trace the workflow and compare the two weeks of performance records. Look for patterns across the records and consider whether they support the explanations you have heard.",
    "evidence": [
      "flow",
      "trend",
      "cohort"
    ]
  }
];
export const evidence={
  "memo": {
    "type": "Communication",
    "title": "Escalation from leadership",
    "source": "Internal note · Monday 07:42",
    "description": "The pressure to act.",
    "body": "Customer returns are falling behind. There are now 150 unresolved returns, and the service team cannot give some customers a clear status update. One director suggested refresher training; another asked whether we need more staff. Bring a recovery plan to the 2 p.m. review. Do not reduce required inspection or approval checks.",
    "note": "Leadership has established the urgency. Its suggested explanations still need evidence.",
    "tags": [
      "symptom"
    ]
  },
  "maya": {
    "type": "Interview",
    "title": "Ask Maya about incoming work",
    "source": "Maya Chen · Intake & dispatch lead",
    "description": "What the intake team is seeing.",
    "quote": "“We recently ran a sales promotion, and we’re seeing more returns. The new online form makes opening a request faster, too. Sometimes a customer leaves a model number or serial-number photo out. We’ve been forwarding those requests so customers don’t have to wait just to get into the system.”",
    "body": "Maya sees both changes. She does not have records showing how much of the increase came from the promotion, the form, or other factors. Maya can agree to a five-day test with her team; changing the online portal requires approval from its owner.",
    "note": "Her account suggests possible explanations. Check the workload and repeat-check records before drawing a conclusion.",
    "tags": [
      "handoff",
      "demand"
    ]
  },
  "authority": {
    "type": "Policy",
    "title": "Your role and limits",
    "source": "Returns recovery mandate",
    "description": "What you are responsible for.",
    "body": "As verification manager, you are responsible for investigating delays, coordinating with the other teams, and recommending a recovery plan. You cannot hire permanent staff, change another team’s process without agreement, modify the online portal without its owner’s approval, or skip required quality checks. Specific options and permissions will be available when you make each decision.",
    "note": "Your responsibility is to improve the whole return process while preserving the required checks.",
    "tags": [
      "constraint"
    ]
  },
  "diego": {
    "type": "Interview",
    "title": "Ask Diego about repeat work",
    "source": "Diego Alvarez · Senior technician",
    "description": "What happens during inspection.",
    "quote": "“I’ve been checking these products for six years. Lately, more jobs are coming back. I open a case and start the check, then I have to stop and request a serial number, a photo, or confirmation of why the product was returned. I don’t think another class fixes that. But we’re definitely busier than last month.”",
    "body": "Diego also reports occasional inspection errors. He cannot say how common each cause is without checking the records.",
    "note": "Repeat work uses inspection time. Look at records from many cases before deciding what is causing it.",
    "tags": [
      "handoff",
      "rework"
    ]
  },
  "shiftlog": {
    "type": "Operations log",
    "title": "Verification shift summary",
    "source": "Five working days · last week",
    "description": "How staff time was used.",
    "body": "The team had time for 500 inspection checks last week, or 100 each day. All 500 were used: 400 initial checks and 100 repeat checks. The team completed 400 customer cases. Scheduled inspection capacity and staffing were unchanged from the earlier period.",
    "table": {
      "headers": [
        "Inspection activity",
        "Five-day total"
      ],
      "rows": [
        [
          "Available inspection checks",
          "500"
        ],
        [
          "Initial checks",
          "400"
        ],
        [
          "Repeat checks",
          "100"
        ],
        [
          "Actual checks performed",
          "500"
        ],
        [
          "Customer cases completed",
          "400"
        ]
      ]
    },
    "note": "100 of 500 checks (20% of all inspection effort) were repeat checks. That is 25 repeat checks per 100 completed cases.",
    "tags": [
      "rework",
      "capacity"
    ]
  },
  "priya": {
    "type": "Interview",
    "title": "Ask Priya about customer delays",
    "source": "Priya Mehta · Customer resolution",
    "description": "What customers experience while waiting.",
    "quote": "“I keep hearing, ‘It’s already with inspection.’ Some customers supplied everything we asked for and are still waiting. Others have to send us a missing photo or model number after the return arrives. They’re all waiting for answers, but not necessarily for the same reason.”",
    "body": "Priya selected three examples of different customer experiences. They do not tell us how often each kind of problem occurs.",
    "note": "Customers can face delays for several reasons. Look for wider patterns before choosing one explanation.",
    "tags": [
      "symptom",
      "cases"
    ]
  },
  "case1": {
    "type": "Case record",
    "title": "HF-7021 · Coffee maker",
    "source": "Online form · opened Tuesday",
    "description": "A return request with missing information.",
    "body": "The customer submitted a receipt and return reason, but did not include a serial-number photograph. An inspector started the check, stopped to request the missing photo, and performed a second check after it arrived. The customer contacted the service team twice while the case was open; the record does not specify the reason for those contacts. The return was then approved.",
    "record": [
      [
        "Intake method",
        "Online form"
      ],
      [
        "Missing information",
        "Serial-number photograph"
      ],
      [
        "Inspection checks",
        "2"
      ],
      [
        "Outcome",
        "Approved after the photo arrived"
      ],
      [
        "Customer contacts",
        "2; reasons not recorded"
      ]
    ],
    "note": "This case shows how missing information can create extra inspection work. One case cannot establish how frequently that happens.",
    "tags": [
      "handoff",
      "cases"
    ]
  },
  "case2": {
    "type": "Case record",
    "title": "HF-7048 · Stand mixer",
    "source": "Staff-assisted return · opened Wednesday",
    "description": "A mistake during inspection.",
    "body": "The original return request contained all required information. During inspection, an employee entered two digits of the model number in the wrong order. A second check corrected the mistake before approval. The customer received the replacement after the correction.",
    "record": [
      [
        "Intake method",
        "Staff-assisted return"
      ],
      [
        "Original request",
        "Complete"
      ],
      [
        "Inspection checks",
        "2"
      ],
      [
        "Reason for repeat",
        "Internal data-entry correction"
      ]
    ],
    "note": "Staff errors can also cause repeat checks. One mistake does not establish how common those errors are or whether there is a widespread skills problem.",
    "tags": [
      "skill",
      "cases"
    ]
  },
  "case3": {
    "type": "Case record",
    "title": "HF-7093 · Air purifier",
    "source": "Online form · opened Thursday",
    "description": "A complete request that still waited.",
    "body": "All required information was present. The case was still waiting for its first inspection at Friday’s review. It was completed after one inspection on Monday. The customer waited even though the request was complete.",
    "record": [
      [
        "Intake method",
        "Online form"
      ],
      [
        "Original request",
        "Complete"
      ],
      [
        "Inspection checks",
        "1"
      ],
      [
        "Reason for wait",
        "Waiting in the inspection queue"
      ]
    ],
    "note": "Even a complete request can be delayed when inspection has more work waiting than it can handle.",
    "tags": [
      "demand",
      "capacity",
      "cases"
    ]
  },
  "flow": {
    "type": "Process map",
    "title": "Trace the return workflow",
    "source": "Process owner · confirmed workflow",
    "description": "Follow a return from start to finish.",
    "body": "Intake opens the return request. Verification checks the product and information. Resolution communicates the approved refund, repair, or replacement and closes the case. Missing information may require another inspection check.",
    "flow": true,
    "note": "The diagram shows where cases can wait and where work can be repeated.",
    "tags": [
      "handoff",
      "rework",
      "capacity"
    ]
  },
  "trend": {
    "type": "Weekly report",
    "title": "Compare earlier and current performance",
    "source": "Operations report · two five-day weeks",
    "description": "Compare workload, capacity and results.",
    "body": "Both weeks had 500 available inspection checks. The earlier week used 429 checks (390 initial + 39 repeat); last week used all 500 (400 initial + 100 repeat). The opening backlog last week was 100 unresolved returns.",
    "table": {
      "headers": [
        "Measure",
        "Earlier week",
        "Last week"
      ],
      "rows": [
        [
          "New returns",
          "390",
          "450"
        ],
        [
          "Available inspection checks",
          "500",
          "500"
        ],
        [
          "Customer cases completed",
          "390",
          "400"
        ],
        [
          "Repeat inspection checks",
          "39",
          "100"
        ],
        [
          "Unresolved returns at week-end",
          "100",
          "150"
        ]
      ]
    },
    "note": "Available capacity is the number of checks the team could perform; actual checks are the number performed. The report describes what changed, not why.",
    "tags": [
      "demand",
      "rework",
      "capacity"
    ]
  },
  "cohort": {
    "type": "Data extract",
    "title": "Repeat inspections by intake method and reason",
    "source": "400 completed customer cases · last week",
    "description": "Compare two groups of completed cases.",
    "body": "Of the 400 customer cases completed last week, 160 were submitted online and 240 with staff assistance. The comparison below shows how often inspection checks were repeated and why.",
    "table": {
      "headers": [
        "Measure",
        "Online form",
        "Staff-assisted"
      ],
      "rows": [
        [
          "Customer cases completed",
          "160",
          "240"
        ],
        [
          "Missing information",
          "48",
          "12"
        ],
        [
          "Internal correction / other",
          "16",
          "24"
        ],
        [
          "Total repeat checks",
          "64",
          "36"
        ],
        [
          "Repeat checks per 100 completed cases",
          "40",
          "15"
        ]
      ]
    },
    "note": "The report compares groups, not a controlled test. It does not tell us how the share of online submissions changed over time, or how many unresolved cases have missing information.",
    "tags": [
      "handoff",
      "rework",
      "skill",
      "aggregate"
    ]
  }
};
export const diagnoses=[
  {
    "id": "handoff",
    "title": "Incomplete return requests",
    "sub": "Inspectors must repeat work because required information is missing."
  },
  {
    "id": "demand",
    "title": "Increased return volume",
    "sub": "More returns are arriving than the operation can currently handle."
  },
  {
    "id": "staff",
    "title": "Inspector errors",
    "sub": "Mistakes during inspection are creating additional work."
  },
  {
    "id": "capacity",
    "title": "Insufficient inspection capacity",
    "sub": "The team does not have enough inspection time to keep up with the workload."
  }
];
export const interventions=[
  {
    "id": "pilot",
    "title": "Test a joint intake check",
    "sub": "Agree to a five-day test with Maya. Confirm required identifiers and photos before requests go to inspection; keep all quality checks.",
    "trade": "Intake takes longer, and inspectors spend some time agreeing on and testing the process. Portal changes require separate approval.",
    "config": {
      "intakeCap": 95,
      "reviewCap": 96,
      "repeatPct": 12,
      "extra": 0
    },
    "person": "maya",
    "levers": "Intake capacity 95/day · inspection capacity 96/day · modeled repeat rate 12%."
  },
  {
    "id": "overtime",
    "title": "Authorize temporary inspection overtime",
    "sub": "Arrange five days of approved extra inspection shifts with Diego to help clear waiting returns.",
    "trade": "Adds temporary labor and inspection time. Existing repeat work continues; the approval ends after five days.",
    "config": {
      "intakeCap": 110,
      "reviewCap": 120,
      "repeatPct": 25,
      "extra": 20
    },
    "person": "diego",
    "levers": "Inspection capacity 120/day · repeat rate stays 25% · 20 overtime actions/day."
  },
  {
    "id": "training",
    "title": "Provide targeted refresher training",
    "sub": "Coach the inspection team on recording model information accurately and preventing avoidable errors.",
    "trade": "Could reduce some mistakes, but training takes inspection time. It does not change how incomplete return requests reach the team.",
    "config": {
      "intakeCap": 110,
      "reviewCap": 90,
      "repeatPct": 22,
      "extra": 0
    },
    "person": "diego",
    "levers": "Inspection capacity 90/day · modeled repeat rate 22% · no intake change."
  }
];
export const adaptations=[
  {
    "id": "validate",
    "title": "Agree on a standard handoff and monitor the results",
    "sub": "Work with Maya to agree on the required information, track missing information and repeated checks, and review both teams’ queues daily.",
    "trade": "The intake check takes time; normal inspection capacity resumes. The impact on repeat work has to be tested.",
    "person": "maya"
  },
  {
    "id": "borrow",
    "title": "Negotiate temporary help from intake",
    "sub": "Ask Maya to lend one qualified employee to inspection for five days, with both team leads’ agreement.",
    "trade": "Adds inspection time but reduces intake capacity. Cases may wait longer before they reach inspection.",
    "person": "priya"
  },
  {
    "id": "hold",
    "title": "Keep the current approach until the next review",
    "sub": "Continue the existing process. Return to the issue at the end of the week.",
    "trade": "Approved overtime expires; training ends and staff return to normal inspection duties; a local intake test continues unchanged.",
    "person": "priya"
  }
];
export const stakeholder={
  "maya": {
    "name": "Maya Chen",
    "role": "Intake & dispatch lead",
    "art": "office",
    "palette": "amber"
  },
  "diego": {
    "name": "Diego Alvarez",
    "role": "Senior verification technician",
    "art": "floor",
    "palette": "orange"
  },
  "priya": {
    "name": "Priya Mehta",
    "role": "Customer resolution specialist",
    "art": "service",
    "palette": "plum"
  }
};
