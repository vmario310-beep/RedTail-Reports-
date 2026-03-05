import { useState, useEffect, useRef } from 'react';

const LOGO_URI = "data:image/png;base64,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";
const Logo = ({ size=32 }) => (
  <img src={LOGO_URI} alt="RedTail Golf Center" style={{width:size,height:size,objectFit:"contain",display:"block"}}/>
);

const C = {
  boBackground:"#d0d3d8", boSidebar:"#f0f1f3", boActive:"#4a7aff",
  boHeader:"#f0f1f3", boBorder:"#d0d3d8",
  bg:"#e8eaed", surface:"#ffffff", surfaceAlt:"#f4f5f7",
  border:"#d1d4db", borderLight:"#e4e6ea",
  headerBg:"#5a6070", text:"#1a1d23", textSub:"#6b7280", textMuted:"#9ca3af",
  accent:"#8b9bc8", accentSoft:"#eef0f8",
  maroon:"#7a2020", maroonSoft:"#f5eeee", red:"#cc2936",
  shadow:"0 2px 8px rgba(0,0,0,0.08)", shadowLg:"0 8px 40px rgba(0,0,0,0.28)",
  radius:"12px", radiusSm:"8px", pill:"999px",
};

// All reports share same 5 fields per spec
const COMMON_FIELDS = ["DRAWER_DATE","CATEGORY_CODE","DEPT_CODE","REGISTER_NO","VENDOR_PREF"];

const TREE = [
  {mod:"Sales",reports:[
    {id:"dept_cat_detail",  label:"Dept/Category Sales Detail"},
    {id:"dept_cat_summary", label:"Dept/Category Sales Summary"},
    {id:"sales_by_employee",label:"Sales Detail by Employee"},
    {id:"employee_sales",   label:"Employee Sales Details"},
  ]},
  {mod:"Instructional",reports:[
    {id:"inst_activity",     label:"Inst. Activity Details"},
    {id:"inst_summary",      label:"Instructional Summary"},
    {id:"inst_detail_report",label:"Instructional Detail Report"},
    {id:"inst_perf",         label:"Instructor Performance Data"},
    {id:"processed_lessons", label:"Processed Lessons"},
    {id:"clinic_balances",   label:"Clinic Balances"},
    {id:"clinic_details",    label:"Clinic Details"},
  ]},
  {mod:"Golf Course",reports:[
    {id:"daily_greens",   label:"Daily Greens Fees"},
    {id:"greens_summary", label:"Greens Fees / Sales Summary"},
  ]},
  {mod:"Accounting",reports:[
    {id:"daily_deposit",  label:"Daily Deposit Summary"},
    {id:"daily_activity", label:"Daily Activity Summary"},
    {id:"deposit_totals", label:"Deposit Totals"},
  ]},
  {mod:"Customers",reports:[
    {id:"customer_list",         label:"Customer List"},
    {id:"customer_activity",     label:"Customer Activity"},
    {id:"customer_sales_history",label:"Customer Sales History"},
  ]},
  {mod:"Employees",reports:[
    {id:"employee_list",label:"Employee List"},
    {id:"time_clock",   label:"Time Clock Report"},
  ]},
  {mod:"Inventory",reports:[
    {id:"inventory_value",label:"Inventory Value"},
    {id:"reorder_report", label:"Reorder Report"},
  ]},

];

const OPS = ["Equal to","Not equal to","Greater than","Less than","Greater than or equal","Less than or equal","Contains","Starts with"];

// ── Fake report data ──────────────────────────────────────────────────────────
function buildReport(id, criteria, pendingVal) {
  // Extract date from criteria for subtitle
  const dateCrit = criteria.find(c=>c.fld==="DRAWER_DATE"||c.fld==="START_TIME");
  const pVal = pendingVal || "";
  const dateVal = dateCrit ? dateCrit.val : pVal;
  const fmtDate = (d) => {
    if(!d) return "Selected Date";
    // Try to parse MM/DD/YYYY
    const parts = d.split("/");
    if(parts.length===3) {
      const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
      const m = parseInt(parts[0],10)-1;
      const day = parseInt(parts[1],10);
      const yr = parts[2];
      if(months[m]) return `${months[m]} ${day}, ${yr}`;
    }
    return d;
  };
  const dateLabel = fmtDate(dateVal);
  const subFor = `For ${dateLabel}`;
  const subFrom = `From ${dateLabel} to ${dateLabel}`;
  if (id==="daily_deposit"||id==="deposit_totals") return {
    title:"Daily Deposit Summary", sub:subFor, type:"deposit",
    rows:[
      {label:"Cash",expected:"2,352.41",actual:"2,352.40",variance:"-0.01"},
      {label:"Check",expected:"0.00",actual:"0.00",variance:"0.00"},
      {label:"Travlers Checks",expected:"0.00",actual:"0.00",variance:"0.00"},
      {label:"Bank Deposit",expected:"2,352.41",actual:"2,352.40",variance:"-0.01",bold:true},
      {label:"Visa / MasterCard / Discover",expected:"45,088.96",actual:"",variance:""},
      {label:"American Express",expected:"13,012.58",actual:"",variance:""},
      {label:"PC Charge Deposit",expected:"58,101.54",actual:"",variance:"",bold:true},
      {label:"Online Credit Card",expected:"1,228.26",actual:"1,228.26",variance:"0.00"},
      {label:"Online Payments Total",expected:"1,228.26",actual:"1,228.26",variance:"0.00",bold:true},
      {label:"Gift Certs/Gift Cards",expected:"2,310.47",actual:"2,310.47",variance:"0.00"},
      {label:"Coupons",expected:"0.00",actual:"0.00",variance:"0.00"},
      {label:"Member Accounts",expected:"0.00",actual:"0.00",variance:"0.00"},
      {label:"Range Plans Redeemed",expected:"990.56",actual:"990.56",variance:"0.00"},
      {label:"Private Lessons Taken",expected:"3,405.27",actual:"3,405.27",variance:"0.00"},
      {label:"Clinics Taken",expected:"774.32",actual:"774.32",variance:"0.00"},
      {label:"Other Tenders Total",expected:"7,480.63",actual:"7,480.63",variance:"0.00",bold:true},
    ], grand:"69,162.84",
  };
  if (id==="daily_greens"||id==="greens_summary") return {
    title:"Greens Fees / Sales Summary", sub:subFor, type:"greens",
    fees:[
      {d:"Employee Golf Comp",q:4,s:"0.00"},{d:"Comp Rounds",q:2,s:"0.00"},
      {d:"Jacobsen Youth On Course - 9 Holes",q:11,s:"55.00"},{d:"Jacobsen Youth On Course - 18 Holes",q:12,s:"60.00"},
      {d:"9 Holes Weekend",q:48,s:"1,104.00"},{d:"9 Holes Senior Weekend",q:1,s:"23.00"},
      {d:"9 Holes Junior Weekend",q:12,s:"120.00"},{d:"18 Holes Weekend",q:84,s:"3,360.00"},
      {d:"18 Holes Junior Weekend",q:1,s:"20.00"},{d:"Twilight Weekend",q:21,s:"651.00"},
      {d:"Super Twilight Weekend",q:2,s:"48.00"},{d:"Multi-Round 18-Hole Redeemed",q:2,s:"0.00"},
      {d:"GolfNow Online Round",q:2,s:"0.00"},
    ], feeTotal:{q:202,s:"5,441.00"},
    cartHeader:"9 Hole",
    carts:[
      {d:"Cpn Special Twilight",q:2,e:"0.0",s:"80.00"},
      {d:"Cpn Special Twilight 1/2 Shared",q:3,e:"0.0",s:"60.00"},
      {d:"Cpn Special Super Twilight 1/2 Shar",q:2,e:"0.0",s:"26.00"},
      {d:"9 Holes",q:6,e:"6.0",s:"156.00"},{d:"9 Holes 1/2 Shared",q:5,e:"2.5",s:"65.00"},
      {d:"9 Holes Discounted 1/2 Shared",q:1,e:"0.5",s:"12.00"},
      {d:"18 Holes",q:7,e:"14.0",s:"280.00"},{d:"18 Holes 1/2 Shared",q:30,e:"30.0",s:"600.00"},
      {d:"18 Holes Discounted 1/2 Shared",q:4,e:"4.0",s:"76.00"},
    ], cartTotal:{q:60,e:"57.0",s:"1,355.00"},
    rev:[
      {dept:"Retail",cat:"Misc.",amt:"0.00"},{dept:"",cat:"Hard Goods",amt:"34,067.27"},
      {dept:"",cat:"Soft Goods",amt:"6,197.12"},{dept:"",cat:"",amt:"40,264.39",sub:true},
      {dept:"Range",cat:"",amt:"4,891.56",dr:true},{dept:"Food Service",cat:"",amt:"2,196.35",dr:true},
      {dept:"Club Rentals and Repairs",cat:"Club Repair and Regripping",amt:"1,562.94"},
      {dept:"",cat:"Club Rentals",amt:"25.00"},{dept:"",cat:"Pull Carts",amt:"59.00"},
      {dept:"",cat:"",amt:"1,646.94",sub:true},{dept:"",cat:"",amt:"48,999.24",gt:true},
    ],
  };
  if (id==="inst_activity"||id==="inst_detail_report") return {
    title:"Instructional Activity Detail Report", sub:subFrom, type:"instructor",
    instructors:[
      {name:"Ashley Bogaerts",
        privRows:[
          ["Ira Shah","02/28 09:00AM","Private Lessons","Individual","1","83.33","54.50"],
          ["Molly McKenzie","02/28 10:00AM","Private Lessons","Individual","1","108.75","54.50"],
          ["Ann Marie Mecham","02/28 01:00PM","Private Lessons","Individual","1","153.13","76.00"],
          ["Mary Lee","02/28 02:00PM","Private Lessons","Individual","1","131.25","76.00"],
        ], privTotal:["","","","","6","583.12","325.00"],
        lpsRows:[["Mary Lee","02/28","Pvt Lesson 175 - Series 6/2F","Private Lessons","Individual","1,050.00","8"]],
        lps:"Number of Students - 1  |  LPS for this period: 8.00", lpsTotalRev:"1,050.00", lpsTotalQ:"8",
      },
      {name:"AC Coleman",
        privRows:[
          ["nate erde-wollheim","02/28 10:00AM","Private Lessons","Individual","1","93.75","54.50"],
          ["Francisco Soldevilla","02/28 11:00AM","Private Lessons","Individual","1","93.75","54.50"],
          ["Ryan Bert","02/28 03:00PM","Private Lessons","Individual","1","108.75","54.50"],
          ["Bryce Banta","02/28 01:00PM","Private Lessons","Individual","1","93.75","54.50"],
          ["Stuart Finney","02/28 02:00PM","Private Lessons","Individual","1","93.75","54.50"],
          ["jacob guth","02/28 12:00PM","Private Lessons","Individual","1","115.00","54.50"],
        ], privTotal:["","","","","6","598.75","327.00"],
        lpsRows:[], lps:null,
      },
    ],
  };
  if (id==="processed_lessons") return {
    title:"Daily Lesson Report", sub:subFor, type:"lessons",
    sections:[
      {heading:"Lessons Given", instructors:[
        {name:"AC Coleman",lessons:[
          {t:"2/28 10:00 AM - 11:00 AM",c:"162922",nm:"nate erde-wollheim",proc:"02/28/2026 18:39",trans:"800180221",sched:"02/21/2026 11:05",by:"rde"},
          {t:"2/28 11:00 AM - 12:00 PM",c:"118303",nm:"Francisco Soldevilla",proc:"02/28/2026 18:39",trans:"800180222",sched:"02/24/2026 10:33",by:"jjp"},
          {t:"2/28 12:00 PM - 1:00 PM",c:"175961",nm:"jacob guth",proc:"02/28/2026 18:39",trans:"800180223",sched:"02/22/2026 8:29",by:"dad1"},
          {t:"2/28 1:00 PM - 2:00 PM",c:"175276",nm:"Bryce Banta",proc:"02/28/2026 18:39",trans:"800180224",sched:"02/22/2026 15:01",by:"alm2"},
          {t:"2/28 2:00 PM - 3:00 PM",c:"172746",nm:"Stuart Finney",proc:"02/28/2026 18:39",trans:"800180225",sched:"02/23/2026 7:42",by:"sbs"},
          {t:"2/28 3:00 PM - 4:00 PM",c:"103703",nm:"Ryan Bert",proc:"02/28/2026 18:39",trans:"800180226",sched:"02/26/2026 8:32",by:"aea"},
        ]},
        {name:"Ashley Bogaerts",lessons:[
          {t:"2/28 9:00 AM - 10:00 AM",c:"160481",nm:"Ira Shah",proc:"02/28/2026 18:39",trans:"800180227",sched:"12/18/2025 15:42",by:"anb"},
          {t:"2/28 10:00 AM - 11:00 AM",c:"165997",nm:"Molly McKenzie",proc:"02/28/2026 18:39",trans:"800180228",sched:"02/17/2026 17:24",by:"mmb"},
          {t:"2/28 12:00 PM - 1:00 PM",c:"141727",nm:"Ava Walker",proc:"02/28/2026 18:39",trans:"800180229",sched:"02/27/2026 16:31",by:"anb"},
          {t:"2/28 12:00 PM - 1:00 PM",c:"169875",nm:"Jerry Walker",proc:"02/28/2026 18:39",trans:"800180230",sched:"02/27/2026 16:31",by:"anb"},
          {t:"2/28 1:00 PM - 2:00 PM",c:"147814",nm:"Ann Marie Mecham",proc:"02/28/2026 18:39",trans:"800180231",sched:"02/12/2026 14:13",by:"wcd"},
          {t:"2/28 2:00 PM - 3:00 PM",c:"169710",nm:"Mary Lee",proc:"02/28/2026 18:39",trans:"800180232",sched:"02/24/2026 12:46",by:"crl"},
        ]},
        {name:"Brayden McLaughlin",lessons:[
          {t:"2/28 9:00 AM - 10:00 AM",c:"135716",nm:"Oliver Blackman-Ochs",proc:"02/28/2026 18:39",trans:"800180233",sched:"02/14/2026 10:04",by:"bjm"},
          {t:"2/28 11:00 AM - 12:00 PM",c:"175253",nm:"Kristin Hennings",proc:"02/28/2026 18:39",trans:"800180234",sched:"02/25/2026 12:39",by:"bjm"},
          {t:"2/28 12:00 PM - 1:00 PM",c:"164406",nm:"Matt Erickson",proc:"02/28/2026 18:39",trans:"800180235",sched:"02/22/2026 17:59",by:"bjm"},
          {t:"2/28 2:00 PM - 2:30 PM",c:"173979",nm:"George Nelson",proc:"02/28/2026 18:39",trans:"800180236",sched:"01/31/2026 15:31",by:"bjm"},
          {t:"2/28 2:30 PM - 3:30 PM",c:"174006",nm:"Carol Nelson",proc:"02/28/2026 18:39",trans:"800180237",sched:"01/31/2026 15:32",by:"bjm"},
          {t:"2/28 3:30 PM - 5:00 PM",c:"148745",nm:"Andrew Downey",proc:"02/28/2026 18:39",trans:"800180238",sched:"02/06/2026 8:26",by:"wcd"},
        ]},
        {name:"Dakota Drake",lessons:[
          {t:"2/28 12:00 PM - 1:00 PM",c:"148582",nm:"Kyle Salstrom",proc:"02/28/2026 18:39",trans:"800180239",sched:"02/26/2026 15:41",by:"dad1"},
          {t:"2/28 4:00 PM - 5:00 PM",c:"175392",nm:"JD Baker",proc:"02/28/2026 18:39",trans:"800180240",sched:"02/21/2026 18:33",by:"dad1"},
          {t:"2/28 4:00 PM - 5:00 PM",c:"176328",nm:"Myranda Baker",proc:"02/28/2026 18:39",trans:"800180241",sched:"02/21/2026 18:33",by:"dad1"},
        ]},
        {name:"Greg Schmid",lessons:[
          {t:"2/28 10:00 AM - 11:00 AM",c:"102896",nm:"Oliver Kinkade",proc:"02/28/2026 18:39",trans:"800180242",sched:"02/04/2026 17:58",by:"gts"},
          {t:"2/28 11:00 AM - 12:00 PM",c:"141448",nm:"cale adams",proc:"02/28/2026 18:39",trans:"800180243",sched:"02/04/2026 17:58",by:"gts"},
          {t:"2/28 12:00 PM - 1:00 PM",c:"157914",nm:"Reese Reiter",proc:"02/28/2026 18:39",trans:"800180244",sched:"02/04/2026 17:58",by:"gts"},
          {t:"2/28 2:00 PM - 3:00 PM",c:"175395",nm:"Patrick Erwin",proc:"02/28/2026 18:39",trans:"800180245",sched:"02/22/2026 15:04",by:"sbs"},
          {t:"2/28 3:00 PM - 4:00 PM",c:"100542",nm:"Cole Denahan",proc:"02/28/2026 18:39",trans:"800180246",sched:"02/04/2026 17:58",by:"gts"},
          {t:"2/28 4:00 PM - 5:00 PM",c:"81115",nm:"JC Riter",proc:"02/28/2026 18:39",trans:"800180247",sched:"02/25/2026 20:11",by:"gts"},
        ]},
        {name:"Hayden Sust",lessons:[
          {t:"2/28 10:00 AM - 11:00 AM",c:"121266",nm:"Ruben Huang",proc:"02/28/2026 18:39",trans:"800180248",sched:"02/14/2026 10:04",by:"hms1"},
          {t:"2/28 2:00 PM - 3:00 PM",c:"159425",nm:"Jordan Levine",proc:"02/28/2026 18:39",trans:"800180249",sched:"02/13/2026 10:48",by:"crl"},
          {t:"2/28 2:00 PM - 3:00 PM",c:"167172",nm:"Ariana Levine",proc:"02/28/2026 18:39",trans:"800180250",sched:"02/13/2026 10:48",by:"crl"},
          {t:"2/28 4:00 PM - 5:00 PM",c:"114372",nm:"Hunter Stotts",proc:"02/28/2026 18:39",trans:"800180251",sched:"02/27/2026 15:00",by:"bdg"},
        ]},
        {name:"Kristopher Turner",lessons:[
          {t:"2/28 4:00 PM - 5:00 PM",c:"65205",nm:"Suzanna Taylor",proc:"02/28/2026 18:39",trans:"800180252",sched:"02/21/2026 17:03",by:"kjt2"},
        ]},
        {name:"Robert Randall",lessons:[
          {t:"2/28 10:00 AM - 11:00 AM",c:"33456",nm:"John Box",proc:"02/28/2026 18:39",trans:"800180253",sched:"12/09/2025 14:44",by:"rgr"},
          {t:"2/28 11:00 AM - 12:00 PM",c:"93040",nm:"Taylor Schmitz",proc:"02/28/2026 18:39",trans:"800180254",sched:"02/25/2026 9:06",by:"rgr"},
          {t:"2/28 12:00 PM - 1:00 PM",c:"136641",nm:"Lisa Kellogg",proc:"02/28/2026 18:39",trans:"800180255",sched:"12/09/2025 14:44",by:"rgr"},
          {t:"2/28 1:00 PM - 2:00 PM",c:"146660",nm:"Sonal Shah",proc:"02/28/2026 18:39",trans:"800180256",sched:"02/10/2026 13:04",by:"rgr"},
          {t:"2/28 1:00 PM - 2:00 PM",c:"169794",nm:"priyam shah",proc:"02/28/2026 18:39",trans:"800180257",sched:"02/10/2026 13:04",by:"rgr"},
        ]},
        {name:"Sean Ryan",lessons:[
          {t:"2/28 8:00 AM - 9:00 AM",c:"98853",nm:"Greg Hinckley",proc:"02/28/2026 18:39",trans:"800180258",sched:"02/02/2026 16:54",by:"str"},
          {t:"2/28 9:00 AM - 10:00 AM",c:"176481",nm:"david hansen",proc:"02/28/2026 18:39",trans:"800180259",sched:"02/27/2026 18:03",by:"ccm"},
          {t:"2/28 9:00 AM - 10:00 AM",c:"176482",nm:"anna mccoy",proc:"02/28/2026 18:39",trans:"800180260",sched:"02/27/2026 18:03",by:"ccm"},
          {t:"2/28 10:00 AM - 11:00 AM",c:"97408",nm:"Matt Hansen",proc:"02/28/2026 18:39",trans:"800180261",sched:"02/24/2026 9:53",by:"str"},
          {t:"2/28 2:00 PM - 3:00 PM",c:"159329",nm:"Leo Wang",proc:"02/28/2026 18:39",trans:"800180262",sched:"02/02/2026 16:53",by:"str"},
          {t:"2/28 3:00 PM - 4:00 PM",c:"143054",nm:"Yu You",proc:"02/28/2026 18:39",trans:"800180263",sched:"02/07/2026 16:14",by:"str"},
        ]},
        {name:"Read Eubanks",lessons:[
          {t:"2/28 11:00 AM - 12:00 PM",c:"150416",nm:"Chase Meyers",proc:"02/28/2026 18:39",trans:"800180264",sched:"02/14/2026 12:01",by:"wre"},
          {t:"2/28 12:00 PM - 1:00 PM",c:"149959",nm:"Sumner Choi",proc:"02/28/2026 18:39",trans:"800180265",sched:"02/21/2026 11:51",by:"wre"},
          {t:"2/28 12:00 PM - 1:00 PM",c:"164119",nm:"Sookyung Choi",proc:"02/28/2026 18:39",trans:"800180266",sched:"02/21/2026 11:51",by:"wre"},
          {t:"2/28 1:00 PM - 2:00 PM",c:"154398",nm:"Elle (private) jagger",proc:"02/28/2026 18:39",trans:"800180267",sched:"02/24/2026 8:25",by:"wre"},
        ]},
      ]},
      {heading:"Lessons Not Processed", instructors:[
        {name:"AC Coleman",lessons:[
          {t:"2/28 4:00 PM - 5:00 PM",c:"146020",nm:"AC Coleman",proc:"07/14/2004 09:07",trans:"0",sched:"02/28/2026 9:50",by:"acc"},
          {t:"2/28 5:00 PM - 6:00 PM",c:"146020",nm:"AC Coleman",proc:"07/14/2004 09:07",trans:"0",sched:"02/25/2026 21:08",by:"acc"},
        ]},
        {name:"Ashley Bogaerts",lessons:[
          {t:"2/28 11:00 AM - 12:00 PM",c:"160481",nm:"Ira Shah",proc:"07/14/2004 09:07",trans:"0",sched:"02/27/2026 16:31",by:"anb"},
          {t:"2/28 3:00 PM - 4:00 PM",c:"141727",nm:"Ava Walker",proc:"07/14/2004 09:07",trans:"0",sched:"12/18/2025 15:46",by:"anb"},
        ]},
        {name:"Austin Sitton",lessons:[
          {t:"2/28 11:00 AM - 11:45 AM",c:"150489",nm:"Nick Sweet",proc:"07/14/2004 09:07",trans:"0",sched:"02/27/2026 16:42",by:"jwb"},
          {t:"2/28 2:45 PM - 4:15 PM",c:"119532",nm:"Josh Cook",proc:"07/14/2004 09:07",trans:"0",sched:"02/28/2026 12:13",by:"mpo1"},
        ]},
        {name:"Benjamin Grusin",lessons:[
          {t:"2/28 9:00 AM - 10:00 AM",c:"175023",nm:"Jeff Grove",proc:"07/14/2004 09:07",trans:"0",sched:"02/23/2026 15:24",by:"alm2"},
          {t:"2/28 2:00 PM - 4:00 PM",c:"114372",nm:"Hunter Stotts",proc:"07/14/2004 09:07",trans:"0",sched:"02/27/2026 15:00",by:"bdg"},
          {t:"2/28 4:00 PM - 7:00 PM",c:"176272",nm:"Audrey DeLozier",proc:"07/14/2004 09:07",trans:"0",sched:"02/13/2026 13:11",by:"sbs"},
        ]},
        {name:"Greg Schmid",lessons:[
          {t:"2/28 9:00 AM - 10:00 AM",c:"160104",nm:"Jack Brennan",proc:"07/14/2004 09:07",trans:"0",sched:"02/21/2026 16:44",by:"gts"},
          {t:"2/28 5:00 PM - 6:00 PM",c:"89698",nm:"Greg Schmid",proc:"07/14/2004 09:07",trans:"0",sched:"02/26/2026 17:21",by:"gts"},
        ]},
        {name:"Hayden Sust",lessons:[
          {t:"2/28 9:00 AM - 10:00 AM",c:"176281",nm:"Luca Gorman",proc:"07/14/2004 09:07",trans:"0",sched:"02/19/2026 13:20",by:"hms1"},
          {t:"2/28 5:00 PM - 6:00 PM",c:"143967",nm:"Hayden Sust",proc:"07/14/2004 09:07",trans:"0",sched:"02/28/2026 10:59",by:"hms1"},
        ]},
        {name:"Jason Burnett",lessons:[
          {t:"2/28 9:00 AM - 12:00 PM",c:"81227",nm:"George Webb",proc:"07/14/2004 09:07",trans:"0",sched:"02/07/2026 16:28",by:"rde"},
          {t:"2/28 12:00 PM - 2:00 PM",c:"176377",nm:"Zach Wilson",proc:"07/14/2004 09:07",trans:"0",sched:"02/20/2026 18:04",by:"jwb"},
          {t:"2/28 2:00 PM - 5:00 PM",c:"90041",nm:"Ben Keller",proc:"07/14/2004 09:07",trans:"0",sched:"02/25/2026 17:54",by:"jwb"},
          {t:"2/28 5:00 PM - 6:00 PM",c:"132268",nm:"Scott Duran",proc:"07/14/2004 09:07",trans:"0",sched:"02/14/2026 8:33",by:"jwb"},
        ]},
        {name:"Matthew Bryda",lessons:[
          {t:"2/28 8:00 AM - 7:00 PM",c:"91576",nm:"Matt Bryda",proc:"07/14/2004 09:07",trans:"0",sched:"02/21/2026 16:14",by:"msb"},
        ]},
        {name:"Adam Bouchard",lessons:[
          {t:"2/28 8:00 AM - 1:00 PM",c:"9516",nm:"Adam Bouchard",proc:"07/14/2004 09:07",trans:"0",sched:"01/29/2026 8:12",by:"rb"},
        ]},
        {name:"RedTail Golf Center",lessons:[
          {t:"2/28 11:00 AM - 12:00 PM",c:"162922",nm:"nate erde-wollheim",proc:"07/14/2004 09:07",trans:"0",sched:"02/26/2026 15:15",by:"mpo1"},
          {t:"2/28 12:00 PM - 1:00 PM",c:"63765",nm:"Matthew Benson",proc:"07/14/2004 09:07",trans:"0",sched:"02/28/2026 11:26",by:"jjp"},
          {t:"2/28 12:00 PM - 1:30 PM",c:"150040",nm:"Byung Chul Lee",proc:"07/14/2004 09:07",trans:"0",sched:"02/24/2026 19:17",by:"wkw"},
          {t:"2/28 1:30 PM - 4:00 PM",c:"176471",nm:"Patricia Wesson",proc:"07/14/2004 09:07",trans:"0",sched:"02/27/2026 13:01",by:"sbs"},
          {t:"2/28 4:30 PM - 5:30 PM",c:"48146",nm:"Miles Epstein",proc:"07/14/2004 09:07",trans:"0",sched:"02/27/2026 9:28",by:"jjp"},
        ]},
        {name:"Robert Randall",lessons:[
          {t:"2/28 9:00 AM - 10:00 AM",c:"144291",nm:"Alexander Ehlbeck",proc:"07/14/2004 09:07",trans:"0",sched:"12/09/2025 14:44",by:"rgr"},
          {t:"2/28 2:00 PM - 3:00 PM",c:"114767",nm:"Robert Randall",proc:"07/14/2004 09:07",trans:"0",sched:"02/22/2026 13:49",by:"rgr"},
        ]},
        {name:"Sean Ryan",lessons:[
          {t:"2/28 12:00 PM - 1:00 PM",c:"161911",nm:"Sean Ryan",proc:"07/14/2004 09:07",trans:"0",sched:"01/31/2026 16:14",by:"str"},
          {t:"2/28 4:00 PM - 6:00 PM",c:"161911",nm:"Sean Ryan",proc:"07/14/2004 09:07",trans:"0",sched:"01/07/2026 18:08",by:"str"},
        ]},
        {name:"William Walsh",lessons:[
          {t:"2/28 11:00 AM - 12:00 PM",c:"110882",nm:"Dan Busch",proc:"07/14/2004 09:07",trans:"0",sched:"02/21/2026 15:27",by:"alp"},
        ]},
        {name:"Read Eubanks",lessons:[
          {t:"2/28 10:00 AM - 11:00 AM",c:"121166",nm:"Read Eubanks",proc:"07/14/2004 09:07",trans:"0",sched:"02/28/2026 9:08",by:"rde"},
          {t:"2/28 2:00 PM - 3:00 PM",c:"145820",nm:"Sam Pierce",proc:"07/14/2004 09:07",trans:"0",sched:"02/26/2026 16:50",by:"wre"},
          {t:"2/28 4:00 PM - 5:00 PM",c:"121166",nm:"Read Eubanks",proc:"07/14/2004 09:07",trans:"0",sched:"02/21/2026 11:51",by:"wre"},
          {t:"2/28 5:00 PM - 7:00 PM",c:"121166",nm:"Read Eubanks",proc:"07/14/2004 09:07",trans:"0",sched:"02/13/2026 12:57",by:"wre"},
        ]},
      ]},
    ],
  };
  // Sales reports
  if (id==="dept_cat_detail"||id==="dept_cat_summary"||id==="sales_by_employee") return {
    title:"Dept/Category Sales Detail", sub:subFor, type:"deposit",
    rows:[
      {label:"Range - Driving Range",expected:"4,891.56",actual:"4,891.56",variance:"0.00"},
      {label:"Food Service",expected:"2,196.35",actual:"2,196.35",variance:"0.00"},
      {label:"Retail - Hard Goods",expected:"34,067.27",actual:"34,067.27",variance:"0.00"},
      {label:"Retail - Soft Goods",expected:"6,197.12",actual:"6,197.12",variance:"0.00"},
      {label:"Club Rentals & Repairs",expected:"1,646.94",actual:"1,646.94",variance:"0.00"},
      {label:"Greens Fees",expected:"5,441.00",actual:"5,441.00",variance:"0.00"},
      {label:"Power Carts",expected:"1,355.00",actual:"1,355.00",variance:"0.00"},
      {label:"Instructional",expected:"4,179.59",actual:"4,179.59",variance:"0.00"},
      {label:"Total",expected:"59,975.83",actual:"59,975.83",variance:"0.00",bold:true},
    ], grand:"59,975.83",
  };
  // Accounting reports
  if (id==="daily_activity") return {
    title:"Daily Activity Summary", sub:subFor, type:"daily_activity",
    clubHouse:[
      {dept:"Retail", cats:[
        {cat:"Misc.",           q:1,  s:"150.00"},
        {cat:"Hard Goods",      q:76, s:"10,984.74"},
        {cat:"Soft Goods",      q:59, s:"2,023.93"},
        {cat:"Club Repair and Regripping", q:45, s:"620.71"},
      ], totalQ:181, totalS:"13,779.38"},
      {dept:"Instruction", cats:[
        {cat:"Private Lessons",    q:45, s:"4,262.52"},
        {cat:"Golf School Classes",q:23, s:"652.77"},
      ], totalQ:68, totalS:"4,915.29"},
      {dept:"Range", cats:[
        {cat:"Range Balls", q:296, s:"2,991.04"},
      ], totalQ:296, totalS:"2,991.04"},
      {dept:"Golf Course", cats:[
        {cat:"Greens Fees",  q:130, s:"2,824.00"},
        {cat:"Power Carts",  q:38,  s:"756.00"},
        {cat:"Pull Carts",   q:4,   s:"26.00"},
      ], totalQ:172, totalS:"3,606.00"},
    ],
    clubHouseTotalQ:717, clubHouseTotalS:"25,291.71",
    prepaids:[
      {dept:"Retail", cats:[
        {cat:"Gift Certificate Sales", q:3, s:"1,110.01"},
      ], totalQ:3, totalS:"1,110.01"},
      {dept:"Instruction", cats:[
        {cat:"Private Lessons",        q:10, s:"3,775.00"},
        {cat:"Junior Golf School Classes", q:4, s:"1,396.00"},
      ], totalQ:14, totalS:"5,171.00"},
      {dept:"Range", cats:[
        {cat:"Range Plans", q:3, s:"617.00"},
      ], totalQ:3, totalS:"617.00"},
    ],
    prepaidsTotalQ:20, prepaidsTotalS:"6,898.01",
    foodService:[
      {loc:"Bunkers", cats:[
        {cat:"Food",              q:19, s:"167.63"},
        {cat:"Beverage",          q:24, s:"96.00"},
        {cat:"Alcoholic Beverage",q:43, s:"332.00"},
        {cat:"Snacks / Misc",     q:12, s:"29.75"},
      ], totalQ:98, totalS:"625.38"},
      {loc:"Club House", cats:[
        {cat:"Alcoholic Beverage",q:3, s:"21.50"},
        {cat:"Snacks / Misc",     q:7, s:"17.25"},
      ], totalQ:10, totalS:"38.75"},
    ],
    foodTotalQ:108, foodTotalS:"664.13",
    totalRevQ:825, totalRevS:"25,955.84",
    totalPreQ:20,  totalPreS:"6,898.01",
    grandQ:845, grandS:"32,853.85",
    chartData:[
      {label:"1 Retail",     value:13779, color:"#2255cc"},
      {label:"2 Instruction",value:4915,  color:"#cc2020"},
      {label:"3 Range",      value:2991,  color:"#ccaa00"},
      {label:"7 Golf Course",value:3606,  color:"#44aa44"},
      {label:"8 Food Service",value:664,  color:"#8844cc"},
    ],
  };
  // Customer reports
  if (id==="customer_list"||id==="customer_activity") return {
    title: id==="customer_list"?"Customer List":"Customer Activity", sub:subFor, type:"lessons",
    sections:[
      {heading:"Active Customers", instructors:[
        {name:"A–G", lessons:[
          {t:"12/01/2020",c:"100142",nm:"Adams, John",proc:"Active",trans:"Member",sched:"Hillsboro OR",by:"97124"},
          {t:"03/15/2018",c:"100287",nm:"Baker, Susan",proc:"Active",trans:"Member",sched:"Portland OR",by:"97201"},
          {t:"07/22/2022",c:"100391",nm:"Chen, David",proc:"Active",trans:"Non-Member",sched:"Beaverton OR",by:"97005"},
          {t:"11/09/2019",c:"100445",nm:"Foster, Emily",proc:"Active",trans:"Member",sched:"Hillsboro OR",by:"97124"},
        ]},
        {name:"H–Z", lessons:[
          {t:"05/30/2021",c:"100512",nm:"Garcia, Maria",proc:"Active",trans:"Member",sched:"Portland OR",by:"97203"},
          {t:"08/14/2023",c:"100678",nm:"Johnson, Mike",proc:"Active",trans:"Non-Member",sched:"Tigard OR",by:"97223"},
          {t:"02/28/2020",c:"100734",nm:"Kim, Sarah",proc:"Active",trans:"Member",sched:"Hillsboro OR",by:"97124"},
        ]},
      ]},
    ],
  };
  // Employee reports
  if (id==="employee_list"||id==="time_clock") return {
    title: id==="employee_list"?"Employee List":"Time Clock Report", sub:subFor, type:"lessons",
    sections:[
      {heading:"Active Employees", instructors:[
        {name:"Instructors", lessons:[
          {t:"Full Time",c:"EMP001",nm:"Bogaerts, Ashley",proc:"Instructor",trans:"Active",sched:"01/15/2019",by:"anb"},
          {t:"Full Time",c:"EMP002",nm:"Coleman, AC",proc:"Instructor",trans:"Active",sched:"03/22/2017",by:"acc"},
          {t:"Part Time",c:"EMP003",nm:"Grusin, Benjamin",proc:"Instructor",trans:"Active",sched:"06/10/2021",by:"bdg"},
        ]},
        {name:"Staff", lessons:[
          {t:"Full Time",c:"EMP010",nm:"Gribas, Wes",proc:"Manager",trans:"Active",sched:"05/01/2015",by:"wsg"},
          {t:"Part Time",c:"EMP011",nm:"Johnson, Pat",proc:"Pro Shop",trans:"Active",sched:"09/12/2022",by:"pjj"},
        ]},
      ]},
    ],
  };
  // Inventory reports
  if (id==="inventory_value"||id==="reorder_report") return {
    title: id==="inventory_value"?"Inventory Value":"Reorder Report", sub:subFor, type:"deposit",
    rows:[
      {label:"Hard Goods - Clubs",expected:"142,380.00",actual:"142,380.00",variance:"0.00"},
      {label:"Hard Goods - Bags",expected:"18,450.00",actual:"18,450.00",variance:"0.00"},
      {label:"Hard Goods - Balls",expected:"8,920.00",actual:"8,920.00",variance:"0.00"},
      {label:"Soft Goods - Apparel",expected:"22,150.00",actual:"22,150.00",variance:"0.00"},
      {label:"Soft Goods - Footwear",expected:"9,875.00",actual:"9,875.00",variance:"0.00"},
      {label:"Food & Beverage",expected:"3,240.00",actual:"3,240.00",variance:"0.00"},
      {label:"Total Inventory Value",expected:"204,015.00",actual:"204,015.00",variance:"0.00",bold:true},
    ], grand:"204,015.00",
  };
  // AR reports
  if (id==="ar_aging"||id==="ar_statements") return {
    title: id==="ar_aging"?"A/R Aging Report":"A/R Statements", sub:subFor, type:"deposit",
    rows:[
      {label:"Current (0-30 days)",expected:"4,250.00",actual:"4,250.00",variance:"0.00"},
      {label:"31-60 days",expected:"1,180.00",actual:"850.00",variance:"-330.00"},
      {label:"61-90 days",expected:"620.00",actual:"620.00",variance:"0.00"},
      {label:"Over 90 days",expected:"340.00",actual:"0.00",variance:"-340.00"},
      {label:"Total A/R",expected:"6,390.00",actual:"5,720.00",variance:"-670.00",bold:true},
    ], grand:"6,390.00",
  };
  // Instructional summary/perf/clinic
  if (id==="inst_summary"||id==="inst_perf"||id==="clinic_balances") return {
    title: id==="inst_summary"?"Instructional Summary":id==="inst_perf"?"Instructor Performance Data":"Clinic Balances",
    sub:subFrom, type:"instructor",
    instructors:[
      {name:"Ashley Bogaerts",
        privRows:[
          ["Ira Shah","02/28 09:00AM","Private Lessons","Individual","1","83.33","54.50"],
          ["Molly McKenzie","02/28 10:00AM","Private Lessons","Individual","1","108.75","54.50"],
        ], privTotal:["","","","","2","192.08","109.00"],
        lpsRows:[], lps:null,
      },
      {name:"AC Coleman",
        privRows:[
          ["Francisco Soldevilla","02/28 11:00AM","Private Lessons","Individual","1","93.75","54.50"],
          ["Ryan Bert","02/28 03:00PM","Private Lessons","Individual","1","108.75","54.50"],
        ], privTotal:["","","","","2","202.50","109.00"],
        lpsRows:[], lps:null,
      },
    ],
  };
  // Employee sales (specific IDs)
  if (id==="employee_sales"||id==="sales_by_employee") return {
    title:"Employee Sales Details", sub:subFrom, type:"employee_sales",
    employees:[
      {name:"Wes Gribas",departments:[{dept:"Retail",categories:[
        {cat:"Hard Goods",products:[
          {prod:"Irons - Individual",rows:[
            {sku:"11192299",desc:"TM (25) P790 Iron - NS Pro Mds105",rec:"200713946",cust:"Brent Palmer",date:"02/12",time:"18:21",unit:"207.25",disc:"0.00",q:"6",amt:"1,243.56"},
            {sku:"11257445",desc:"TM (25) P790 Blk Iron - NS Pro Mds105 Blk",rec:"200713946",cust:"Brent Palmer",date:"02/12",time:"18:21",unit:"214.28",disc:"0.00",q:"-6",amt:"-1,285.74"},
          ],total:{disc:"0.00",q:"0",amt:"-42.18"}},
          {prod:"Golf Balls",rows:[
            {sku:"11020068",desc:"Cali (22-GRN) Chrme Sft X TT Ball-4 Dzn Pk",rec:"1001715450",cust:"Brian Velaski",date:"02/12",time:"13:45",unit:"199.99",disc:"70.00",q:"1",amt:"129.99"},
            {sku:"11020099",desc:"Titleist Pro V1x Golf Ball - Dozen",rec:"1001715512",cust:"Mark Hensley",date:"02/12",time:"15:22",unit:"54.99",disc:"0.00",q:"2",amt:"109.98"},
            {sku:"11020105",desc:"Callaway Chrome Soft Golf Ball - Dozen",rec:"1001715530",cust:"Janet Reed",date:"02/12",time:"16:10",unit:"47.99",disc:"0.00",q:"1",amt:"47.99"},
          ],total:{disc:"70.00",q:"4",amt:"287.96"}},
          {prod:"Drivers",rows:[
            {sku:"11304821",desc:"Callaway Paradym Triple Diamond Driver 9°",rec:"1001715620",cust:"Sarah Jones",date:"02/12",time:"10:05",unit:"599.99",disc:"0.00",q:"1",amt:"599.99"},
            {sku:"11298743",desc:"TaylorMade Qi10 Max Driver 10.5°",rec:"1001715643",cust:"David Wu",date:"02/12",time:"11:30",unit:"549.99",disc:"50.00",q:"1",amt:"499.99"},
          ],total:{disc:"50.00",q:"2",amt:"1,099.98"}},
          {prod:"Putters",rows:[
            {sku:"11502233",desc:"Odyssey White Hot OG #7 Putter 35in",rec:"1001715850",cust:"Henry Moss",date:"02/12",time:"13:20",unit:"249.99",disc:"25.00",q:"1",amt:"224.99"},
            {sku:"11502290",desc:"Scotty Cameron Super Select Newport 2",rec:"1001715851",cust:"Tom Bradshaw",date:"02/12",time:"14:50",unit:"449.99",disc:"0.00",q:"1",amt:"449.99"},
          ],total:{disc:"25.00",q:"2",amt:"674.98"}},
        ],catTotal:{disc:"75.00",q:"8",amt:"1,772.90"}},
        {cat:"Soft Goods",products:[
          {prod:"Shirts",rows:[
            {sku:"20114422",desc:"Nike Dri-FIT ADV Tour Polo - Navy L",rec:"1001715700",cust:"Tom Bradshaw",date:"02/12",time:"09:15",unit:"95.00",disc:"0.00",q:"2",amt:"190.00"},
            {sku:"20114455",desc:"FootJoy Stretch Pique Polo - White XL",rec:"1001715701",cust:"Amy Chen",date:"02/12",time:"14:40",unit:"79.99",disc:"10.00",q:"1",amt:"69.99"},
          ],total:{disc:"10.00",q:"3",amt:"259.99"}},
          {prod:"Hats",rows:[
            {sku:"20205511",desc:"Titleist Tour Performance Cap - Black",rec:"1001715750",cust:"Bob Martinez",date:"02/12",time:"16:05",unit:"35.00",disc:"0.00",q:"3",amt:"105.00"},
            {sku:"20205522",desc:"Callaway Liquid Metal Cap - White",rec:"1001715751",cust:"Linda Park",date:"02/12",time:"17:00",unit:"32.00",disc:"0.00",q:"2",amt:"64.00"},
          ],total:{disc:"0.00",q:"5",amt:"169.00"}},
        ],catTotal:{disc:"10.00",q:"8",amt:"428.99"}},
      ],deptTotal:{disc:"85.00",q:"16",amt:"2,201.89"}}]},
      {name:"Jessica Park",departments:[{dept:"Retail",categories:[
        {cat:"Hard Goods",products:[
          {prod:"Wedges",rows:[
            {sku:"11401122",desc:"Vokey SM10 56-10S Wedge - Chrome",rec:"1001715800",cust:"Frank Olsen",date:"02/12",time:"10:45",unit:"179.99",disc:"0.00",q:"1",amt:"179.99"},
            {sku:"11401155",desc:"Cleveland RTX ZipCore 60° Wedge",rec:"1001715801",cust:"Grace Li",date:"02/12",time:"12:00",unit:"149.99",disc:"0.00",q:"1",amt:"149.99"},
            {sku:"11401166",desc:"Titleist Vokey SM10 50-08F Wedge",rec:"1001715802",cust:"Paul Simmons",date:"02/12",time:"13:00",unit:"179.99",disc:"0.00",q:"1",amt:"179.99"},
          ],total:{disc:"0.00",q:"3",amt:"509.97"}},
          {prod:"Fairway Woods",rows:[
            {sku:"11600441",desc:"TaylorMade Qi10 Tour Fairway 3W",rec:"1001715900",cust:"Rachel Green",date:"02/12",time:"09:30",unit:"349.99",disc:"0.00",q:"1",amt:"349.99"},
            {sku:"11600442",desc:"Callaway Paradym Ai Smoke Fairway 5W",rec:"1001715901",cust:"Kevin Black",date:"02/12",time:"11:15",unit:"299.99",disc:"30.00",q:"1",amt:"269.99"},
          ],total:{disc:"30.00",q:"2",amt:"619.98"}},
        ],catTotal:{disc:"30.00",q:"5",amt:"1,129.95"}},
      ],deptTotal:{disc:"30.00",q:"5",amt:"1,129.95"}}]},
      {name:"Carlos Rivera",departments:[
        {dept:"Range",categories:[
          {cat:"Range Tokens",products:[
            {prod:"Range Buckets",rows:[
              {sku:"30001100",desc:"Large Bucket - 120 Balls",rec:"1001716000",cust:"Walk-In",date:"02/12",time:"08:30",unit:"18.00",disc:"0.00",q:"12",amt:"216.00"},
              {sku:"30001101",desc:"Medium Bucket - 80 Balls",rec:"1001716001",cust:"Walk-In",date:"02/12",time:"09:00",unit:"12.00",disc:"0.00",q:"18",amt:"216.00"},
              {sku:"30001102",desc:"Small Bucket - 40 Balls",rec:"1001716002",cust:"Walk-In",date:"02/12",time:"09:30",unit:"7.00",disc:"0.00",q:"24",amt:"168.00"},
            ],total:{disc:"0.00",q:"54",amt:"600.00"}},
          ],catTotal:{disc:"0.00",q:"54",amt:"600.00"}},
        ],deptTotal:{disc:"0.00",q:"54",amt:"600.00"}},
      ]},
    ],
  };
  if (id==="clinic_details") return {
    title:"Clinic Details", sub:subFor, type:"clinic_details",
    clinics:[
      {time:"1:00:00PM", series:"Intro to Golf", name:"Class #4 - Chipping & Pitching",
       rows:[{inst:"RedTail Golf Center",cust:"Macy Long",comm:"29.83",rev:"29.83"}],
       totalComm:"29.83", totalRev:"29.83"},
      {time:"9:00:00AM", series:"Form Your Own", name:"Co-ed Class",
       rows:[
         {inst:"RedTail Golf Center",cust:"Richard Maxwell",comm:"29.83",rev:"29.83"},
         {inst:"RedTail Golf Center",cust:"Luca Gorman",comm:"29.83",rev:"29.83"},
         {inst:"RedTail Golf Center",cust:"Isaiah Holt",comm:"29.83",rev:"29.83"},
       ], totalComm:"89.50", totalRev:"89.50"},
      {time:"10:00:00AM", series:"RYG Junior Golf Acade", name:"RedTail Junior Academy",
       rows:[
         {inst:"RedTail Golf Center",cust:"mason Hill",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"Madeleine Hill",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"jordyn kureton",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"bradley nicholls",comm:"14.94",rev:"14.94"},
         {inst:"RedTail Golf Center",cust:"Ryan Poe",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"John Watkins",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"Aurelia Ku",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"Sophelia Ku",comm:"24.90",rev:"24.90"},
       ], totalComm:"189.24", totalRev:"189.24"},
      {time:"11:00:00AM", series:"Intro to Golf", name:"Class #2 - Full Swing Development",
       rows:[
         {inst:"Sean Ryan",cust:"Preston Chand",comm:"29.83",rev:"29.83"},
         {inst:"Sean Ryan",cust:"Tony Chand",comm:"29.83",rev:"29.83"},
         {inst:"Sean Ryan",cust:"susan mcCauley",comm:"29.83",rev:"29.83"},
       ], totalComm:"89.50", totalRev:"89.50"},
      {time:"11:00:00AM", series:"RYG Junior Golf Acade", name:"RedTail Junior Club",
       rows:[
         {inst:"RedTail Golf Center",cust:"Jayden RJC Chon",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"Leo Fei",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"Henry Auten",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"Dylan Mack",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"Wes Perrin",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"Cole Perrin",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"Zachary Peterson",comm:"24.90",rev:"24.90"},
         {inst:"RedTail Golf Center",cust:"Kevin Yuan",comm:"22.95",rev:"22.95"},
       ], totalComm:"197.25", totalRev:"197.25"},
      {time:"11:00:00AM", series:"Form Your Own", name:"Women's Only",
       rows:[
         {inst:"RedTail Golf Center",cust:"Sophiya Vhora",comm:"29.83",rev:"29.83"},
         {inst:"RedTail Golf Center",cust:"lindsay baxter",comm:"29.83",rev:"29.83"},
         {inst:"RedTail Golf Center",cust:"Kai Laing",comm:"29.83",rev:"29.83"},
       ], totalComm:"89.50", totalRev:"89.50"},
      {time:"12:00:00PM", series:"Form Your Own", name:"Co-ed Class",
       rows:[
         {inst:"RedTail Golf Center",cust:"Merlleen Redden",comm:"29.83",rev:"29.83"},
         {inst:"RedTail Golf Center",cust:"David Redden",comm:"29.83",rev:"29.83"},
         {inst:"RedTail Golf Center",cust:"daniel redden",comm:"29.83",rev:"29.83"},
       ], totalComm:"89.50", totalRev:"89.50"},
    ],
    grandComm:"774.32", grandRev:"774.32",
  };

  if (id==="clinic_balances") return {
    title:"Clinic Balance Report", sub:subFor, type:"clinic_balances",
    clinics:[
      {id:"10000088", name:"RYG Golf School - Single Class",
       rows:[
         {cust:"Tomie Schmidt",  custId:"6335", balance:1},
         {cust:"Theresa Reiley", custId:"3308", balance:1},
         {cust:"Comp. Edward Jones",custId:"6013", balance:1},
         {cust:"Howard Trachsec",custId:"4327", balance:1},
         {cust:"Bill Mathey",    custId:"4328", balance:1},
         {cust:"Margaret Earl",  custId:"4329", balance:1},
         {cust:"Gerry Prynn",    custId:"4330", balance:1},
       ]},
      {id:"10000089", name:"RYG Golf School - 4 Classes",
       rows:[
         {cust:"Nelson Smith",   custId:"8358", balance:1},
         {cust:"Wesley King",    custId:"2974", balance:4},
         {cust:"Mark King",      custId:"2973", balance:4},
         {cust:"Keith Larson",   custId:"4076", balance:1},
         {cust:"John Murray",    custId:"4077", balance:1},
         {cust:"Shirley Smith",  custId:"4078", balance:1},
         {cust:"Jan Leendertse", custId:"2954", balance:3},
         {cust:"Andrea Moore",   custId:"7674", balance:4},
         {cust:"Steve Mead",     custId:"7675", balance:4},
       ]},
      {id:"10000090", name:"RYG Golf School - 8 Classes",
       rows:[
         {cust:"Jenny Acker",    custId:"8025", balance:4},
         {cust:"Kathy White",    custId:"7925", balance:5},
         {cust:"Donna Reid",     custId:"7880", balance:5},
         {cust:"Bill Wilson",    custId:"4989", balance:6},
         {cust:"Laurie Jackson", custId:"6965", balance:2},
         {cust:"Elly Branch",    custId:"7174", balance:5},
         {cust:"Diana Lanius",   custId:"4955", balance:2},
         {cust:"Joby Easton",    custId:"3813", balance:3},
         {cust:"Danielle Easton",custId:"5999", balance:4},
       ]},
    ],
  };

  if (id==="customer_sales_history") return {
    title:"Customer Sales History", sub:subFor, type:"customer_sales",
    customers:[
      {id:"100542", name:"Cole Denahan",
       transactions:[{receipt:"800180246",time:"18:39",date:"Saturday, February 28, 2026",
         items:[{sku:"10004728",desc:"Private Individual taken",qty:1,unit:"93.75",disc:"0.00",amt:"93.75",per:"gts"}],
         subtotal:"93.75",tax:"0.00",total:"93.75"}],
       grandTotal:"93.75"},
      {id:"1020", name:"Carl Larsen (RGA)",
       transactions:[{receipt:"460072925",time:"07:42",date:"Saturday, February 28, 2026",
         items:[
           {sku:"20000011",desc:"Greens Fee - 18 Holes Weekend",qty:1,unit:"40.00",disc:"0.00",amt:"40.00",per:"KJT2"},
           {sku:"20000113",desc:"Power Cart - 18 Holes Discounted",qty:1,unit:"19.00",disc:"0.00",amt:"19.00",per:"KJT2"},
         ], subtotal:"59.00",tax:"0.00",total:"59.00"}],
       grandTotal:"59.00"},
      {id:"102896", name:"Oliver Kinkade",
       transactions:[{receipt:"800180242",time:"18:39",date:"Saturday, February 28, 2026",
         items:[{sku:"10004728",desc:"Private Individual taken",qty:1,unit:"80.00",disc:"0.00",amt:"80.00",per:"gts"}],
         subtotal:"80.00",tax:"0.00",total:"80.00"}],
       grandTotal:"80.00"},
      {id:"103429", name:"Caitlin Shoquist",
       transactions:[{receipt:"460073048",time:"12:09",date:"Saturday, February 28, 2026",
         items:[{sku:"11265304",desc:"Nike FN0697-100-25COGRN W A",qty:1,unit:"159.99",disc:"48.00",amt:"111.99",per:"sbs"}],
         subtotal:"111.99",tax:"0.00",total:"111.99"}],
       grandTotal:"111.99"},
      {id:"103703", name:"Ryan Bert",
       transactions:[{receipt:"800180226",time:"18:39",date:"Saturday, February 28, 2026",
         items:[{sku:"10004728",desc:"Private Individual taken",qty:1,unit:"108.75",disc:"0.00",amt:"108.75",per:"acc"}],
         subtotal:"108.75",tax:"0.00",total:"108.75"}],
       grandTotal:"108.75"},
    ],
  };

  // Fallback - should not normally reach here
  return {title:"Report", sub:subFor, type:"deposit", rows:[], grand:"0.00"};
}

// ── Table helpers ─────────────────────────────────────────────────────────────
const TH = ({ch,right,cs,sx={}}) => (
  <th colSpan={cs} style={{padding:"9px 13px",textAlign:right?"right":"left",background:C.headerBg,color:"#fff",fontSize:12,fontWeight:600,letterSpacing:"0.03em",whiteSpace:"nowrap",...sx}}>{ch}</th>
);
const TD = ({ch,right,bold,maroon,red,cs,sx={}}) => (
  <td colSpan={cs} style={{padding:"7px 13px",textAlign:right?"right":"left",fontSize:13,color:red?C.red:maroon?C.maroon:C.text,fontWeight:bold?700:400,borderBottom:`1px solid ${C.borderLight}`,whiteSpace:"nowrap",...sx}}>{ch}</td>
);

function RHdr({title,sub}) {
  return (
    <div style={{marginBottom:22}}>
      <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:8}}>
        <Logo size={50}/>
        <div>
          <div style={{fontSize:21,fontWeight:700,color:C.text,letterSpacing:"-0.01em"}}>{title}</div>
          <div style={{fontSize:13,color:C.textSub,marginTop:2}}>{sub}</div>
        </div>
      </div>
      <div style={{height:2,background:C.maroon,borderRadius:2}}/>
    </div>
  );
}

function DepositRender({d}) {
  const cell = (txt, opts={}) => (
    <td style={{
      padding:"3px 16px 3px 0",
      textAlign: opts.right?"right":"left",
      fontSize:13,
      fontWeight: opts.bold?700:400,
      color: opts.red ? C.red : C.text,
      borderBottom: opts.rule ? `1px solid ${C.text}` : "none",
      whiteSpace:"nowrap",
      width: opts.w||"auto",
    }}>{txt}</td>
  );
  return (
    <div style={{background:"#fff",padding:"32px 40px",fontFamily:"Arial,sans-serif",maxWidth:700}}>
      {/* Header: title left, logo right */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
        <div>
          <div style={{fontSize:26,fontWeight:700,fontStyle:"italic",color:"#1a1a1a",lineHeight:1.1}}>{d.title}</div>
          <div style={{height:2,background:"#1a1a1a",marginTop:6,marginBottom:10,width:"100%"}}/>
          <div style={{fontSize:14,fontWeight:700,color:"#1a1a1a"}}>{d.sub}</div>
        </div>
        <Logo size={80}/>
      </div>

      {/* Spacer */}
      <div style={{height:20}}/>

      {/* Table */}
      <table style={{borderCollapse:"collapse",width:"100%"}}>
        <thead>
          <tr style={{background:"#ffffcc"}}>
            <td style={{padding:"4px 16px 4px 4px",fontWeight:700,fontSize:13,width:"45%"}}>Tender</td>
            <td style={{padding:"4px 16px 4px 0",fontWeight:700,fontSize:13,textAlign:"right",width:"18%"}}>Expected</td>
            <td style={{padding:"4px 16px 4px 0",fontWeight:700,fontSize:13,textAlign:"right",width:"18%"}}>Actual</td>
            <td style={{padding:"4px 0",fontWeight:700,fontSize:13,textAlign:"right",width:"19%"}}>Variance</td>
          </tr>
        </thead>
        <tbody>
          {d.rows.map((r,i)=>{
            const isRule = r.bold;
            return (
              <tr key={i}>
                <td style={{padding:"2px 16px 2px 4px",fontSize:13,fontWeight:r.bold?700:400,borderBottom:isRule?`1px solid #999`:"none"}}>{r.label}</td>
                <td style={{padding:"2px 16px 2px 0",fontSize:13,fontWeight:r.bold?700:400,textAlign:"right",borderBottom:isRule?`1px solid #999`:"none"}}>{r.expected}</td>
                <td style={{padding:"2px 16px 2px 0",fontSize:13,fontWeight:r.bold?700:400,textAlign:"right",borderBottom:isRule?`1px solid #999`:"none"}}>{r.actual}</td>
                <td style={{padding:"2px 0",fontSize:13,fontWeight:r.bold?700:400,textAlign:"right",borderBottom:isRule?`1px solid #999`:"none",color:r.variance&&r.variance.startsWith("-")?C.red:"inherit"}}>{r.variance}</td>
              </tr>
            );
          })}
          {/* spacer */}
          <tr><td colSpan={4} style={{height:16}}></td></tr>
          {/* Grand total row */}
          <tr>
            <td style={{padding:"4px 0",fontSize:15,fontWeight:700,borderTop:`2px solid #1a1a1a`}}>Daily Grand Total</td>
            <td style={{padding:"4px 16px 4px 0",fontSize:15,fontWeight:700,textAlign:"right",borderTop:`2px solid #1a1a1a`}}>{d.grand}</td>
            <td style={{borderTop:`2px solid #1a1a1a`}}></td>
            <td style={{borderTop:`2px solid #1a1a1a`}}></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}


// Shared report header matching deposit style: title-left italic, logo top-right
function RepHdr({title, sub}) {
  return (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4,fontFamily:"Arial,sans-serif"}}>
      <div style={{flex:1}}>
        <div style={{fontSize:26,fontWeight:700,fontStyle:"italic",color:"#1a1a1a",lineHeight:1.1}}>{title}</div>
        <div style={{height:2,background:"#1a1a1a",marginTop:6,marginBottom:10}}/>
        <div style={{fontSize:14,fontWeight:700,color:"#1a1a1a"}}>{sub}</div>
      </div>
      <Logo size={80}/>
    </div>
  );
}

// Shared section heading (italic maroon underline)
function SecHdr({ch}) {
  return <div style={{fontSize:14,fontWeight:700,fontStyle:"italic",color:C.maroon,borderBottom:`1px solid #aaa`,paddingBottom:3,marginBottom:8,marginTop:16}}>{ch}</div>;
}

// Shared table header row (yellow highlight, bold)
function YTH({cols, widths=[]}) {
  return (
    <thead>
      <tr style={{background:"#ffffcc"}}>
        {cols.map((c,i)=>(
          <th key={i} style={{padding:"4px 12px 4px 4px",fontWeight:700,fontSize:13,textAlign:c.right?"right":"left",whiteSpace:"nowrap",width:widths[i]||"auto",fontFamily:"Arial,sans-serif"}}>{c.label}</th>
        ))}
      </tr>
    </thead>
  );
}

// Base TD for report tables
const RTD = ({ch,right,bold,red,maroon,rule,cs,sx={}}) => (
  <td colSpan={cs} style={{padding:"2px 12px 2px 4px",fontSize:13,textAlign:right?"right":"left",fontWeight:bold?700:400,color:red?C.red:maroon?C.maroon:"#1a1a1a",borderBottom:rule?"1px solid #999":"none",whiteSpace:"nowrap",fontFamily:"Arial,sans-serif",...sx}}>{ch}</td>
);

function GreensRender({d}) {
  return (
    <div style={{background:"#fff",padding:"32px 40px",fontFamily:"Arial,sans-serif"}}>
      <RepHdr title={d.title} sub={d.sub}/>
      <div style={{height:20}}/>

      {/* Two column layout */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:32,marginBottom:28}}>
        {/* Greens Fees */}
        <div>
          <SecHdr ch="Greens Fees"/>
          <table style={{borderCollapse:"collapse",width:"100%"}}>
            <YTH cols={[{label:"Description"},{label:"Quan",right:true},{label:"Sales",right:true}]}/>
            <tbody>
              {d.fees.map((r,i)=>(
                <tr key={i}><RTD ch={r.d}/><RTD ch={r.q} right/><RTD ch={r.s} right/></tr>
              ))}
              <tr style={{borderTop:"1px solid #999"}}>
                <RTD ch="" bold/><RTD ch={d.feeTotal.q} right bold/><RTD ch={d.feeTotal.s} right bold/>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Power Carts */}
        <div>
          <SecHdr ch="Power Carts"/>
          <table style={{borderCollapse:"collapse",width:"100%"}}>
            <YTH cols={[{label:"Description"},{label:"Quan",right:true},{label:"Equiv.",right:true},{label:"Sales",right:true}]}/>
            <tbody>
              {d.carts.map((r,i)=>(
                <tr key={i}><RTD ch={r.d}/><RTD ch={r.q} right/><RTD ch={r.e} right/><RTD ch={r.s} right/></tr>
              ))}
              <tr style={{borderTop:"1px solid #999"}}>
                <RTD ch="" bold/><RTD ch={d.cartTotal.q} right bold/><RTD ch={d.cartTotal.e} right bold/><RTD ch={d.cartTotal.s} right bold/>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Revenues */}
      <SecHdr ch="Revenues"/>
      <table style={{borderCollapse:"collapse",width:"55%"}}>
        <YTH cols={[{label:"Department"},{label:"Category"},{label:"Amount",right:true}]}/>
        <tbody>
          {d.rev.map((r,i)=>(
            <tr key={i}>
              <RTD ch={r.dept} bold={r.dr} maroon={r.dr} rule={r.sub}/>
              <RTD ch={r.cat} rule={r.sub}/>
              <RTD ch={r.amt} right bold={r.sub||r.gt} rule={r.sub} sx={{color:r.gt?"#1a1a1a":C.maroon}}/>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InstructorRender({d}) {
  const privCols = [{label:"Student"},{label:"Lesson Time"},{label:"Category"},{label:"Product"},{label:"Quan",right:true},{label:"Revenue",right:true},{label:"Rate",right:true}];
  const lpsCols  = [{label:"Student"},{label:"Date Sold"},{label:"Description"},{label:"Category"},{label:"Product"},{label:"Revenue",right:true},{label:"Quan",right:true}];
  return (
    <div style={{background:"#fff",padding:"32px 40px",fontFamily:"Arial,sans-serif"}}>
      <RepHdr title={d.title} sub={d.sub}/>
      {d.instructors.map((inst,ii)=>(
        <div key={ii} style={{marginBottom:32}}>
          <div style={{height:20}}/>
          {/* Instructor name */}
          <div style={{fontSize:15,fontWeight:700,color:"#1a1a1a",borderBottom:`2px solid #1a1a1a`,paddingBottom:4,marginBottom:10}}>{inst.name}</div>

          {/* Private Instruction */}
          <SecHdr ch="Private Instruction Given"/>
          <table style={{borderCollapse:"collapse",width:"100%"}}>
            <YTH cols={privCols}/>
            <tbody>
              {inst.privRows.map((r,i)=>(
                <tr key={i}>{r.map((v,ci)=><RTD key={ci} ch={v} right={ci>=4}/>)}</tr>
              ))}
              <tr style={{borderTop:"1px solid #999"}}>
                {inst.privTotal.map((v,ci)=><RTD key={ci} ch={v} right={ci>=4} bold/>)}
              </tr>
            </tbody>
          </table>

          {/* LPS */}
          {inst.lpsRows&&inst.lpsRows.length>0&&(<>
            <SecHdr ch="Lessons Sold / LPS"/>
            <table style={{borderCollapse:"collapse",width:"100%"}}>
              <YTH cols={lpsCols}/>
              <tbody>
                {inst.lpsRows.map((r,i)=>(
                  <tr key={i}>{r.map((v,ci)=><RTD key={ci} ch={v} right={ci>=5}/>)}</tr>
                ))}
                <tr style={{borderTop:"1px solid #999"}}>
                  <td colSpan={5} style={{padding:"3px 12px 3px 4px",fontSize:13,fontWeight:700,color:C.maroon,fontFamily:"Arial,sans-serif"}}>{inst.lps}</td>
                  <RTD ch={inst.lpsTotalRev} right bold/>
                  <RTD ch={inst.lpsTotalQ} right bold/>
                </tr>
              </tbody>
            </table>
          </>)}
        </div>
      ))}
    </div>
  );
}

function LessonRender({d}) {
  return (
    <div style={{background:"#fff",padding:"32px 40px",fontFamily:"Arial,sans-serif"}}>
      <RepHdr title={d.title} sub={d.sub}/>
      {d.sections.map((sec,si)=>(
        <div key={si} style={{marginBottom:0}}>
          {/* Section heading with page-break style top border */}
          <div style={{
            marginTop: si===0 ? 24 : 40,
            marginBottom: 12,
            paddingTop: si===0 ? 0 : 16,
            borderTop: si===0 ? "none" : "4px solid #1a1a1a",
          }}>
            <div style={{fontSize:15,fontWeight:700,textAlign:"center",marginBottom:14,background:si===0?"transparent":"#efefef",padding:si===0?"0":"8px",borderRadius:4}}>{sec.heading}</div>
            {/* Column headers */}
            <table style={{borderCollapse:"collapse",width:"100%",fontSize:11}}>
              <thead>
                <tr style={{borderBottom:"2px solid #1a1a1a"}}>
                  <th style={{textAlign:"left",padding:"3px 6px",fontWeight:700,width:"22%"}}>
                    <div style={{color:C.maroon,fontWeight:700,marginBottom:2}}>Instructor</div>
                    <div>Lesson Date/Time</div>
                  </th>
                  <th style={{textAlign:"left",padding:"3px 6px",fontWeight:700,width:"7%"}}>Cust#</th>
                  <th style={{textAlign:"left",padding:"3px 6px",fontWeight:700,width:"16%"}}>Customer Name</th>
                  <th style={{textAlign:"left",padding:"3px 6px",fontWeight:700,width:"16%"}}>Date/Time Process</th>
                  <th style={{textAlign:"right",padding:"3px 6px",fontWeight:700,width:"10%"}}>
                    <div style={{marginBottom:2}}>Scheduled</div>
                    <div>Trans#</div>
                  </th>
                  <th style={{textAlign:"left",padding:"3px 6px",fontWeight:700,width:"16%"}}>Date/Time</th>
                  <th style={{textAlign:"left",padding:"3px 6px",fontWeight:700,width:"5%"}}>By</th>
                </tr>
              </thead>
            </table>
          </div>
          {/* Instructors */}
          {sec.instructors.map((inst,ii)=>(
            <div key={ii} style={{marginBottom:14}}>
              <div style={{fontSize:12,fontWeight:700,color:C.maroon,margin:"10px 0 3px 0"}}>{inst.name}</div>
              <table style={{borderCollapse:"collapse",width:"100%",fontSize:11}}>
                <tbody>
                  {inst.lessons.map((l,li)=>(
                    <tr key={li} style={{background:li%2===0?"transparent":"#f9f9f9"}}>
                      <td style={{padding:"2px 6px",width:"22%",paddingLeft:18}}>{l.t}</td>
                      <td style={{padding:"2px 6px",width:"7%"}}>{l.c}</td>
                      <td style={{padding:"2px 6px",width:"16%"}}>{l.nm}</td>
                      <td style={{padding:"2px 6px",width:"16%"}}>{l.proc}</td>
                      <td style={{padding:"2px 6px",width:"10%",textAlign:"right"}}>{l.trans}</td>
                      <td style={{padding:"2px 6px",width:"16%"}}>{l.sched}</td>
                      <td style={{padding:"2px 6px",width:"5%"}}>{l.by}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function EmpSalesRender({d}) {
  const cols = [{label:"SKU"},{label:"Description"},{label:"Receipt #"},{label:"Customer"},{label:"Date"},{label:"Time"},{label:"Unit",right:true},{label:"Disc",right:true},{label:"Quan",right:true},{label:"Amount",right:true}];
  return (
    <div style={{background:"#fff",padding:"32px 40px",fontFamily:"Arial,sans-serif"}}>
      <RepHdr title={d.title} sub={d.sub}/>
      {d.employees.map((emp,ei)=>(
        <div key={ei} className="report-page" style={{marginBottom:28,paddingBottom:28,borderBottom:ei<d.employees.length-1?`2px dashed ${C.borderLight}`:"none"}}>
          <div style={{height:16}}/>
          <div style={{fontSize:13,fontWeight:400,color:"#6b7280",marginBottom:10}}>Department / Category / Product</div>
          <div style={{fontSize:14,fontWeight:400,color:"#6b7280",marginBottom:8}}>{emp.name}</div>
          <table style={{borderCollapse:"collapse",width:"100%"}}>
            <YTH cols={cols}/>
            <tbody>
              {emp.departments.map((dept,di)=>(
                <React.Fragment key={"d"+di}>
                  <tr><td colSpan={10} style={{padding:"5px 4px",fontWeight:700,color:C.maroon,fontSize:13,fontStyle:"italic",fontFamily:"Arial,sans-serif"}}>{dept.dept}</td></tr>
                  {dept.categories.map((cat,ci)=>(
                    <React.Fragment key={"c"+ci}>
                      <tr><td colSpan={10} style={{padding:"4px 4px 4px 16px",fontWeight:600,color:"#6b7280",fontSize:12,fontFamily:"Arial,sans-serif"}}>{cat.cat}</td></tr>
                      {cat.products.map((prod,pi)=>(
                        <React.Fragment key={"p"+pi}>
                          <tr><td colSpan={10} style={{padding:"3px 4px 3px 32px",fontWeight:400,color:"#6b7280",fontSize:12,fontStyle:"italic",fontFamily:"Arial,sans-serif"}}>{prod.prod}</td></tr>
                          {prod.rows.map((r,ri)=>(
                            <tr key={"r"+ri}>
                              <RTD ch={r.sku} sx={{paddingLeft:32}}/><RTD ch={r.desc}/><RTD ch={r.rec}/><RTD ch={r.cust}/>
                              <RTD ch={r.date}/><RTD ch={r.time}/>
                              <RTD ch={r.unit} right/><RTD ch={r.disc} right/>
                              <RTD ch={r.q} right red={String(r.q).startsWith("-")}/>
                              <RTD ch={r.amt} right red={String(r.amt).startsWith("-")}/>
                            </tr>
                          ))}
                          <tr style={{borderTop:"1px solid #ccc"}}>
                            <td colSpan={7} style={{padding:"3px 4px 3px 32px",fontSize:12,color:"#6b7280",fontFamily:"Arial,sans-serif"}}>Product Totals for: {prod.prod}</td>
                            <RTD ch={prod.total.disc} right bold/><RTD ch={prod.total.q} right bold/><RTD ch={prod.total.amt} right bold maroon/>
                          </tr>
                        </React.Fragment>
                      ))}
                      <tr style={{borderTop:"1px solid #aaa"}}>
                        <td colSpan={7} style={{padding:"3px 4px 3px 16px",fontSize:12,fontWeight:700,color:C.accent,fontFamily:"Arial,sans-serif"}}>Category Totals for: {cat.cat}</td>
                        <RTD ch={cat.catTotal.disc} right bold/><RTD ch={cat.catTotal.q} right bold/><RTD ch={cat.catTotal.amt} right bold sx={{color:C.accent}}/>
                      </tr>
                    </React.Fragment>
                  ))}
                  <tr style={{borderTop:"2px solid #1a1a1a"}}>
                    <td colSpan={7} style={{padding:"4px 4px",fontSize:13,fontWeight:700,color:C.maroon,fontFamily:"Arial,sans-serif"}}>Department Totals for: {dept.dept}</td>
                    <RTD ch={dept.deptTotal.disc} right bold maroon/><RTD ch={dept.deptTotal.q} right bold maroon/><RTD ch={dept.deptTotal.amt} right bold maroon/>
                  </tr>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}


function DailyActivityRender({d}) {
  const maxVal = Math.max(...d.chartData.map(c=>c.value));
  const chartH = 160;

  const DeptTable = ({sections, totalQ, totalS, locLabel="Department"}) => (
    <table style={{borderCollapse:"collapse",width:"100%",fontFamily:"Arial,sans-serif"}}>
      <thead>
        <tr style={{background:"#ffffcc"}}>
          <td style={{padding:"4px 8px 4px 4px",fontWeight:700,fontSize:12,width:"30%"}}>{locLabel}</td>
          <td style={{padding:"4px 8px 4px 4px",fontWeight:700,fontSize:12,width:"35%"}}>Category</td>
          <td style={{padding:"4px 8px 4px 0",fontWeight:700,fontSize:12,textAlign:"right",width:"17%"}}>Quantity</td>
          <td style={{padding:"4px 0",fontWeight:700,fontSize:12,textAlign:"right",width:"18%"}}>Sales</td>
        </tr>
      </thead>
      <tbody>
        {sections.map((sec,si)=>(
          <React.Fragment key={si}>
            {sec.cats.map((cat,ci)=>(
              <tr key={ci}>
                <td style={{padding:"1px 8px 1px 4px",fontSize:12,color:C.maroon,fontWeight:ci===0?700:400,verticalAlign:"top"}}>
                  {ci===0?(sec.dept||sec.loc):""}
                </td>
                <td style={{padding:"1px 8px 1px 4px",fontSize:12,color:"#cc44aa"}}>{cat.cat}</td>
                <td style={{padding:"1px 8px 1px 0",fontSize:12,textAlign:"right"}}>{cat.q}</td>
                <td style={{padding:"1px 0",fontSize:12,textAlign:"right"}}>{cat.s}</td>
              </tr>
            ))}
            <tr style={{borderTop:"1px solid #aaa"}}>
              <td style={{padding:"2px 4px"}}></td>
              <td></td>
              <td style={{padding:"2px 8px 2px 0",fontSize:12,fontWeight:700,textAlign:"right"}}>{sec.totalQ}</td>
              <td style={{padding:"2px 0",fontSize:12,fontWeight:700,textAlign:"right"}}>{sec.totalS}</td>
            </tr>
          </React.Fragment>
        ))}
        <tr style={{borderTop:"2px solid #555"}}>
          <td style={{padding:"3px 4px",fontSize:12,fontWeight:700,color:"#cc44aa"}}></td>
          <td></td>
          <td style={{padding:"3px 8px 3px 0",fontSize:12,fontWeight:700,textAlign:"right",color:"#cc44aa"}}>{totalQ}</td>
          <td style={{padding:"3px 0",fontSize:12,fontWeight:700,textAlign:"right",color:"#cc44aa"}}>{totalS}</td>
        </tr>
      </tbody>
    </table>
  );

  return (
    <div style={{background:"#fff",padding:"32px 40px",fontFamily:"Arial,sans-serif"}}>
      {/* Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
        <div>
          <div style={{fontSize:26,fontWeight:700,fontStyle:"italic",color:"#1a1a1a",lineHeight:1.1}}>{d.title}</div>
          <div style={{height:2,background:"#1a1a1a",marginTop:6,marginBottom:10}}/>
          <div style={{fontSize:14,fontWeight:700,color:"#1a1a1a"}}>{d.sub}</div>
        </div>
        <Logo size={80}/>
      </div>

      <div style={{height:24}}/>

      {/* Top two columns: Club House Revenue + Pre-Paids */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:32,marginBottom:28,alignItems:"start"}}>
        <div>
          <div style={{fontSize:14,fontWeight:700,color:C.maroon,marginBottom:6}}>Club House Revenue</div>
          <DeptTable sections={d.clubHouse} totalQ={d.clubHouseTotalQ} totalS={d.clubHouseTotalS}/>
        </div>
        <div>
          <div style={{fontSize:14,fontWeight:700,color:C.maroon,marginBottom:6}}>Club House Pre-Paids</div>
          <DeptTable sections={d.prepaids} totalQ={d.prepaidsTotalQ} totalS={d.prepaidsTotalS}/>
        </div>
      </div>

      {/* Bottom two columns: Food Service + Bar Chart */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:32,marginBottom:28,alignItems:"start"}}>
        <div>
          <div style={{fontSize:14,fontWeight:700,color:C.maroon,marginBottom:6}}>Food Service</div>
          <DeptTable sections={d.foodService} totalQ={d.foodTotalQ} totalS={d.foodTotalS} locLabel="Location"/>
        </div>

        {/* Bar chart */}
        <div>
          <div style={{fontSize:15,fontWeight:700,color:C.maroon,textAlign:"center",marginBottom:8,fontStyle:"italic"}}>Revenue by<br/>Department</div>
          <div style={{display:"flex",alignItems:"flex-end",gap:2,height:chartH,borderBottom:"1px solid #333",borderLeft:"1px solid #333",padding:"0 8px",position:"relative"}}>
            {/* Y axis labels */}
            {[0,2,4,6,8,10,12,14].reverse().map((v,i)=>(
              <div key={i} style={{position:"absolute",left:-36,fontSize:9,color:"#555",top:(i/7)*chartH-6}}>{v}K</div>
            ))}
            {d.chartData.map((bar,i)=>(
              <div key={i} style={{display:"flex",flexDirection:"column",alignItems:"center",flex:1}}>
                <div style={{width:"70%",background:bar.color,height:Math.round((bar.value/maxVal)*chartH)}}/>
              </div>
            ))}
          </div>
          {/* X axis labels */}
          <div style={{display:"flex",gap:2,padding:"4px 8px 0"}}>
            {d.chartData.map((bar,i)=>(
              <div key={i} style={{flex:1,textAlign:"center",fontSize:9,color:"#333",lineHeight:1.2}}>{bar.label.replace(" ","\n")}</div>
            ))}
          </div>
          {/* Legend */}
          <div style={{marginTop:12,display:"flex",flexDirection:"column",gap:2,paddingLeft:8}}>
            {d.chartData.map((bar,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:5,fontSize:10}}>
                <div style={{width:10,height:10,background:bar.color,flexShrink:0}}/>
                <span>{bar.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Totals footer */}
      <div style={{borderTop:"1px solid #aaa",paddingTop:8,marginTop:8}}>
        <table style={{borderCollapse:"collapse",width:"60%",marginLeft:"auto"}}>
          <tbody>
            <tr>
              <td style={{padding:"2px 16px 2px 0",fontSize:13,fontWeight:400}}>Total Revenue</td>
              <td style={{padding:"2px 16px 2px 0",fontSize:13,textAlign:"right"}}>{d.totalRevQ}</td>
              <td style={{padding:"2px 0",fontSize:13,textAlign:"right"}}>{d.totalRevS}</td>
            </tr>
            <tr>
              <td style={{padding:"2px 16px 2px 0",fontSize:13,fontWeight:400}}>Total Pre-Paids</td>
              <td style={{padding:"2px 16px 2px 0",fontSize:13,textAlign:"right"}}>{d.totalPreQ}</td>
              <td style={{padding:"2px 0",fontSize:13,textAlign:"right"}}>{d.totalPreS}</td>
            </tr>
            <tr style={{borderTop:"2px solid #333"}}>
              <td style={{padding:"4px 16px 4px 0",fontSize:14,fontWeight:700}}>Grand Total:</td>
              <td style={{padding:"4px 16px 4px 0",fontSize:14,fontWeight:700,textAlign:"right"}}>{d.grandQ}</td>
              <td style={{padding:"4px 0",fontSize:14,fontWeight:700,textAlign:"right"}}>{d.grandS}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}


function ClinicDetailsRender({d}) {
  return (
    <div style={{background:"#fff",padding:"32px 40px",fontFamily:"Arial,sans-serif"}}>
      <RepHdr title={d.title} sub={d.sub}/>
      <div style={{height:20}}/>
      {d.clinics.map((c,ci)=>(
        <div key={ci} className="report-page" style={{marginBottom:24,paddingBottom:16,borderBottom:`1px dashed ${C.borderLight}`}}>
          <div style={{fontSize:13,fontWeight:700,color:"#1a1a1a",marginBottom:2}}>
            {d.sub.replace("For ","")} {c.time}{" "}<span style={{fontStyle:"italic"}}>{c.series}</span>{" "}{c.name}
          </div>
          <table style={{borderCollapse:"collapse",width:"100%"}}>
            <thead>
              <tr style={{background:"#ffffcc"}}>
                <td style={{padding:"4px 12px 4px 4px",fontWeight:700,fontSize:12,width:"35%"}}>Instructor</td>
                <td style={{padding:"4px 12px 4px 4px",fontWeight:700,fontSize:12,width:"35%"}}>Customer</td>
                <td style={{padding:"4px 12px 4px 0",fontWeight:700,fontSize:12,textAlign:"right",width:"15%"}}>Commission</td>
                <td style={{padding:"4px 0",fontWeight:700,fontSize:12,textAlign:"right",width:"15%"}}>Revenue</td>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r,ri)=>(
                <tr key={ri}>
                  <RTD ch={r.inst}/>
                  <RTD ch={r.cust}/>
                  <RTD ch={r.comm} right/>
                  <RTD ch={r.rev} right/>
                </tr>
              ))}
              <tr style={{borderTop:"1px solid #aaa"}}>
                <td colSpan={2} style={{padding:"3px 4px",fontSize:12,fontWeight:700,fontFamily:"Arial,sans-serif"}}>Clinic Totals:</td>
                <RTD ch={c.totalComm} right bold/>
                <RTD ch={c.totalRev} right bold/>
              </tr>
            </tbody>
          </table>
        </div>
      ))}
      <div style={{borderTop:"2px solid #1a1a1a",marginTop:8,paddingTop:8}}>
        <table style={{borderCollapse:"collapse",width:"40%",marginLeft:"auto"}}>
          <tbody>
            <tr>
              <td style={{padding:"3px 16px 3px 0",fontSize:14,fontWeight:700}}>Grand Total:</td>
              <td style={{padding:"3px 16px 3px 0",fontSize:14,fontWeight:700,textAlign:"right"}}>{d.grandComm}</td>
              <td style={{padding:"3px 0",fontSize:14,fontWeight:700,textAlign:"right"}}>{d.grandRev}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ClinicBalancesRender({d}) {
  return (
    <div style={{background:"#fff",padding:"32px 40px",fontFamily:"Arial,sans-serif"}}>
      <RepHdr title={d.title} sub={d.sub}/>
      <div style={{height:20}}/>
      {d.clinics.map((c,ci)=>(
        <div key={ci} className="report-page" style={{marginBottom:24,paddingBottom:16,borderBottom:`1px dashed ${C.borderLight}`}}>
          <div style={{display:"flex",gap:16,alignItems:"baseline",marginBottom:6}}>
            <span style={{fontSize:13,fontWeight:700,color:C.maroon}}>{c.id}</span>
            <span style={{fontSize:13,fontWeight:700,color:"#1a1a1a"}}>{c.name}</span>
          </div>
          <table style={{borderCollapse:"collapse",width:"60%"}}>
            <thead>
              <tr style={{background:"#ffffcc"}}>
                <td style={{padding:"4px 12px 4px 4px",fontWeight:700,fontSize:12,width:"15%"}}>Cust ID</td>
                <td style={{padding:"4px 12px 4px 4px",fontWeight:700,fontSize:12,width:"65%"}}>Customer</td>
                <td style={{padding:"4px 0",fontWeight:700,fontSize:12,textAlign:"right",width:"20%"}}>Balance</td>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r,ri)=>(
                <tr key={ri}>
                  <RTD ch={r.custId}/>
                  <RTD ch={r.cust}/>
                  <RTD ch={r.balance} right/>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

function CustomerSalesRender({d}) {
  return (
    <div style={{background:"#fff",padding:"32px 40px",fontFamily:"Arial,sans-serif"}}>
      <RepHdr title={d.title} sub={d.sub}/>
      <div style={{height:20}}/>
      {d.customers.map((cust,ci)=>(
        <div key={ci} className="report-page" style={{marginBottom:28,paddingBottom:28,borderBottom:`2px dashed ${C.borderLight}`}}>
          <div style={{fontSize:14,fontWeight:700,color:C.maroon,marginBottom:8,borderBottom:`1px solid #ccc`,paddingBottom:4}}>
            {cust.id} - {cust.name}
          </div>
          {cust.transactions.map((tx,ti)=>(
            <div key={ti} style={{marginBottom:12,paddingLeft:8}}>
              <div style={{display:"flex",gap:16,fontSize:12,color:"#555",marginBottom:4}}>
                <span style={{fontWeight:700}}>{tx.receipt}</span>
                <span>{tx.time}</span>
                <span>{tx.date}</span>
              </div>
              <table style={{borderCollapse:"collapse",width:"100%"}}>
                <thead>
                  <tr style={{background:"#ffffcc"}}>
                    <td style={{padding:"4px 12px 4px 4px",fontWeight:700,fontSize:12,width:"12%"}}>SKU</td>
                    <td style={{padding:"4px 12px 4px 4px",fontWeight:700,fontSize:12,width:"35%"}}>Description</td>
                    <td style={{padding:"4px 12px 4px 0",fontWeight:700,fontSize:12,textAlign:"right",width:"8%"}}>Qty</td>
                    <td style={{padding:"4px 12px 4px 0",fontWeight:700,fontSize:12,textAlign:"right",width:"12%"}}>Unit Price</td>
                    <td style={{padding:"4px 12px 4px 0",fontWeight:700,fontSize:12,textAlign:"right",width:"10%"}}>Disc</td>
                    <td style={{padding:"4px 12px 4px 0",fontWeight:700,fontSize:12,textAlign:"right",width:"12%"}}>Amount</td>
                    <td style={{padding:"4px 0",fontWeight:700,fontSize:12,width:"11%"}}>Sales Per.</td>
                  </tr>
                </thead>
                <tbody>
                  {tx.items.map((item,ii)=>(
                    <tr key={ii}>
                      <RTD ch={item.sku}/>
                      <RTD ch={item.desc}/>
                      <RTD ch={item.qty} right/>
                      <RTD ch={item.unit} right/>
                      <RTD ch={item.disc} right/>
                      <RTD ch={item.amt} right/>
                      <RTD ch={item.per}/>
                    </tr>
                  ))}
                  <tr style={{borderTop:"1px solid #aaa"}}>
                    <td colSpan={2} style={{padding:"2px 4px",fontSize:12,fontFamily:"Arial,sans-serif"}}>Sub Total</td>
                    <td style={{padding:"2px 12px 2px 0",fontSize:12,textAlign:"right",fontFamily:"Arial,sans-serif"}}>{tx.items.reduce((a,i)=>a+parseInt(i.qty),0)}</td>
                    <td colSpan={2}></td>
                    <RTD ch={tx.subtotal} right bold/>
                    <td></td>
                  </tr>
                  <tr>
                    <td colSpan={5} style={{padding:"1px 4px",fontSize:12,fontFamily:"Arial,sans-serif"}}>Tax</td>
                    <RTD ch={tx.tax} right/><td></td>
                  </tr>
                  <tr>
                    <td colSpan={5} style={{padding:"1px 4px",fontSize:12,fontWeight:700,fontFamily:"Arial,sans-serif"}}>Grand Total</td>
                    <RTD ch={tx.total} right bold/><td></td>
                  </tr>
                </tbody>
              </table>
            </div>
          ))}
          <div style={{fontSize:12,fontWeight:700,color:"#1a1a1a",textAlign:"right",borderTop:"1px solid #aaa",paddingTop:4}}>
            Customer Grand Total: {cust.name}{"  "}{cust.grandTotal}
          </div>
          <div style={{fontSize:10,color:"#888",marginTop:4,fontStyle:"italic"}}>
            note: Customer Grand Total is all retail sales, tokens redeemed and lessons taken. It does not include any plan balances.
          </div>
        </div>
      ))}
    </div>
  );
}

function ReportView({data}) {
  switch(data.type) {
    case "deposit":          return <DepositRender d={data}/>;
    case "greens":           return <GreensRender d={data}/>;
    case "instructor":       return <InstructorRender d={data}/>;
    case "lessons":          return <LessonRender d={data}/>;
    case "employee_sales":   return <EmpSalesRender d={data}/>;
    case "daily_activity":   return <DailyActivityRender d={data}/>;
    case "clinic_details":   return <ClinicDetailsRender d={data}/>;
    case "clinic_balances":  return <ClinicBalancesRender d={data}/>;
    case "customer_sales":   return <CustomerSalesRender d={data}/>;
    default:                 return <DepositRender d={data}/>;
  }
}

// ── Back Office ───────────────────────────────────────────────────────────────
const NAV = ["Main Screen","Employee Information","Customer Information","Hours Worked","Inventory","Vendor Information","Ordering","Receiving","System Administration"];
const BTNS = [
  {l:"Reporting",active:true},
  {l:"Ordering"},{l:"Receiving"},{l:"Inventory"},
  {l:"Customer\nInformation"},{l:"Employee\nInformation"},
  {l:"Employee\nHours Worked"},{l:"Vendor\nInformation"},
  {l:"System\nAdministration"},{l:"POS\nSetup",dim:true},
  {l:"Station\nSetup"},{l:"Receipts\nSetup",dim:true},
];

function BackOffice({onReport}) {
  const [bouncing, setBouncing] = useState(false);

  const handleReportClick = () => {
    setBouncing(true);
    setTimeout(() => { setBouncing(false); onReport(); }, 380);
  };

  return (
    <div style={{minHeight:"100vh",background:C.boBackground,display:"flex",flexDirection:"column"}}>
      <div style={{height:44,background:C.boHeader,borderBottom:`1px solid ${C.boBorder}`,display:"flex",alignItems:"center",paddingLeft:12,paddingRight:16,gap:9,boxShadow:"0 1px 2px rgba(0,0,0,0.07)",flexShrink:0}}>
        <Logo size={26}/>
        <span style={{fontSize:14,fontWeight:500,color:"#2a2a2a"}}>RedTail</span>
        <span style={{fontSize:14,color:"#bbb",margin:"0 3px"}}>|</span>
        <span style={{fontSize:14,fontWeight:500,color:"#2a2a2a"}}>Back Office</span>
        <span style={{fontSize:14,color:"#bbb",margin:"0 4px"}}>—</span>
        <span style={{fontSize:14,color:"#777"}}>wsg</span>
        <div style={{marginLeft:"auto"}}>
          <button style={{padding:"5px 16px",borderRadius:6,border:"1px solid #c0c0c0",background:"linear-gradient(180deg,#f8f8f8,#e8e8e8)",fontSize:13,cursor:"pointer",color:"#333"}}>Logout</button>
        </div>
      </div>
      <div style={{display:"flex",flex:1}}>
        <div style={{width:220,background:C.boSidebar,borderRight:`1px solid ${C.boBorder}`,flexShrink:0}}>
          <button style={{padding:"5px 10px",width:44,background:C.boHeader,border:"none",borderBottom:`1px solid ${C.boBorder}`,cursor:"pointer",fontSize:15,color:"#888"}}>«</button>
          {NAV.map((n,i)=>(
            <button key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",padding:"10px 16px",border:"none",borderBottom:`1px solid ${C.boBorder}`,textAlign:"left",fontSize:13,cursor:"pointer",background:i===0?C.boActive:"transparent",color:i===0?"#fff":"#333"}}>
              {n}{n==="System Administration"&&<span style={{fontSize:11}}>▾</span>}
            </button>
          ))}
        </div>
        <div style={{flex:1,padding:"36px 44px"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
            {BTNS.map((b,i)=>(
              <button key={i}
                onClick={b.active?handleReportClick:undefined}
                className={b.active&&bouncing?"btn-bounce":""}
                style={{
                  padding:"26px 14px",borderRadius:10,textAlign:"center",
                  whiteSpace:"pre-line",lineHeight:1.35,
                  border:`1.5px solid ${b.dim?"#d0d3d8":"#c0c3c8"}`,
                  background:b.dim?"linear-gradient(180deg,#ececee,#e0e1e4)":"linear-gradient(180deg,#f5f5f7,#e8e9ec)",
                  color:b.dim?"#b0b3b8":"#2a2a2a",
                  fontSize:15,fontWeight:b.active?600:500,
                  cursor:b.active?"pointer":"default",
                  boxShadow:b.dim?"none":"0 2px 4px rgba(0,0,0,0.07)",
                  transition:"box-shadow 0.12s, transform 0.12s",
                }}
                onMouseEnter={e=>{if(b.active){e.currentTarget.style.boxShadow="0 4px 14px rgba(0,0,0,0.14)";e.currentTarget.style.transform="translateY(-1px)";}}}
                onMouseLeave={e=>{if(b.active){e.currentTarget.style.boxShadow="0 2px 4px rgba(0,0,0,0.07)";e.currentTarget.style.transform="none";}}}
              >{b.l}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function Modal({onClose,onRun,initialSel=null,initialCriteria=[]}) {
  const [expanded,setExpanded] = useState(()=>{
    if(initialSel) {
      // auto-expand the module that contains the initial selection
      const found = TREE.find(t=>t.reports.some(r=>r.id===initialSel.id));
      return found ? {[found.mod]:true} : {};
    }
    return {};
  });
  const [sel,setSel] = useState(initialSel);
  const [criteria,setCriteria] = useState(initialCriteria);
  const [fld,setFld] = useState(COMMON_FIELDS[0]);
  const [op,setOp] = useState("Equal to");
  const [val,setVal] = useState("");
  const [printTo,setPrintTo] = useState("Screen");
  const [use,setUse] = useState("And");
  const [cal,setCal] = useState(false);
  const calRef = useRef(null);
  useEffect(()=>{
    if(!cal) return;
    const handler = (e)=>{ if(calRef.current && !calRef.current.contains(e.target)) setCal(false); };
    document.addEventListener("mousedown", handler);
    return ()=>document.removeEventListener("mousedown", handler);
  },[cal]);
  const [calM,setCalM] = useState(()=>{ const t=new Date(); return new Date(t.getFullYear(),t.getMonth()); });
  const [running,setRunning] = useState(false);

  const pick = r => { setSel(r); setCriteria([]); setFld(COMMON_FIELDS[0]); };
  const addC = () => {
    if(!fld||!val) return;
    setCriteria(p=>[...p,{fld,op,val}]);
    setVal("");
  };
  const delC = i => setCriteria(p=>p.filter((_,x)=>x!==i));
  const isDate = fld==="DRAWER_DATE";
  const days = new Date(calM.getFullYear(),calM.getMonth()+1,0).getDate();
  const first = new Date(calM.getFullYear(),calM.getMonth(),1).getDay();
  const pickDay = d => {
    const m=String(calM.getMonth()+1).padStart(2,"0"),y=calM.getFullYear();
    setVal(`${m}/${String(d).padStart(2,"0")}/${y}`);
    setCal(false);
  };
  const today = new Date();
  const isToday = (day) => calM.getFullYear()===today.getFullYear()&&calM.getMonth()===today.getMonth()&&day===today.getDate();
  const selectedDay = val ? parseInt(val.split("/")[1],10) : null;
  const selectedMonth = val ? parseInt(val.split("/")[0],10)-1 : -1;
  const selectedYear = val ? parseInt(val.split("/")[2],10) : -1;
  const isSelected = (day) => selectedDay===day && calM.getMonth()===selectedMonth && calM.getFullYear()===selectedYear;

  const run = () => {
    if(!sel||running||(criteria.length===0&&!val.trim())) return;
    setRunning(true);
    setTimeout(()=>{ onRun(buildReport(sel.id,criteria,val),criteria,sel,criteria); setRunning(false); },450);
  };
  const canRun = sel && (criteria.length>0||val.trim()) && !running;

  return (
    <div style={{position:"fixed",inset:0,zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.42)",backdropFilter:"blur(4px)"}}/>
      <div style={{position:"relative",zIndex:1,width:"min(980px,96vw)",height:"min(720px,90vh)",background:C.bg,borderRadius:16,boxShadow:C.shadowLg,display:"flex",flexDirection:"column",overflow:"hidden",animation:"mIn 0.18s ease"}}>

        {/* Header */}
        <div style={{height:46,background:C.boHeader,borderBottom:`1px solid ${C.boBorder}`,display:"flex",alignItems:"center",paddingLeft:12,paddingRight:14,gap:9,flexShrink:0}}>
          <Logo size={26}/>
          <span style={{fontSize:14,fontWeight:500,color:"#2a2a2a"}}>RedTail Golf</span>
          <span style={{fontSize:14,color:"#bbb",margin:"0 3px"}}>|</span>
          <span style={{fontSize:14,fontWeight:500,color:"#2a2a2a"}}>Reports Manager</span>
          <button onClick={onClose} style={{marginLeft:"auto",width:26,height:26,borderRadius:"50%",border:`1px solid ${C.border}`,background:C.surface,cursor:"pointer",fontSize:18,color:C.textSub,display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1,padding:0}}>×</button>
        </div>

        {/* Body: sidebar + right panel */}
        <div style={{display:"flex",flex:1,overflow:"hidden"}}>

          {/* Left: report tree */}
          <div style={{width:166,background:C.surface,borderRight:`1px solid ${C.border}`,overflowY:"auto",flexShrink:0}}>
            <div style={{padding:"9px 13px",fontSize:10,fontWeight:700,color:"#aaa",letterSpacing:"0.08em",textTransform:"uppercase"}}>Reports</div>
            <div style={{padding:5,flex:1}}>
              {TREE.map(({mod,reports})=>(
                <div key={mod}>
                  <button onClick={()=>setExpanded(p=>({...p,[mod]:!p[mod]}))} style={{width:"100%",textAlign:"left",padding:"7px 10px",borderRadius:C.radiusSm,border:"none",background:"transparent",cursor:"pointer",display:"flex",alignItems:"center",gap:4,fontSize:12,fontWeight:600,color:C.text}}>
                    <span style={{fontSize:8,color:C.textMuted,width:9,display:"inline-block"}}>{expanded[mod]?"▼":"▶"}</span>{mod}
                  </button>
                  {expanded[mod]&&(
                    <div style={{paddingLeft:9}}>
                      {reports.map(r=>(
                        <button key={r.id} onClick={()=>pick(r)} style={{width:"100%",textAlign:"left",padding:"6px 10px",borderRadius:C.radiusSm,border:"none",background:sel&&sel.id===r.id?C.maroonSoft:"transparent",cursor:"pointer",fontSize:12,color:sel&&sel.id===r.id?C.maroon:C.textSub,fontWeight:sel&&sel.id===r.id?600:400,display:"block"}}>
                          {r.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: criteria builder */}
          <div style={{flex:1,overflowY:"auto",padding:18,display:"flex",flexDirection:"column",gap:0}}>
            <div style={{display:"flex",flexDirection:"column",gap:14,height:"100%"}}>

              {/* Report label + Print To */}
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{width:3,height:16,borderRadius:2,background:C.maroon}}/>
                  <span style={{fontSize:13,fontWeight:700,color:C.text}}>{sel?sel.label:"No report selected"}</span>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:12,color:C.textSub,fontWeight:500}}>Print To</span>
                  {["Screen","Printer"].map(o=>(
                    <button key={o} onClick={()=>setPrintTo(o)} style={{
                      padding:"4px 14px",borderRadius:C.pill,
                      border:`1.5px solid ${printTo===o?C.accent:C.border}`,
                      background:printTo===o?C.accentSoft:"transparent",
                      color:printTo===o?C.accent:C.textSub,
                      fontSize:12,fontWeight:printTo===o?600:400,cursor:"pointer"
                    }}>{o}</button>
                  ))}
                </div>
              </div>

              {/* Selection Criteria label */}
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:-4}}>
                <span style={{fontSize:11,fontWeight:700,color:C.textSub,textTransform:"uppercase",letterSpacing:"0.05em"}}>Selection Criteria</span>
              </div>

              {/* Criteria row builder */}
              <div style={{background:C.surface,borderRadius:C.radiusSm,padding:14,border:`1px solid ${C.border}`,opacity:sel?1:0.5}}>
                <div style={{display:"flex",gap:9,alignItems:"flex-end",flexWrap:"wrap"}}>

                  {/* Field */}
                  <div style={{flex:"1 1 150px"}}>
                    <div style={{fontSize:10,fontWeight:700,color:C.textSub,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.05em"}}>Field</div>
                    <select value={fld} onChange={e=>setFld(e.target.value)} style={{width:"100%",padding:"7px 9px",borderRadius:C.radiusSm,border:`1.5px solid ${C.border}`,fontSize:13,color:C.text}} disabled={!sel}>
                      {COMMON_FIELDS.map(f=><option key={f}>{f}</option>)}
                    </select>
                  </div>

                  {/* Operator */}
                  <div style={{flex:"1 1 140px"}}>
                    <div style={{fontSize:10,fontWeight:700,color:C.textSub,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.05em"}}>Operator</div>
                    <select value={op} onChange={e=>setOp(e.target.value)} style={{width:"100%",padding:"7px 9px",borderRadius:C.radiusSm,border:`1.5px solid ${C.border}`,fontSize:13,color:C.text}} disabled={!sel}>
                      {OPS.map(o=><option key={o}>{o}</option>)}
                    </select>
                  </div>

                  {/* Value + calendar */}
                  <div style={{flex:"1 1 150px",position:"relative"}}>
                    <div style={{fontSize:10,fontWeight:700,color:C.textSub,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.05em"}}>Value</div>
                    <div style={{display:"flex",gap:5}}>
                      <input value={val} onChange={e=>setVal(e.target.value)}
                        placeholder={isDate?"MM/DD/YYYY":"Enter value..."}
                        onKeyDown={e=>e.key==="Enter"&&addC()}
                        style={{flex:1,padding:"7px 9px",borderRadius:C.radiusSm,border:`1.5px solid ${C.border}`,fontSize:13,color:C.text}}
                        disabled={!sel}/>
                      {isDate&&(
                        <button onClick={()=>{ const t=new Date(); const m=String(t.getMonth()+1).padStart(2,"0"),dd=String(t.getDate()).padStart(2,"0"),y=t.getFullYear(); setVal(`${m}/${dd}/${y}`); setCalM(new Date(t.getFullYear(),t.getMonth())); setCal(p=>!p); }} style={{padding:"7px 9px",borderRadius:C.radiusSm,border:`1.5px solid ${C.border}`,background:C.surface,cursor:"pointer",fontSize:13}}>📅</button>
                      )}
                    </div>
                    {/* Calendar popup */}
                    {cal&&isDate&&(
                    <div ref={calRef} style={{position:"absolute",top:"calc(100% + 5px)",left:0,zIndex:300,background:C.surface,borderRadius:C.radius,boxShadow:C.shadowLg,padding:12,width:220}}>
                      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                        <button onClick={()=>setCalM(prev=>new Date(prev.getFullYear(),prev.getMonth()-1))} style={{border:"none",background:"none",cursor:"pointer",fontSize:16,color:C.textSub}}>‹</button>
                        <span style={{fontWeight:600,fontSize:12}}>{calM.toLocaleString("default",{month:"long",year:"numeric"})}</span>
                        <button onClick={()=>setCalM(prev=>new Date(prev.getFullYear(),prev.getMonth()+1))} style={{border:"none",background:"none",cursor:"pointer",fontSize:16,color:C.textSub}}>›</button>
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",textAlign:"center",gap:2,marginBottom:4}}>
                        {["Su","Mo","Tu","We","Th","Fr","Sa"].map(wd=><div key={wd} style={{fontSize:10,fontWeight:700,color:C.textMuted,padding:"2px 0"}}>{wd}</div>)}
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",textAlign:"center",gap:2}}>
                        {Array(first).fill(null).map((_,i)=><div key={"e"+i}/>)}
                        {Array(days).fill(null).map((_,i)=>{ const day=i+1; const isFuture=new Date(calM.getFullYear(),calM.getMonth(),day)>new Date(); return (
                          <button key={i} onClick={()=>!isFuture&&pickDay(day)}
                            style={{padding:"4px 0",borderRadius:4,border:"none",
                              background:isSelected(day)?C.accent:isToday(day)?C.accentSoft:"transparent",
                              cursor:isFuture?"default":"pointer",
                              fontSize:12,
                              color:isFuture?C.textMuted:isSelected(day)?"#fff":isToday(day)?C.accent:C.text,
                              fontWeight:isToday(day)||isSelected(day)?700:400,
                              opacity:isFuture?0.35:1,
                            }}
                            onMouseEnter={e=>{if(!isSelected(day)&&!isFuture)e.currentTarget.style.background=C.accentSoft;}}
                            onMouseLeave={e=>{if(!isSelected(day)&&!isFuture)e.currentTarget.style.background="transparent";}}
                          >{day}</button>
                        ); })}
                      </div>
                      <div style={{display:"flex",justifyContent:"flex-end",marginTop:8}}>
                        <button onClick={()=>setCal(false)} style={{padding:"3px 10px",borderRadius:C.pill,border:`1px solid ${C.border}`,background:"none",fontSize:11,cursor:"pointer",color:C.textSub}}>Close</button>
                      </div>
                    </div>
                    )}
                  </div>

                  {/* Use toggle */}
                  <div>
                    <div style={{fontSize:10,fontWeight:700,color:C.textSub,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.05em"}}>Use</div>
                    <div style={{display:"flex",gap:5}}>
                      {["Or","And"].map(o=>(
                        <button key={o} style={{padding:"6px 11px",borderRadius:C.pill,border:`1.5px solid ${o===use?C.accent:C.border}`,background:o===use?C.accentSoft:"transparent",fontSize:12,cursor:"pointer",color:o===use?C.accent:C.textSub,fontWeight:o===use?700:400}} onClick={()=>setUse(o)}>{o}</button>
                      ))}
                    </div>
                  </div>

                  {/* Add button */}
                  <button onClick={addC} disabled={!sel||!val.trim()}
                    style={{padding:"6px 16px",borderRadius:C.pill,
                      border:`1.5px solid ${sel&&val.trim()?C.accent:C.border}`,
                      background:sel&&val.trim()?C.accentSoft:"transparent",
                      fontSize:12,cursor:sel&&val.trim()?"pointer":"default",
                      color:sel&&val.trim()?C.accent:C.textSub,
                      fontWeight:sel&&val.trim()?700:400,
                      transition:"all 0.15s"}}>+ Add</button>
                </div>
              </div>

              {/* Criteria table */}
              {criteria.length>0&&(
                <div style={{borderRadius:C.radiusSm,overflow:"hidden",border:`1px solid ${C.border}`}}>
                  <table style={{width:"100%",borderCollapse:"collapse",tableLayout:"fixed"}}>
                    <thead>
                      <tr>
                        <TH ch="Selected Field" sx={{width:"40%"}}/>
                        <TH ch="Operator" sx={{width:"30%"}}/>
                        <TH ch="Value" sx={{width:"30%"}}/>
                      </tr>
                    </thead>
                    <tbody>
                      {criteria.map((c,i)=>(
                        <tr key={i} style={{background:i%2===0?"transparent":C.surfaceAlt}}>
                          <TD ch={c.fld}/>
                          <TD ch={c.op}/>
                          <TD ch={c.val}/>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Delete buttons - one per criteria row, aligned right */}
              {criteria.length>0&&(
                <div style={{display:"flex",flexDirection:"column",gap:3,alignItems:"flex-end"}}>
                  {criteria.map((c,i)=>(
                    <button key={i} onClick={()=>delC(i)} style={{padding:"3px 14px",borderRadius:C.pill,border:`1px solid ${C.red}`,background:"#fdf0f1",color:C.red,fontSize:12,cursor:"pointer",fontWeight:600}}>
                      Delete
                    </button>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div style={{display:"flex",justifyContent:"flex-end",gap:9,paddingTop:4,flexShrink:0}}>
                <button onClick={()=>{setCriteria([]);setVal("");setFld(COMMON_FIELDS[0]);setOp("Equal to");}} style={{padding:"8px 18px",borderRadius:C.pill,border:`1px solid ${C.border}`,background:C.surface,fontSize:13,cursor:"pointer",color:C.textSub}}>Clear All</button>
                <button onClick={onClose} style={{padding:"8px 18px",borderRadius:C.pill,border:`1px solid ${C.border}`,background:C.surface,fontSize:13,cursor:"pointer",color:C.textSub}}>Close</button>
                <button onClick={run} disabled={!canRun}
                  style={{padding:"8px 22px",borderRadius:C.pill,border:"none",
                    background:canRun?C.maroon:C.textMuted,
                    color:"#fff",fontSize:13,fontWeight:700,
                    cursor:canRun?"pointer":"not-allowed",
                    boxShadow:canRun?"0 3px 10px rgba(122,32,32,0.35)":"none",
                    transition:"all 0.15s"}}>
                  {running?"Running...":"Run Report"}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
function ReportWindow({data,criteria,onBack}) {
  return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",flexDirection:"column",animation:"fIn 0.22s ease"}}>
      <div className="np" style={{height:46,background:C.boHeader,borderBottom:`1px solid ${C.boBorder}`,display:"flex",alignItems:"center",paddingLeft:12,paddingRight:14,gap:9,flexShrink:0}}>
        <Logo size={26}/>
        <span style={{fontSize:14,fontWeight:500,color:"#2a2a2a"}}>RedTail Golf</span>
        <span style={{fontSize:14,color:"#bbb",margin:"0 3px"}}>|</span>
        <span style={{fontSize:14,fontWeight:500,color:"#2a2a2a"}}>Report Output</span>
        <div style={{marginLeft:"auto",display:"flex",gap:8}}>
          <button onClick={()=>window.print()} style={{padding:"5px 14px",borderRadius:C.pill,border:`1px solid ${C.border}`,background:C.surface,fontSize:13,cursor:"pointer",color:C.textSub}}>Print</button>
          <button onClick={onBack} style={{padding:"5px 14px",borderRadius:C.pill,border:`1px solid ${C.maroon}`,background:C.maroonSoft,fontSize:13,cursor:"pointer",color:C.maroon,fontWeight:600}}>Back to Reports</button>
        </div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"20px 24px"}}>
        <div style={{background:C.surface,borderRadius:C.radius,boxShadow:C.shadow,padding:"24px 28px",overflowX:"auto"}}>
          <div style={{overflowX:"auto"}}><ReportView data={data}/></div>
          <div style={{marginTop:28,paddingTop:10,borderTop:`1px solid ${C.borderLight}`,display:"flex",justifyContent:"space-between",fontSize:11,color:C.textMuted}}>
            <span>Printed {new Date().toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
function App() {
  const [view,setView] = useState("bo");
  const [modal,setModal] = useState(false);
  const [rData,setRData] = useState(null);
  const [rCrit,setRCrit] = useState([]);
  const [lastSel,setLastSel] = useState(null);
  const [lastCriteria,setLastCriteria] = useState([]);

  const handleRun = (data,crit,sel,criteria) => {
    setRData(data); setRCrit(crit);
    setLastSel(sel); setLastCriteria(criteria);
    setModal(false); setView("report");
  };
  const goBack = () => { setView("bo"); setRData(null); setModal(true); };

  if (view==="report"&&rData) return <ReportWindow data={rData} criteria={rCrit} onBack={goBack}/>;
  return (
    <>
      <BackOffice onReport={()=>setModal(true)}/>
      {modal&&<Modal onClose={()=>setModal(false)} onRun={handleRun} initialSel={lastSel} initialCriteria={lastCriteria}/>}
    </>
  );
}

export default App;