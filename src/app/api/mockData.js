// Centralized mock data store for GrowEasy AI frontend assignment
// Stored in server-side memory to allow persistence during session runtime.

export let organisations = [
  {
    "id": "Sb9JUEJHd7ZjmhYLYBrh",
    "owner_uid": "uybOXAPhh1NFtuUSExurEaZxBh92",
    "created_at": { "_seconds": 1773291944, "_nanoseconds": 967000000 },
    "updated_at": { "_seconds": 1773291944, "_nanoseconds": 967000000 },
    "slug": "acme-corp",
    "is_active": true,
    "name": "Test Corp",
    "role": "owner"
  },
  {
    "id": "ZqxylZwSJdq4u08LwZbV",
    "name": "GrowEasy AI",
    "slug": "groweasy-ai-ZqxylZwSJdq4u08LwZbV",
    "owner_uid": "uybOXAPhh1NFtuUSExurEaZxBh92",
    "is_active": true,
    "created_at": { "_seconds": 1775192080, "_nanoseconds": 291000000 },
    "updated_at": { "_seconds": 1775192080, "_nanoseconds": 291000000 },
    "role": "owner"
  },
  {
    "id": "mUvc2OtNbJ9bo1K2hyVu",
    "slug": "designeasy-ai-mUvc2OtNbJ9bo1K2hyVu",
    "owner_uid": "uybOXAPhh1NFtuUSExurEaZxBh92",
    "is_active": true,
    "created_at": { "_seconds": 1773649278, "_nanoseconds": 678000000 },
    "updated_at": { "_seconds": 1773649278, "_nanoseconds": 678000000 },
    "name": "VK Test",
    "role": "owner"
  },
  {
    "id": "nkOUqTl7Cwrq7mJnkMSg",
    "name": "Sales AI",
    "slug": "sales-ai-nkOUqTl7Cwrq7mJnkMSg",
    "owner_uid": "uybOXAPhh1NFtuUSExurEaZxBh92",
    "is_active": true,
    "created_at": { "_seconds": 1778567765, "_nanoseconds": 339000000 },
    "updated_at": { "_seconds": 1778567765, "_nanoseconds": 339000000 },
    "role": "owner"
  }
];

// Helper to construct Firestore-style timestamp from Date
const makeTimestamp = (dateStr) => {
  const ms = new Date(dateStr).getTime();
  return {
    _seconds: Math.floor(ms / 1000),
    _nanoseconds: (ms % 1000) * 1000000
  };
};

export let leads = [
  {
    "id": "sORaB0SUbUJIBjZxndDa_sachin",
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": "WEBSITE" },
    "name": "KALAKAR FILMS (SACHIN SINGH)",
    "first_name": "Sachin",
    "last_name": "Singh",
    "email": "kalakarfilmss@gmail.com",
    "mobile": "+919519777777",
    "country_code": "+91",
    "mobile_without_country_code": "9519777777",
    "company": "Kalakarfilms",
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp("2026-05-19T04:55:00.000Z"),
    "updated_at": makeTimestamp("2026-05-19T10:30:00.000Z"),
    "owner_uid": "shivam_yadav_uid",
    "owner_name": "SHIVAM YADAV",
    "crm": {
      "status": "Bad Lead",
      "quality": "—",
      "call_status_today": "Done",
      "next_follow_up": null,
      "last_contacted_at": makeTimestamp("2026-05-19T10:30:00.000Z")
    }
  },
  {
    "id": "vampire_wadhawana_uid",
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": "WEBSITE" },
    "name": "Vampire wadhawana",
    "first_name": "Vampire",
    "last_name": "wadhawana",
    "email": "vampirewadhawana@gmail.com",
    "mobile": "+918104177777",
    "country_code": "+91",
    "mobile_without_country_code": "8104177777",
    "company": "USA PEOPLE'S",
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp("2026-05-19T03:53:00.000Z"),
    "updated_at": makeTimestamp("2026-05-19T03:53:00.000Z"),
    "owner_uid": "aiman_shakeel_uid",
    "owner_name": "Aiman Shakeel",
    "crm": {
      "status": "Not Dialed",
      "quality": "—",
      "call_status_today": "Mark done",
      "next_follow_up": null
    }
  },
  {
    "id": "Uq4PkdHh5d5NjLhxyvS5",
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": "WEBSITE" },
    "name": "Ayan Shah",
    "first_name": "Ayan",
    "last_name": "Shah",
    "email": "ayanshah70710@gmail.com",
    "mobile": "+917071077777",
    "country_code": "+91",
    "mobile_without_country_code": "7071077777",
    "company": "Cartoon md",
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp("2026-05-19T02:47:00.000Z"),
    "updated_at": makeTimestamp("2026-05-19T02:47:00.000Z"),
    "owner_uid": "mehak_agrawal_uid",
    "owner_name": "Mehak Agrawal",
    "crm": {
      "status": "Not Dialed",
      "quality": "—",
      "call_status_today": "Mark done",
      "next_follow_up": null,
      "last_contacted_at": makeTimestamp("2026-05-19T02:47:00.000Z")
    }
  },
  {
    "id": "dhruvesh_sharma_uid",
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": "WEBSITE" },
    "name": "Dhruvesh Sharma M",
    "first_name": "Dhruvesh",
    "last_name": "Sharma M",
    "email": "papuaashishsaidattafrida@gmail.com",
    "mobile": "+917019577777",
    "country_code": "+91",
    "mobile_without_country_code": "7019577777",
    "company": "Dj",
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp("2026-05-19T00:47:00.000Z"),
    "updated_at": makeTimestamp("2026-05-19T00:47:00.000Z"),
    "owner_uid": "shivam_yadav_uid",
    "owner_name": "SHIVAM YADAV",
    "crm": {
      "status": "Not Dialed",
      "quality": "—",
      "call_status_today": "Mark done",
      "next_follow_up": null
    }
  },
  {
    "id": "sORaB0SUbUJIBjZxndDa",
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": "WEBSITE" },
    "name": "Mohd Zaid",
    "first_name": "Mohd",
    "last_name": "Zaid",
    "email": "mohdzaid70118@gmail.com",
    "mobile": "+917011888888",
    "country_code": "+91",
    "mobile_without_country_code": "7011888888",
    "company": "Video",
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp("2026-05-19T00:32:00.000Z"),
    "updated_at": makeTimestamp("2026-05-19T00:32:00.000Z"),
    "owner_uid": "aiman_shakeel_uid",
    "owner_name": "Aiman Shakeel",
    "crm": {
      "status": "Not Dialed",
      "quality": "—",
      "call_status_today": "Mark done",
      "next_follow_up": null,
      "last_contacted_at": makeTimestamp("2026-05-19T00:32:00.000Z")
    }
  },
  {
    "id": "pbDpswyMvawh4CDqwxZC",
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": "WEBHOOK" },
    "name": "arushi 22013",
    "first_name": "arushi",
    "last_name": "22mba013",
    "email": "arushi22013@ncuindia.edu",
    "mobile": "+9100",
    "country_code": "+91",
    "mobile_without_country_code": "00",
    "company": "Nazztec",
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp("2026-05-18T21:07:00.000Z"),
    "updated_at": makeTimestamp("2026-05-18T21:07:00.000Z"),
    "owner_uid": "mehak_agrawal_uid",
    "owner_name": "Mehak Agrawal",
    "crm": {
      "status": "Not Dialed",
      "quality": "—",
      "call_status_today": "Mark done",
      "next_follow_up": null
    }
  },
  {
    "id": "falcon_pest_control_uid",
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": "WEBHOOK" },
    "name": "Falcon pest control",
    "first_name": "Falcon",
    "last_name": "pest control",
    "email": "info@falconpest.com",
    "mobile": "+919988776655",
    "country_code": "+91",
    "mobile_without_country_code": "9988776655",
    "company": "Falcon pest control",
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp("2026-05-18T18:30:00.000Z"),
    "updated_at": makeTimestamp("2026-05-18T18:30:00.000Z"),
    "owner_uid": "shivam_yadav_uid",
    "owner_name": "SHIVAM YADAV",
    "crm": {
      "status": "Not Dialed",
      "quality": "—",
      "call_status_today": "Mark done",
      "next_follow_up": null
    }
  },
  {
    "id": "sir_jps_kindergarten_uid",
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": "WEBHOOK" },
    "name": "Sir JP's Kindergarten",
    "first_name": "Sir JP's",
    "last_name": "Kindergarten",
    "email": "admissions@sirjps.edu",
    "mobile": "+918877665544",
    "country_code": "+91",
    "mobile_without_country_code": "8877665544",
    "company": "Sir JP's Kindergarten",
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp("2026-05-18T16:15:00.000Z"),
    "updated_at": makeTimestamp("2026-05-18T16:15:00.000Z"),
    "owner_uid": "aiman_shakeel_uid",
    "owner_name": "Aiman Shakeel",
    "crm": {
      "status": "Not Dialed",
      "quality": "—",
      "call_status_today": "Mark done",
      "next_follow_up": null
    }
  },
  {
    "id": "youtuber_uid",
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": "WEBHOOK" },
    "name": "YouTuber",
    "first_name": "YouTuber",
    "last_name": "",
    "email": "creator@youtube.com",
    "mobile": "+917766554433",
    "country_code": "+91",
    "mobile_without_country_code": "7766554433",
    "company": "YouTuber",
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp("2026-05-18T14:00:00.000Z"),
    "updated_at": makeTimestamp("2026-05-18T14:00:00.000Z"),
    "owner_uid": "aiman_shakeel_uid",
    "owner_name": "Aiman Shakeel",
    "crm": {
      "status": "Not Dialed",
      "quality": "—",
      "call_status_today": "Mark done",
      "next_follow_up": null
    }
  },
  {
    "id": "rj_real_estate_uid",
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": "WEBHOOK" },
    "name": "Rj Real Estate",
    "first_name": "Rj",
    "last_name": "Real Estate",
    "email": "deals@rjrealestate.com",
    "mobile": "+916655443322",
    "country_code": "+91",
    "mobile_without_country_code": "6655443322",
    "company": "Rj Real Estate",
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp("2026-05-18T11:45:00.000Z"),
    "updated_at": makeTimestamp("2026-05-18T11:45:00.000Z"),
    "owner_uid": "vidhi_shingala_uid",
    "owner_name": "Vidhi Shingala",
    "crm": {
      "status": "Not Dialed",
      "quality": "—",
      "call_status_today": "Mark done",
      "next_follow_up": null
    }
  },
  {
    "id": "shubh_uid",
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": "WEBHOOK" },
    "name": "Shubh",
    "first_name": "Shubh",
    "last_name": "",
    "email": "shubh@groweasy.ai",
    "mobile": "+915544332211",
    "country_code": "+91",
    "mobile_without_country_code": "5544332211",
    "company": "Shubh",
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp("2026-05-18T09:30:00.000Z"),
    "updated_at": makeTimestamp("2026-05-18T09:30:00.000Z"),
    "owner_uid": "mehak_agrawal_uid",
    "owner_name": "Mehak Agrawal",
    "crm": {
      "status": "Not Dialed",
      "quality": "—",
      "call_status_today": "Mark done",
      "next_follow_up": null
    }
  }
];

// Dynamically generate the remaining 34 leads to reach 45 total leads
const owners = [
  { uid: "shivam_yadav_uid", name: "SHIVAM YADAV" },
  { uid: "aiman_shakeel_uid", name: "Aiman Shakeel" },
  { uid: "mehak_agrawal_uid", name: "Mehak Agrawal" },
  { uid: "vidhi_shingala_uid", name: "Vidhi Shingala" }
];
const companies = ["Alpha Corp", "Beta Tech", "Apex Labs", "CloudScale", "Nova Design", "Delta Ventures", "CoreLogic"];
const names = [
  "Rohan Sharma", "Sneha Patel", "Ananya Rao", "Vikram Singh", "Kabir Mehta",
  "Priya Gupta", "Amit Verma", "Nikhil Deshmukh", "Divya Nair", "Siddharth Joshi",
  "Aditi Bhat", "Rahul Kulkarni", "Neha Reddy", "Varun Choudhary", "Ritu Mishra",
  "Ishaan Saxena", "Tanya Sen", "Arjun Malhotra", "Kriti Kapoor", "Sameer Pillai",
  "Anjali Bose", "Harsh Vardhan", "Pooja Hegde", "Manish Pandey", "Shruti Iyer",
  "Devendra Jha", "Payal Shah", "Karan Johar", "Sonali Bendre", "Abhishek Das",
  "Meera Krishnan", "Rajesh Khanna", "Suresh Raina", "Gaurav Kapoor"
];
const sources = ["WEBSITE", "WEBHOOK", "WA_MESSAGE"];

for (let i = 0; i < 34; i++) {
  const id = `dynamic_lead_${i + 12}`;
  const name = names[i % names.length];
  const first_name = name.split(" ")[0];
  const last_name = name.split(" ")[1] || "";
  const email = `${first_name.toLowerCase()}.${last_name.toLowerCase() || "lead"}@example.com`;
  const mobile = `+9198765${String(i).padStart(5, '0')}`;
  const company = companies[i % companies.length];
  const owner = owners[i % owners.length];
  const source = sources[i % sources.length];
  
  // Date spread back in time from May 18, 2026
  const dateOffsetHours = (i + 1) * 6;
  const createdDate = new Date(new Date("2026-05-18T09:00:00.000Z").getTime() - dateOffsetHours * 60 * 60 * 1000);
  
  leads.push({
    "id": id,
    "org_id": "ZqxylZwSJdq4u08LwZbV",
    "source": { "type": source },
    "name": name,
    "first_name": first_name,
    "last_name": last_name,
    "email": email,
    "mobile": mobile,
    "country_code": "+91",
    "mobile_without_country_code": mobile.substring(3),
    "company": company,
    "location": {},
    "custom_fields": { "acquisition_source": "web" },
    "created_at": makeTimestamp(createdDate.toISOString()),
    "updated_at": makeTimestamp(createdDate.toISOString()),
    "owner_uid": owner.uid,
    "owner_name": owner.name,
    "crm": {
      "status": i % 5 === 0 ? "Contacted" : "Not Dialed",
      "quality": i % 7 === 0 ? "Warm" : "—",
      "call_status_today": i % 4 === 0 ? "Done" : "Mark done",
      "next_follow_up": null
    }
  });
}

// Activity mapping details
export let activities = {
  "sORaB0SUbUJIBjZxndDa_sachin": [
    {
      "id": "wFpPW8ck6uTGypMsNwVp",
      "type": "PHONE_CALL",
      "org_id": "ZqxylZwSJdq4u08LwZbV",
      "lead_id": "sORaB0SUbUJIBjZxndDa_sachin",
      "title": "Outbound Call Made",
      "description": "Outbound call initiated by SHIVAM YADAV using did 919484958203",
      "direction": "OUTBOUND",
      "metadata": { "call_id": "call_331f0807e51d40f2" },
      "created_by_uid": null,
      "created_by_type": "SYSTEM",
      "created_at": makeTimestamp("2026-05-19T10:30:00.000Z"),
      "updated_at": makeTimestamp("2026-05-19T10:30:00.000Z")
    },
    {
      "id": "7vC45r3UnY6NY6xcnx4d",
      "type": "CUSTOM",
      "title": "Campaign Created",
      "description": "New \"Photography and Videography\" campaign created in draft",
      "metadata": {
        "campaign_id": "aDIsFKo8uGVZ9EU9KziGvTvDPvo2_1779146809939",
        "content": "We want to promote Kalakarfilms Production House — specializing in:\n\n* Cinematic Wedding Films\n* Pre-Wedding Shoots\n* Same Day Edit Reels\n* Event Coverage\n* Commercial & Brand Shoots\n* Creative Instagram Reels\n\nOur goal is to sell a premium cinematic experience that turns memories into films. 🎬\u2728"
      },
      "org_id": "ZqxylZwSJdq4u08LwZbV",
      "lead_id": "sORaB0SUbUJIBjZxndDa_sachin",
      "created_by_uid": null,
      "created_by_type": "SYSTEM",
      "created_at": makeTimestamp("2026-05-19T04:56:00.000Z"),
      "updated_at": makeTimestamp("2026-05-19T04:56:00.000Z")
    },
    {
      "id": "gkDTxmLpdGBV6ONkT5Lg",
      "type": "WA_MESSAGE",
      "direction": "OUTBOUND",
      "title": "WhatsApp Message Sent",
      "description": "Initial greeting and introduction sent",
      "metadata": {
        "content": "Hi KALAKAR FILMS (SACHIN SINGH),\nWelcome to GrowEasy!\n\nWe help businesses like yours get leads effortlessly. Can we share a quick demo on how to launch your first campaign?"
      },
      "org_id": "ZqxylZwSJdq4u08LwZbV",
      "lead_id": "sORaB0SUbUJIBjZxndDa_sachin",
      "created_by_uid": null,
      "created_by_type": "SYSTEM",
      "created_at": makeTimestamp("2026-05-19T04:55:00.000Z"),
      "updated_at": makeTimestamp("2026-05-19T04:55:00.000Z")
    },
    {
      "id": "kcmjxmgxjZalYJ4Sh70X",
      "type": "NEW_LEAD",
      "org_id": "ZqxylZwSJdq4u08LwZbV",
      "lead_id": "sORaB0SUbUJIBjZxndDa_sachin",
      "title": "Lead Generated",
      "description": "New lead captured from website",
      "created_by_type": "SYSTEM",
      "created_at": makeTimestamp("2026-05-19T04:55:00.000Z"),
      "updated_at": makeTimestamp("2026-05-19T04:55:00.000Z")
    }
  ]
};

// Fill in other leads with default activity history
leads.forEach(lead => {
  if (lead.id !== "sORaB0SUbUJIBjZxndDa_sachin") {
    activities[lead.id] = [
      {
        "id": `activity_gen_${lead.id}_1`,
        "type": "WA_MESSAGE",
        "direction": "OUTBOUND",
        "title": "WhatsApp Message Sent",
        "description": "Initial greeting sent via WhatsApp",
        "metadata": {
          "content": `Hi ${lead.name},\nWelcome to GrowEasy! Let's get your marketing campaign launched.`
        },
        "created_at": makeTimestamp(new Date(lead.created_at._seconds * 1000 + 2000).toISOString()),
        "updated_at": makeTimestamp(new Date(lead.created_at._seconds * 1000 + 2000).toISOString())
      },
      {
        "id": `activity_gen_${lead.id}_2`,
        "type": "NEW_LEAD",
        "title": "Lead Generated",
        "description": `New lead captured from ${lead.source.type.toLowerCase()}`,
        "created_at": { ...lead.created_at },
        "updated_at": { ...lead.created_at }
      }
    ];
  }
});
