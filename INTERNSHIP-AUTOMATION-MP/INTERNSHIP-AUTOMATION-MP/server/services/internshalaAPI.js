// const axios = require('axios');

// const sampleData = {
//   "B.Tech CSE": [
//     { title: "Web Dev Intern", company: "CodeBase", skills: ["HTML","CSS","JavaScript"], location: "Remote", stipend: "10,000/month", durationDays: 30 },
//     { title: "Frontend Intern", company: "UIWorks", skills: ["HTML","CSS","React"], location: "Bengaluru", stipend: "8,000/month", durationDays: 30 },
//     { title: "Data Science Intern", company: "DataTech", skills: ["Python","Pandas"], location: "Remote", stipend: "Paid", durationDays: 30 }
//   ],
//   "BBA": [
//     { title: "Marketing Intern", company: "BrandBoost", skills: ["SEO","Content"], location: "Remote", stipend: "5,000/month", durationDays: 30 },
//     { title: "Finance Intern", company: "FinCorp", skills: ["Excel","Accounting"], location: "Mumbai", stipend: "7,000/month", durationDays: 30 }
//   ]
// };

// async function fetchInternships(course){
//   const base = process.env.INTERNSHALA_API_BASE_URL;
//   if(base){
//     try{
//       const res = await axios.get(`${base}?course=${encodeURIComponent(course)}`);
//       const internships = res.data.internships || res.data || [];
//       return internships.map(i => ({
//         title: i.title || i.name,
//         company: i.company || i.company_name,
//         skills: i.skills || i.required_skills || [],
//         location: i.location || 'Remote',
//         stipend: i.stipend || 'Unpaid',
//         durationDays: i.durationDays || 30
//       }));
//     }catch(err){
//       console.error('Internshala fetch failed, falling back to sample data', err.message);
//       return sampleData[course] || [];
//     }
//   }
//   return sampleData[course] || [];
// }

// module.exports = { fetchInternships };







const axios = require('axios');

const sampleData = {
  "B.Tech CSE": [
    { title: "Web Dev Intern", company: "CodeBase", skills: ["HTML","CSS","JavaScript"], location: "Remote", stipend: "10,000/month", durationDays: 30 },
    { title: "Frontend Intern", company: "UIWorks", skills: ["HTML","CSS","React"], location: "Bengaluru", stipend: "8,000/month", durationDays: 30 },
    { title: "Data Science Intern", company: "DataTech", skills: ["Python","Pandas"], location: "Remote", stipend: "Paid", durationDays: 30 }
  ],
  "BBA": [
    { title: "Marketing Intern", company: "BrandBoost", skills: ["SEO","Content"], location: "Remote", stipend: "5,000/month", durationDays: 30 },
    { title: "Finance Intern", company: "FinCorp", skills: ["Excel","Accounting"], location: "Mumbai", stipend: "7,000/month", durationDays: 30 }
  ]
};

async function fetchInternships(course){
  // ✅ Step 1: Normalize the course name
  const normalized = course ? course.trim().toLowerCase() : "";

  // ✅ Step 2: Map different course spellings to our keys
  const map = {
    "btech cse": "B.Tech CSE",
    "b.tech cse": "B.Tech CSE",
    "computer science": "B.Tech CSE",
    "bba": "BBA"
  };

  const key = map[normalized] || "B.Tech CSE"; // fallback default

  // ✅ Step 3: Return matching internships
  return sampleData[key] || [];
}

module.exports = { fetchInternships };
