/**
 * Preloaded blog database for Admission_FAQ_Portal
 * Includes comprehensive articles for all requested categories.
 */

const PRELOADED_BLOGS = [
  {
    id: "current-affairs-education-2026",
    title: "Current Affairs 2026: Key Changes in Indian Higher Education Systems",
    category: "Current Affairs",
    date: "June 12, 2026",
    readTime: "5 min read",
    author: "Rohan Sen (Education Analyst)",
    likes: 42,
    comments: [
      { author: "Priya Nair", text: "The details about the unified counselling portal are very helpful. Thanks!", date: "June 13, 2026" },
      { author: "Aditya Das", text: "Is the new credit transfer system active for engineering students as well?", date: "June 14, 2026" }
    ],
    excerpt: "Explore the critical regulatory changes, CUET updates, digital credit systems, and NEET restructuring taking place across Indian universities in the 2026 academic year.",
    content: `
      <p>As we navigate the academic year of 2026, the landscape of higher education in India is witnessing pivotal structural reforms. Under the continuous rollout of the National Education Policy (NEP 2020), several regulatory bodies have introduced updates aimed at streamlining admissions and improving academic flexibility.</p>
      
      <h3>1. The Unified Counselling Framework</h3>
      <p>Starting this year, the Ministry of Education has initiated a pilot program for a unified counselling portal. The goal is to merge medical, dental, engineering, and general degree allocation systems under a centralized portal to prevent seats from remaining vacant and reduce multiple blocking deposits by students.</p>
      
      <h3>2. Digital Academic Bank of Credits (ABC)</h3>
      <p>The Academic Bank of Credits is now mandatory for admissions into all tier-1 and tier-2 institutions. Students can transfer credits seamlessly if they choose to exit or change universities between their 1st, 2nd, or 3rd years. This credit mapping has become a core element of the 4-year undergraduate programs (FYUP) now active in over 80% of universities.</p>
      
      <h3>3. Updates to National Level Exams</h3>
      <ul>
        <li><strong>CUET (Common University Entrance Test):</strong> The exam window has been optimized into a two-week period with a hybrid testing model (pen-paper for high-volume subjects, CBT for others).</li>
        <li><strong>NEET & JEE:</strong> Normalization algorithms have been updated to account for variations across state syllabus discrepancies, bringing relief to state-board aspirants.</li>
      </ul>
      
      <div class="info-box">
        <h4>Key Takeaway for Aspirants</h4>
        <p>Ensure your DigiLocker is updated and linked to your active phone number, as the Academic Bank of Credits (ABC ID) is now a mandatory field in almost all UG application forms in 2026.</p>
      </div>
    `
  },
  {
    id: "mbbs-colleges-india-guide",
    title: "MBBS in India: Top Colleges, NEET Cutoffs, and Choice Filling Strategy",
    category: "Medical",
    date: "June 10, 2026",
    readTime: "8 min read",
    author: "Dr. Sandeep K. (Medical Consultant)",
    likes: 87,
    comments: [
      { author: "Dr. Neha", text: "Choice filling is indeed the most critical step. Last year many high rankers missed good colleges because of poor sequencing.", date: "June 11, 2026" }
    ],
    excerpt: "A comprehensive guide on top MBBS institutions in India, understanding the differences between AIIMS, Central, and State Government seats, plus smart counselling advice.",
    content: `
      <p>Securing an MBBS seat in India requires not only an outstanding NEET-UG score but also a highly tactical approach to the counselling process. With hundreds of government, private, and deemed universities, understanding your options is vital.</p>
      
      <h3>Top Medical Institutions in India (NIRF Rankings & Reputation)</h3>
      <p>When selecting colleges, candidates generally categorize their choices into three main tiers:</p>
      
      <table class="data-table">
        <thead>
          <tr>
            <th>Institution Name</th>
            <th>Type</th>
            <th>Location</th>
            <th>Key Highlight</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>AIIMS New Delhi</td>
            <td>Central/National Importance</td>
            <td>New Delhi</td>
            <td>Unmatched clinical exposure, minimal fees</td>
          </tr>
          <tr>
            <td>Maulana Azad Medical College (MAMC)</td>
            <td>State Govt/Delhi University</td>
            <td>New Delhi</td>
            <td>Top clinical training hospital (LNJPH)</td>
          </tr>
          <tr>
            <td>Christian Medical College (CMC)</td>
            <td>Private / Minority</td>
            <td>Vellore, Tamil Nadu</td>
            <td>Outstanding research & hands-on residency</td>
          </tr>
          <tr>
            <td>King George's Medical University (KGMU)</td>
            <td>State Government</td>
            <td>Lucknow, UP</td>
            <td>Massive patient outflow, historic legacy</td>
          </tr>
          <tr>
            <td>Armed Forces Medical College (AFMC)</td>
            <td>Defense Services</td>
            <td>Pune, Maharashtra</td>
            <td>Excellent service discipline, career in Armed Forces</td>
          </tr>
        </tbody>
      </table>

      <h3>Understanding the Counselling Process</h3>
      <p>Counselling is split into two pathways:</p>
      <ol>
        <li><strong>MCC (Medical Counselling Committee) 15% AIQ:</strong> Controls all seats in AIIMS, JIPMER, Deemed Universities, Central Universities, and 15% seats of state government colleges.</li>
        <li><strong>State Authorities (85% State Quota):</strong> Controls the remaining 85% of seats inside government colleges and 100% of seats in state private colleges for residents of that state.</li>
      </ol>

      <h3>Expert Choice Filling Strategies</h3>
      <p>Never place a college you do not wish to join high up on your list simply because it matches your rank. Always prioritize in the order of actual academic reputation, patient flow, and language barrier accessibility. Keep tuition fees and mandatory rural service bonds in mind (some states have 1 to 5 years of compulsory rural service post-graduation).</p>
    `
  },
  {
    id: "md-ms-mds-admission-guidance",
    title: "Navigating Postgraduate Medical Admissions: MD, MS, and MDS Guidance",
    category: "Medical",
    date: "June 08, 2026",
    readTime: "7 min read",
    author: "Prof. Ramesh Chandra (PG Director)",
    likes: 56,
    comments: [],
    excerpt: "Confused between NEET-PG and INI-CET? Understand the difference, PG clinical seat distributions, bond regulations, and MDS specialization pathways.",
    content: `
      <p>For MBBS and BDS graduates, progressing to postgraduate studies (MD, MS, or MDS) represents a significant career milestone. The admissions landscape is highly competitive and governed by strict academic eligibility standards.</p>

      <h3>NEET-PG vs. INI-CET</h3>
      <p>PG admissions are primarily split into two national-level exam cycles:</p>
      <ul>
        <li><strong>INI-CET (Institute of National Importance Combined Entrance Test):</strong> Conducted twice a year (January and July sessions) by AIIMS Delhi. It governs admissions to top institutes: AIIMS (all branches), JIPMER Puducherry, PGIMER Chandigarh, NIMHANS Bengaluru, and SCTIMST Trivandrum.</li>
        <li><strong>NEET-PG / NExT:</strong> The nationwide entrance exam for all MD, MS, PG Diploma, and DNB seats under state medical colleges and private/deemed universities.</li>
      </ul>

      <h3>MDS (Master of Dental Surgery) Specializations</h3>
      <p>Dental graduates looking to specialize must clear the NEET-MDS exam. High-demand specialties include:</p>
      <ul>
        <li><strong>Oral & Maxillofacial Surgery:</strong> Focused on surgical treatments of the jaw, face, and neck. Highly clinical and intensive.</li>
        <li><strong>Orthodontics & Dentofacial Orthopedics:</strong> Focuses on correcting malaligned teeth and facial structures. Highly lucrative in private practice.</li>
        <li><strong>Conservative Dentistry & Endodontics:</strong> Specialization in root canal therapies and cosmetic restoration.</li>
      </ul>

      <div class="info-box">
        <h4>Warning on Seat Resignation & Bonds</h4>
        <p>Many states enforce heavy financial penalties (ranging from ₹5 Lakhs to ₹50 Lakhs) and potential suspension of license if a candidate resigns from their PG seat after the security round of counselling. Always research the state-specific seat-leaving bonds before submitting your options.</p>
      </div>
    `
  },
  {
    id: "engineering-top-colleges-landscape",
    title: "Top Engineering Colleges in India: Admissions, Branches, and Emerging Tech",
    category: "Engineering",
    date: "June 05, 2026",
    readTime: "6 min read",
    author: "Amit Verma (Career Counsellor)",
    likes: 64,
    comments: [
      { author: "Karan Gupta", text: "What are the realistic prospects of choosing ECE over CSE-AI in private universities?", date: "June 06, 2026" }
    ],
    excerpt: "A deep dive into IITs, NITs, BITS Pilani, and top-tier private engineering universities. Learn about admission exams, and how to choose the right engineering branch in 2026.",
    content: `
      <p>Engineering remains a primary career pathway in India. However, the rise of specialized fields such as Artificial Intelligence, Cybersecurity, and Data Science has shifted the dynamics of admission decisions and college selections.</p>

      <h3>Top Engineering Entrance Exams & Tracks</h3>
      <p>Most students target one or more of the following three tracks:</p>
      
      <h4>1. The Joint Entrance Exam (JEE) Route</h4>
      <p>JEE Main allows entry into NITs, IIITs, and Centrally Funded Technical Institutions (CFTIs). Top rankers qualify for JEE Advanced, the exclusive gateway to the prestigious Indian Institutes of Technology (IITs). JoSAA (Joint Seat Allocation Authority) governs this allocation.</p>

      <h4>2. BITSAT (Birla Institute of Technology and Science Admission Test)</h4>
      <p>BITS Pilani (Pilani, Goa, and Hyderabad campuses) offers admissions purely based on BITSAT score merit, with no reservation quotas. They are considered peer-level alternatives to mid-to-top-tier IITs, known for their zero-attendance policy and excellent startup incubator ecosystem.</p>

      <h4>3. State and Private Exams</h4>
      <ul>
        <li><strong>KCET / COMEDK:</strong> Gateway to top colleges in Karnataka (like RVCE, PESU, BMSCE).</li>
        <li><strong>VITEEE & MET:</strong> Entrance exams for VIT University and Manipal Academy of Higher Education.</li>
      </ul>

      <h3>Branch Selection: CSE vs. Specializations</h3>
      <p>While Computer Science and Engineering (CSE) remains the most sought-after, students are advised not to completely discard Core Engineering (Electronics, Mechanical, Civil) if they have the opportunity to study at premium colleges (like IIT Bombay or BITS Pilani). High-quality institutions offer cross-disciplinary minors, allowing students to study coding while majoring in core engineering.</p>
    `
  },
  {
    id: "dental-colleges-bangalore",
    title: "Best Dental Colleges in Bangalore: Seat Intake and Fee Structures",
    category: "Medical",
    date: "June 03, 2026",
    readTime: "5 min read",
    author: "Dr. Ananya S. (BDS, MDS)",
    likes: 31,
    comments: [],
    excerpt: "Discover the leading dental colleges in Bangalore, BDS seat matrixes, expected NEET dental cutoffs, and cost analysis of private vs. government seats.",
    content: `
      <p>Bangalore is one of the premier hubs for medical and dental education in India. If you are aiming for a BDS or MDS degree, the city boasts some of the country's oldest and most well-equipped dental colleges with heavy daily patient inflow.</p>

      <h3>Top Dental Colleges in Bangalore</h3>
      <p>Here are the top-rated dental colleges to consider during the KEA (Karnataka Examinations Authority) NEET counselling:</p>
      
      <ol>
        <li><strong>Government Dental College & Research Institute (GDCRI), Bangalore:</strong> Located in the Victoria Hospital campus. Outstanding patient flow, minimal fees, and highly sought-after MDS programs.</li>
        <li><strong>M.S. Ramaiah University of Applied Sciences (Dental College):</strong> Excellent laboratory setup, high-end infrastructure, and top-tier teaching faculty.</li>
        <li><strong>R.V. Dental College (DAPM RV):</strong> Affiliated with Rajiv Gandhi University of Health Sciences (RGUHS). Known for its academic excellence and active community dentistry campaigns.</li>
        <li><strong>The Oxford Dental College:</strong> Boasts a massive eight-story infrastructure and is popular for attracting international and non-Karnataka students.</li>
      </ol>

      <h3>Expected Fee Structures (BDS)</h3>
      <p>Fees are divided based on the seat category assigned during counselling:</p>
      <ul>
        <li><strong>Government Seats (in Government/Private Colleges):</strong> Approximately ₹50,000 to ₹1,00,000 per year.</li>
        <li><strong>Private Merit Seats (GMP/OPN):</strong> Approximately ₹2,50,000 to ₹3,50,000 per year.</li>
        <li><strong>Management / NRI Quota Seats:</strong> Range from ₹5,00,000 to ₹8,00,000 per year depending on the college reputation.</li>
      </ul>

      <p>Ensure that you check the hostel fee structure as well, as some top dental colleges in Bangalore charge separate premium boarding fees which significantly impact the overall budget.</p>
    `
  },
  {
    id: "christ-university-admission-guide",
    title: "Christ University Admissions: CUET Prep, Micro Presentations, and Interviews",
    category: "General Admissions",
    date: "May 30, 2026",
    readTime: "6 min read",
    author: "Rahul Mathur (CU Alumnus)",
    likes: 73,
    comments: [
      { author: "Sneha George", text: "The tips for Micro Presentations are spot-on! I was asked about 'Impact of AI on writing' during my MCC and Christ interviews.", date: "May 31, 2026" }
    ],
    excerpt: "Want to secure admission at Christ University? Master the multi-stage admission process including the Christ University Entrance Test (CUET) and personal interview tips.",
    content: `
      <p>Christ University (Deemed-to-be-University), Bengaluru, is highly popular for its BBA, B.Com, Psychology, and Law programs. Because of the heavy volume of applications, they implement a multi-stage selection process.</p>

      <h3>The Selection Journey</h3>
      <p>Candidates must successfully clear three primary assessment steps:</p>
      
      <h4>Step 1: Christ University Entrance Test (CUET)</h4>
      <p>A computer-based test covering English Language, General Knowledge, Quantitative Aptitude, Logical Reasoning, and Data Interpretation. Speed and accuracy are critical as negative marking applies.</p>

      <h4>Step 2: Micro Presentation (MP)</h4>
      <p>Candidates are given a topic on the spot and must speak for 90 seconds to 2 minutes. Topics usually cover general awareness, ethics, or current affairs. 
      <em>Tip: Clear structure is key. Start with a definition, state 2 positive/negative points, and end with a solid summary sentence. Keep your posture firm and maintain eye contact.</em></p>

      <h4>Step 3: Personal Interview (PI)</h4>
      <p>The panel evaluates your subject knowledge from your 11th and 12th grade syllabus, communication skills, confidence, and alignment with the university's strict code of conduct (attendance, dress code, etc.).</p>

      <h3>Campus Selection Matrix</h3>
      <p>While the Central Campus (Hosur Road) remains the most competitive, the Bannerghatta Road Campus (notable for Humanities and Tourism) and the Yeshwanthpur and Kengeri campuses offer identical curriculums. When filling out forms, rank your campus preferences wisely based on course specializations.</p>
    `
  },
  {
    id: "mount-carmel-college-process",
    title: "Mount Carmel College (MCC) Bangalore: Admission Process & Eligibility",
    category: "General Admissions",
    date: "May 25, 2026",
    readTime: "5 min read",
    author: "Shreya Gupta (Education Expert)",
    likes: 49,
    comments: [],
    excerpt: "Get details on Mount Carmel College Bangalore's application timeline, merit-based selection, entrance exams for specific courses, and document checklists.",
    content: `
      <p>Mount Carmel College (MCC), Bangalore, autonomous under Bengaluru City University and recently graded A+ by NAAC, is a premier institution for women's education. Known for its academic heritage and vibrant campus culture, MCC is highly competitive for Commerce, Science, and Humanities programs.</p>

      <h3>UG Admission Pathway</h3>
      <p>Admissions at Mount Carmel College are categorized into two streams:</p>
      
      <h4>1. Merit-Based Admission</h4>
      <p>For standard B.A., B.Sc, and select B.Com streams, admission is granted directly based on the marks obtained in the 10+2 / Pre-University (PUC) board exams. The college releases cut-off lists shortly after board results are declared.</p>

      <h4>2. Entrance-Based Admission</h4>
      <p>For professional programs like BBA, BCA, B.Com (Honours), and B.Voc, candidates must appear for the **MCC Entrance Test**, followed by an interview round.</p>

      <h3>Mandatory Documents Checklist for MCC</h3>
      <p>Once selected, candidates must bring original copies of the following documents for verification to lock in their seat:</p>
      <ul>
        <li>10th and 12th Standard / PUC Marks Cards</li>
        <li>Transfer Certificate (TC) and Conduct Certificate</li>
        <li>Migration Certificate (for non-Karnataka and ICSE/CBSE students)</li>
        <li>Category Certificate (if claiming reservations under specific categories or quota)</li>
        <li>Three passport-size color photographs</li>
      </ul>

      <p>It is important to submit the fee within the specified time window of the merit list release, as seats are quickly offered to candidates on the waitlist if deadlines are missed.</p>
    `
  }
];

// If running in a Node.js/modules context, make it available; otherwise, it will be a global variable in the browser.
if (typeof module !== "undefined" && typeof module.exports !== "undefined") {
  module.exports = { PRELOADED_BLOGS };
}
