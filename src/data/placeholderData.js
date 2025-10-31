/**
 * PLACEHOLDER DATA for Development
 * 
 * This file contains mock data for testing the frontend before backend integration.
 * Replace all data fetching with actual API calls when backend is ready.
 * 
 * API Endpoints to implement:
 * - GET /api/donors - Fetch all donors
 * - GET /api/donors/:id - Fetch single donor
 * - POST /api/donors/register - Register new donor
 * - GET /api/drives - Fetch all blood drives
 * - GET /api/drives/:id - Fetch single drive
 * - POST /api/drives/:id/register - Register for a drive
 * - GET /api/requests - Fetch blood requests
 * - POST /api/requests - Create new blood request
 * - GET /api/stats - Fetch statistics
 */

// PLACEHOLDER: Active Donors Data
// TODO: Replace with API call - GET /api/donors?status=active&limit=10
export const placeholderDonors = [
  {
    id: 1,
    name: 'John Smith',
    bloodGroup: 'O+',
    city: 'New York',
    phone: '+1-555-0101',
    lastDonation: '2025-08-15',
    totalDonations: 12,
    isAvailable: true,
    registeredDate: '2023-01-10'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    bloodGroup: 'A+',
    city: 'Los Angeles',
    phone: '+1-555-0102',
    lastDonation: '2025-09-20',
    totalDonations: 8,
    isAvailable: true,
    registeredDate: '2023-03-15'
  },
  {
    id: 3,
    name: 'Michael Brown',
    bloodGroup: 'B+',
    city: 'Chicago',
    phone: '+1-555-0103',
    lastDonation: '2025-07-10',
    totalDonations: 15,
    isAvailable: true,
    registeredDate: '2022-11-20'
  },
  {
    id: 4,
    name: 'Emily Davis',
    bloodGroup: 'AB+',
    city: 'Houston',
    phone: '+1-555-0104',
    lastDonation: '2025-09-05',
    totalDonations: 6,
    isAvailable: false,
    registeredDate: '2023-05-22'
  },
  {
    id: 5,
    name: 'David Wilson',
    bloodGroup: 'O-',
    city: 'Phoenix',
    phone: '+1-555-0105',
    lastDonation: '2025-08-28',
    totalDonations: 20,
    isAvailable: true,
    registeredDate: '2022-07-14'
  },
  {
    id: 6,
    name: 'Lisa Anderson',
    bloodGroup: 'A-',
    city: 'Philadelphia',
    phone: '+1-555-0106',
    lastDonation: '2025-09-12',
    totalDonations: 10,
    isAvailable: true,
    registeredDate: '2023-02-08'
  },
  {
    id: 7,
    name: 'James Martinez',
    bloodGroup: 'B-',
    city: 'San Antonio',
    phone: '+1-555-0107',
    lastDonation: '2025-06-30',
    totalDonations: 7,
    isAvailable: true,
    registeredDate: '2023-04-19'
  },
  {
    id: 8,
    name: 'Jennifer Taylor',
    bloodGroup: 'AB-',
    city: 'San Diego',
    phone: '+1-555-0108',
    lastDonation: '2025-08-18',
    totalDonations: 5,
    isAvailable: false,
    registeredDate: '2023-06-25'
  }
];

// PLACEHOLDER: Upcoming Blood Drives
// TODO: Replace with API call - GET /api/drives?status=upcoming
export const placeholderDrives = [
  {
    id: 1,
    title: 'Community Center Drive',
    date: '2025-10-25',
    dateFormatted: 'October 25, 2025',
    time: '9:00 AM - 4:00 PM',
    location: 'Downtown Community Center',
    address: '123 Main Street, New York, NY 10001',
    slotsAvailable: 45,
    totalSlots: 50,
    organizer: 'Red Cross',
    contactPhone: '+1-555-0200',
    contactEmail: 'events@redcross.org',
    description: 'Join us for our monthly community blood drive. Walk-ins welcome! Every donation can save up to three lives. Light refreshments will be provided.',
    requirements: ['Valid ID', 'Age 18+', 'Weight > 110 lbs'],
    image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&h=600&fit=crop',
    category: 'Community',
    featured: true
  },
  {
    id: 2,
    title: 'University Campus Drive',
    date: '2025-11-02',
    dateFormatted: 'November 2, 2025',
    time: '10:00 AM - 6:00 PM',
    location: 'State University Student Center',
    address: '456 College Ave, Los Angeles, CA 90001',
    slotsAvailable: 60,
    totalSlots: 75,
    organizer: 'University Health Services',
    contactPhone: '+1-555-0201',
    contactEmail: 'health@university.edu',
    description: 'Annual campus blood drive. Students, faculty, and staff welcome. Help your fellow students and save lives! Free t-shirt for all donors.',
    requirements: ['Student ID or Staff Badge', 'Age 18+', 'Good health'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
    category: 'University',
    featured: true
  },
  {
    id: 3,
    title: 'Corporate Office Drive',
    date: '2025-11-10',
    dateFormatted: 'November 10, 2025',
    time: '11:00 AM - 3:00 PM',
    location: 'TechCorp Headquarters, Building A',
    address: '789 Tech Blvd, San Francisco, CA 94105',
    slotsAvailable: 30,
    totalSlots: 40,
    organizer: 'TechCorp HR',
    contactPhone: '+1-555-0202',
    contactEmail: 'hr@techcorp.com',
    description: 'Corporate blood drive for employees and their families. Make a difference during your lunch break! Snacks and beverages provided.',
    requirements: ['Valid ID', 'Pre-registration required', 'Age 18+'],
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=600&fit=crop',
    category: 'Corporate',
    featured: false
  },
  {
    id: 4,
    title: 'Hospital Emergency Drive',
    date: '2025-11-15',
    dateFormatted: 'November 15, 2025',
    time: '8:00 AM - 8:00 PM',
    location: 'City General Hospital',
    address: '321 Hospital Drive, Chicago, IL 60601',
    slotsAvailable: 100,
    totalSlots: 120,
    organizer: 'City General Hospital',
    contactPhone: '+1-555-0203',
    contactEmail: 'donations@cityhospital.org',
    description: 'Emergency blood drive to replenish hospital reserves. All blood types urgently needed! Extended hours for your convenience. Professional medical staff on-site.',
    requirements: ['Valid ID', 'All blood types needed', 'Age 17+'],
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop',
    category: 'Hospital',
    featured: true
  },
  {
    id: 5,
    title: 'Holiday Season Drive',
    date: '2025-12-20',
    dateFormatted: 'December 20, 2025',
    time: '9:00 AM - 5:00 PM',
    location: 'Shopping Mall Community Hall',
    address: '555 Shopping Center, Houston, TX 77001',
    slotsAvailable: 80,
    totalSlots: 100,
    organizer: 'Blood Bank of America',
    contactPhone: '+1-555-0204',
    contactEmail: 'seasonal@bloodbank.org',
    description: 'Give the gift of life this holiday season! Family-friendly event with festive atmosphere. Hot cocoa and cookies for all donors. Holiday music and decorations.',
    requirements: ['Valid ID', 'Age 18+', 'Free parking available'],
    image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop',
    category: 'Holiday',
    featured: false
  }
];

// PLACEHOLDER: Blood Requests
// TODO: Replace with API call - GET /api/requests?status=active
export const placeholderRequests = [
  {
    id: 1,
    bloodGroup: 'O-',
    units: 3,
    urgency: 'Critical',
    hospital: 'City General Hospital',
    city: 'Chicago',
    contactName: 'Dr. Sarah Williams',
    contactPhone: '+1-555-0300',
    postedDate: '2025-10-16',
    expiryDate: '2025-10-18',
    status: 'active',
    description: 'Urgent requirement for emergency surgery patient'
  },
  {
    id: 2,
    bloodGroup: 'A+',
    units: 2,
    urgency: 'High',
    hospital: 'Memorial Medical Center',
    city: 'Los Angeles',
    contactName: 'Dr. Michael Chen',
    contactPhone: '+1-555-0301',
    postedDate: '2025-10-17',
    expiryDate: '2025-10-20',
    status: 'active',
    description: 'Blood needed for cancer treatment patient'
  },
  {
    id: 3,
    bloodGroup: 'B+',
    units: 1,
    urgency: 'Medium',
    hospital: 'St. Mary\'s Hospital',
    city: 'New York',
    contactName: 'Dr. Emily Rodriguez',
    contactPhone: '+1-555-0302',
    postedDate: '2025-10-17',
    expiryDate: '2025-10-22',
    status: 'active',
    description: 'Required for scheduled surgery'
  }
];

// PLACEHOLDER: Statistics
// TODO: Replace with API call - GET /api/stats
export const placeholderStats = {
  totalDonors: 2347,
  activeDonors: 1856,
  livesSaved: 5239,
  totalDrives: 156,
  upcomingDrives: 12,
  completedDrives: 144,
  totalDonations: 8432,
  unitsCollected: 15678,
  emergencyRequests: 8,
  fulfilledRequests: 234,
  registeredHospitals: 45,
  cities: 28
};

// PLACEHOLDER: Blood Group Information
export const bloodGroupInfo = {
  'O+': { canDonateTo: ['O+', 'A+', 'B+', 'AB+'], canReceiveFrom: ['O+', 'O-'], percentage: '37%' },
  'O-': { canDonateTo: ['All'], canReceiveFrom: ['O-'], percentage: '7%' },
  'A+': { canDonateTo: ['A+', 'AB+'], canReceiveFrom: ['A+', 'A-', 'O+', 'O-'], percentage: '36%' },
  'A-': { canDonateTo: ['A+', 'A-', 'AB+', 'AB-'], canReceiveFrom: ['A-', 'O-'], percentage: '6%' },
  'B+': { canDonateTo: ['B+', 'AB+'], canReceiveFrom: ['B+', 'B-', 'O+', 'O-'], percentage: '8%' },
  'B-': { canDonateTo: ['B+', 'B-', 'AB+', 'AB-'], canReceiveFrom: ['B-', 'O-'], percentage: '2%' },
  'AB+': { canDonateTo: ['AB+'], canReceiveFrom: ['All'], percentage: '3%' },
  'AB-': { canDonateTo: ['AB+', 'AB-'], canReceiveFrom: ['AB-', 'A-', 'B-', 'O-'], percentage: '1%' }
};

// Export all placeholder data as a single object for convenience
export const placeholderData = {
  donors: placeholderDonors,
  drives: placeholderDrives,
  requests: placeholderRequests,
  stats: placeholderStats,
  bloodGroupInfo
};

// PLACEHOLDER: Blog Articles
// TODO: Replace with API call - GET /api/blog/articles
export const placeholderBlogArticles = [
  {
    id: 1,
    title: 'The Life-Saving Impact of Blood Donation',
    slug: 'life-saving-impact-blood-donation',
    excerpt: 'Discover how a single blood donation can save up to three lives and why regular donations are crucial for emergency care.',
    content: `Blood donation is one of the most impactful acts of kindness you can perform. Each donation has the potential to save up to three lives, making it an incredibly powerful way to help your community.

## Why Blood Donation Matters

Every two seconds, someone in the United States needs blood. Whether it's for emergency trauma care, cancer treatment, chronic illness management, or surgical procedures, blood donations are essential to saving lives.

### The Numbers Speak for Themselves

- One donation can save up to 3 lives
- 328 million people in the US could potentially need blood
- Only 3% of eligible donors actually donate each year
- One car accident victim can require up to 100 units of blood

## Types of Blood Donations

There are several types of donations you can make:

1. **Whole Blood**: The most common type, taking about 10 minutes
2. **Platelets**: Used for cancer patients, takes about 2 hours
3. **Plasma**: Helps burn and trauma patients
4. **Double Red Cells**: Gives twice the red blood cells

## Who Can Donate?

Most healthy adults can donate blood. Basic requirements include:

- Being at least 17 years old (16 with parental consent in some states)
- Weighing at least 110 pounds
- Being in good general health
- Having adequate iron levels

## The Donation Process

The entire process takes about an hour, but the actual donation only takes 8-10 minutes. Here's what to expect:

1. Registration and health history
2. Mini physical examination
3. The donation itself
4. Refreshments and recovery time

## Health Benefits for Donors

While helping others is the primary motivation, donors also experience health benefits:

- Free health screening with each donation
- Reduced risk of heart disease
- Lower risk of cancer
- Burns calories (about 650 per donation)
- Helps identify health issues early

## Make an Impact Today

Ready to save lives? Find a blood drive near you and schedule your donation. Your contribution could be the difference between life and death for someone in your community.`,
    author: 'Dr. Sarah Johnson',
    authorTitle: 'Hematologist',
    authorImage: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop',
    publishedDate: '2025-10-10',
    readTime: '5 min read',
    category: 'Health Benefits',
    image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=1200&h=600&fit=crop',
    tags: ['blood donation', 'health', 'community', 'life-saving'],
    views: 1250,
    likes: 342
  },
  {
    id: 2,
    title: 'Debunking Common Blood Donation Myths',
    slug: 'debunking-blood-donation-myths',
    excerpt: 'Separate fact from fiction. Learn the truth about common misconceptions that prevent people from becoming blood donors.',
    content: `There are many myths surrounding blood donation that prevent eligible donors from contributing. Let's separate fact from fiction and address the most common misconceptions.

## Myth #1: Blood Donation is Painful

**Reality**: Most donors describe the sensation as a quick pinch. The actual needle insertion is over in seconds, and the rest of the donation process is painless. Modern techniques and experienced phlebotomists make the experience as comfortable as possible.

## Myth #2: I Can Get Diseases from Donating

**Reality**: This is absolutely false. All equipment used in blood donation is sterile and used only once. It is then safely discarded. There is no risk of contracting any disease from donating blood.

## Myth #3: Donating Makes You Weak

**Reality**: Your body replaces the fluid volume within 24 hours and red blood cells within 4-6 weeks. Most people return to normal activities immediately after a brief rest period. Staying hydrated and eating well helps your body recover quickly.

## Myth #4: My Blood Type Isn't Needed

**Reality**: All blood types are needed! While O-negative is universal, hospitals need a consistent supply of all blood types. Your specific type might be critical for patients with the same blood type.

## Myth #5: I'm Too Old/Young to Donate

**Reality**: Age requirements vary, but generally:
- Minimum age: 16-17 years (with parental consent where required)
- Maximum age: No upper limit for healthy donors
- Many regular donors continue into their 70s and beyond

## Myth #6: People with Tattoos Can't Donate

**Reality**: If your tattoo was done at a licensed facility with sterile needles, you can typically donate immediately. Even with tattoos from unregulated facilities, you may be eligible after 3 months in most states.

## Myth #7: Medications Disqualify You

**Reality**: Most medications don't prevent donation. Common medications like blood pressure medicine, birth control, and antidepressants are usually fine. Always disclose your medications during screening.

## Myth #8: Vegetarians Have Low Iron

**Reality**: While vegetarians need to be mindful of iron intake, many vegetarians have perfectly adequate iron levels for donation. Iron-rich plant foods and supplements can maintain healthy levels.

## Myth #9: One Donation Won't Make a Difference

**Reality**: One donation can save up to three lives. With the constant need for blood in hospitals, every single donation matters tremendously.

## Myth #10: The Process Takes Too Long

**Reality**: While you should plan for about an hour, the actual donation takes only 8-10 minutes. The rest is registration, screening, and recovery time with refreshments.

## The Truth About Blood Donation

Blood donation is:
- ✓ Safe and sterile
- ✓ Quick and relatively painless
- ✓ Beneficial to your health
- ✓ Crucial for saving lives
- ✓ Easy to fit into your schedule

## Ready to Donate?

Don't let myths hold you back from saving lives. If you have questions, ask the staff at your local blood donation center. They're happy to address any concerns and make your experience comfortable.`,
    author: 'Michael Chen',
    authorTitle: 'Blood Bank Director',
    authorImage: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop',
    publishedDate: '2025-10-05',
    readTime: '6 min read',
    category: 'Myths & Facts',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=600&fit=crop',
    tags: ['myths', 'facts', 'education', 'awareness'],
    views: 2100,
    likes: 578
  },
  {
    id: 3,
    title: 'Preparing for Your First Blood Donation',
    slug: 'preparing-first-blood-donation',
    excerpt: 'A complete guide for first-time donors. Learn what to expect, how to prepare, and tips for a smooth donation experience.',
    content: `Thinking about donating blood for the first time? Congratulations on taking this life-saving step! Here's everything you need to know to prepare for a successful first donation.

## Before Your Donation

### One Week Before
- Maintain a healthy, balanced diet
- Stay well-hydrated
- Get adequate sleep
- Avoid any risky activities that could affect eligibility

### 24 Hours Before
- Drink plenty of water (8-10 glasses)
- Eat iron-rich foods (red meat, spinach, beans)
- Avoid alcohol
- Get a good night's sleep (7-8 hours)

### The Day Of
- Eat a healthy breakfast or lunch
- Drink 16 ounces of water before donation
- Wear comfortable clothing with sleeves that roll up easily
- Bring your ID and donor card (if you have one)

## What to Expect

### Registration (5-10 minutes)
You'll provide:
- Photo identification
- Contact information
- Medical history questionnaire
- Consent forms

### Health Screening (10-15 minutes)
A staff member will:
- Check your temperature
- Measure blood pressure and pulse
- Test hemoglobin levels (finger stick)
- Review your health history
- Answer any questions

### The Donation (8-10 minutes)
- You'll recline in a comfortable chair
- Your arm will be cleaned with antiseptic
- A sterile needle will be inserted (quick pinch)
- You'll squeeze a stress ball periodically
- About 1 pint of blood will be collected
- The needle is removed and a bandage applied

### Recovery (10-15 minutes)
- Rest and enjoy refreshments
- Rehydrate with water or juice
- Have a snack to restore energy
- Wait until you feel ready to leave

## Tips for Success

### Physical Preparation
1. **Hydrate**: Drink extra water for 48 hours before
2. **Eat Well**: Have a substantial meal 2-3 hours before
3. **Iron Up**: Consume iron-rich foods in the days leading up
4. **Rest**: Avoid strenuous exercise 24 hours before

### Mental Preparation
1. **Stay Calm**: Anxiety is normal for first-timers
2. **Breathe**: Deep breathing helps you relax
3. **Look Away**: No need to watch the needle insertion
4. **Ask Questions**: Staff are there to help you

### During Donation
- Keep squeezing the stress ball
- Stay relaxed and breathe normally
- Tell staff if you feel dizzy or uncomfortable
- Don't look at the needle if it makes you nervous

## After Your Donation

### Immediate Care (First Hour)
- Keep the bandage on for 4-5 hours
- Avoid heavy lifting with the donation arm
- Drink extra fluids
- Have a snack if you feel lightheaded
- Sit down if you feel dizzy

### First 24 Hours
- Avoid strenuous exercise
- Continue drinking extra water
- Don't smoke for 2-3 hours
- Avoid alcohol
- Eat iron-rich foods

### Watch For
Most people feel fine, but contact staff if you experience:
- Continued bleeding at the site
- Raised bump or bruising
- Dizziness that doesn't go away
- Numbness or tingling in the arm

## Foods to Eat After Donating

**Protein-Rich:**
- Chicken, fish, beef
- Eggs
- Beans and lentils
- Tofu

**Iron-Rich:**
- Red meat
- Leafy greens (spinach, kale)
- Fortified cereals
- Dried fruits

**Vitamin C (helps iron absorption):**
- Oranges and citrus
- Strawberries
- Bell peppers
- Tomatoes

## Common First-Timer Concerns

**"Will it hurt?"**
Most describe it as a quick pinch. Any discomfort is very brief.

**"What if I faint?"**
Very rare, but staff are trained to handle it. Staying hydrated and eating well helps prevent this.

**"Can I go to work after?"**
Most people return to normal activities immediately. Just avoid heavy lifting for a few hours.

**"How often can I donate?"**
Every 56 days (8 weeks) for whole blood donation.

## You're Ready!

Remember, by donating blood, you're joining millions of donors who save lives every day. Your first donation is a significant act of kindness that will help patients in need.

### Find a Donation Location
- Local blood banks
- Community blood drives
- Hospital donation centers
- Mobile blood drives

Schedule your appointment today and take pride in becoming a life-saver!`,
    author: 'Emily Rodriguez',
    authorTitle: 'Donor Services Coordinator',
    authorImage: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop',
    publishedDate: '2025-09-28',
    readTime: '8 min read',
    category: 'How-To Guide',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&h=600&fit=crop',
    tags: ['first-time', 'preparation', 'guide', 'tips'],
    views: 1890,
    likes: 445
  },
  {
    id: 4,
    title: 'Understanding Blood Types and Compatibility',
    slug: 'understanding-blood-types-compatibility',
    excerpt: 'Learn about the different blood types, what makes them unique, and why blood type compatibility is crucial for transfusions.',
    content: `Blood types play a critical role in transfusion medicine. Understanding your blood type and how it works can help you appreciate the importance of blood donation.

## The ABO System

Blood types are determined by antigens present on red blood cells. The ABO system categorizes blood into four main types:

### Type A
- Has A antigens on red blood cells
- Has anti-B antibodies in plasma
- Can donate to: A, AB
- Can receive from: A, O

### Type B
- Has B antigens on red blood cells
- Has anti-A antibodies in plasma
- Can donate to: B, AB
- Can receive from: B, O

### Type AB (Universal Recipient)
- Has both A and B antigens
- Has no anti-A or anti-B antibodies
- Can donate to: AB only
- Can receive from: All types (A, B, AB, O)

### Type O (Universal Donor)
- Has no A or B antigens
- Has both anti-A and anti-B antibodies
- Can donate to: All types (A, B, AB, O)
- Can receive from: O only

## The Rh Factor

The Rh factor is another important protein that may be present (+) or absent (-) on red blood cells.

### Positive (+)
- Has Rh antigen
- Can receive: Positive or negative of same ABO type

### Negative (-)
- Lacks Rh antigen
- Can receive: Only negative of same ABO type
- Highly sought after in emergencies

## Blood Type Distribution

In the United States:
- O+ : 37% (most common)
- A+ : 36%
- B+ : 8%
- O- : 7% (universal donor, high demand)
- A- : 6%
- AB+ : 3% (universal recipient)
- B- : 2%
- AB- : 1% (rarest type)

## Why Compatibility Matters

### Transfusion Reactions
Receiving incompatible blood can cause:
- Immune system attack on transfused cells
- Serious complications or death
- Kidney failure
- Severe allergic reactions

### Emergency Situations
- O- blood is crucial for trauma cases
- No time to determine patient's blood type
- O- works for anyone
- Always in high demand

## Special Blood Types

### Rare Blood Types
Some people have rare combinations:
- Bombay blood group
- Rh-null ("golden blood")
- Duffy-negative
- Diego-positive

These donors are especially valuable!

## Pregnancy and Blood Types

### Rh Incompatibility
- Rh- mothers carrying Rh+ babies need monitoring
- RhoGAM injection prevents complications
- Important for subsequent pregnancies

## Testing Your Blood Type

You can find out your blood type through:
1. Blood donation centers (free with donation)
2. Doctor's office
3. At-home testing kits
4. Hospital records

## Why Your Type Matters

### High-Demand Types
- O- : Universal donor, needed for emergencies
- O+ : Most common, high usage
- AB- : Rare, valuable for AB patients
- B- : Limited supply, often needed

### All Types Are Important
Every blood type is needed regularly:
- Surgical patients
- Cancer treatment
- Chronic illness management
- Trauma care
- Maternal care

## Platelet Compatibility

Platelet donations follow different rules:
- All types are valuable
- A+ is especially needed
- Compatible with wider range

## Make Your Type Count

Regardless of your blood type, you can save lives:
- Regular donations keep supply stable
- Rare types are incredibly valuable
- Common types are used most frequently
- Every donation matters

## Know Your Type, Save a Life

Understanding blood types helps you:
- Appreciate transfusion medicine
- Know your donation impact
- Understand emergency needs
- Recognize your unique contribution

Find out your blood type and become a regular donor. Your specific type is needed!`,
    author: 'Dr. James Wilson',
    authorTitle: 'Transfusion Medicine Specialist',
    authorImage: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&h=150&fit=crop',
    publishedDate: '2025-09-20',
    readTime: '7 min read',
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1615461065929-4f8ffed6ca40?w=1200&h=600&fit=crop',
    tags: ['blood types', 'science', 'education', 'compatibility'],
    views: 3200,
    likes: 721
  },
  {
    id: 5,
    title: 'The Health Benefits of Regular Blood Donation',
    slug: 'health-benefits-regular-blood-donation',
    excerpt: 'Beyond helping others, regular blood donation offers surprising health benefits for donors. Discover how giving blood can improve your wellbeing.',
    content: `While the primary motivation for blood donation is helping others, regular donors also experience significant health benefits. Let's explore the science-backed advantages of giving blood.

## Cardiovascular Health

### Reduced Heart Disease Risk
Studies show regular blood donors have:
- 88% lower risk of heart attacks
- Reduced arterial blockage
- Lower blood viscosity (thickness)
- Improved blood flow

### How It Works
- Removes excess iron that can oxidize cholesterol
- Reduces inflammation markers
- Lowers blood pressure temporarily
- Stimulates production of new blood cells

## Cancer Prevention

### Iron Regulation
- Excess iron linked to cancer risk
- Regular donation maintains healthy levels
- Particularly beneficial for:
  - Liver cancer prevention
  - Lung cancer risk reduction
  - Colon cancer prevention

### Research Findings
- Miller-Keystone Blood Center study: 88% lower cancer risk
- Johns Hopkins: Lower oxidative stress in donors
- Regular donors show fewer cancer markers

## Weight Management

### Calorie Burn
- Each donation burns approximately 650 calories
- Body works to replace blood volume
- Metabolic boost for 24-48 hours post-donation
- Regular donors show healthier BMI

### But Remember
- Not a weight loss strategy
- Must maintain healthy eating
- Hydration is crucial
- Focus on health, not weight loss

## Free Health Screening

### Every Donation Includes
- Blood pressure check
- Pulse rate monitoring
- Temperature measurement
- Hemoglobin/hematocrit levels
- Complete blood screening

### Early Detection
Donors have caught early signs of:
- Anemia
- High blood pressure
- Irregular heartbeat
- Blood disorders
- Infectious diseases

## Mental Health Benefits

### Psychological Impact
- Increased self-esteem
- Sense of purpose
- Reduced stress levels
- Improved mood
- Social connection

### The "Helper's High"
- Release of endorphins
- Feeling of accomplishment
- Knowing you saved lives
- Community contribution

## Liver Health

### Iron Balance
- Prevents iron overload
- Reduces risk of fatty liver
- Helps hepatitis C patients
- Improves liver function tests

### Hemochromatosis Management
- Essential for genetic iron overload
- Therapeutic phlebotomy similar to donation
- Helps others while treating condition

## Blood Cell Production

### Stimulates New Cell Growth
- Body replaces donated blood quickly
- Stimulates bone marrow
- Produces fresh, young blood cells
- Maintains healthy blood production

### Anti-Aging Effect
- New cell production is rejuvenating
- Removes older cells
- Fresh blood improves vitality

## Reduced Risk of Blood Clots

### Improved Blood Flow
- Lower blood viscosity
- Reduced risk of deep vein thrombosis
- Better circulation
- Lower stroke risk

## Diabetes Management

### Research Findings
- Regular donation improves insulin sensitivity
- Better blood sugar control
- Reduced diabetes complications
- Lower HbA1c levels

## Longevity Benefits

### Life Expectancy
Studies suggest regular donors:
- Live longer on average
- Have fewer chronic diseases
- Maintain better health into old age
- Experience fewer emergency hospitalizations

## Optimal Donation Frequency

### Recommendations
- Whole blood: Every 56 days (6 times per year maximum)
- Platelets: Every 7 days (24 times per year maximum)
- Plasma: Every 28 days

### Maximizing Benefits
- Regular schedule is better than sporadic
- Allows body to adapt
- Maintains consistent health benefits
- Helps blood supply stability

## Important Considerations

### Not for Everyone
Consult your doctor if you have:
- Active health conditions
- Recent surgery
- Certain medications
- Pregnancy or recent childbirth

### Healthy Donation Practices
- Stay hydrated before and after
- Eat iron-rich foods
- Get adequate rest
- Follow all guidelines
- Listen to your body

## Nutritional Support

### Optimize Your Health
**Before Donation:**
- Iron-rich foods
- Vitamin C for absorption
- Adequate protein
- Plenty of fluids

**After Donation:**
- Continue hydration
- Eat balanced meals
- Iron supplementation if needed
- Rest when needed

## The Win-Win of Donation

Blood donation is unique because:
- Helps save up to 3 lives per donation
- Improves your own health
- Costs nothing
- Takes minimal time
- Creates community impact

## Start Your Healthy Habit

Ready to experience these benefits while saving lives?
- Schedule regular donations
- Track your health improvements
- Join the community of life-savers
- Make it a healthy habit

Remember: The best reason to donate is to help others, but knowing you're also helping yourself makes it even better!`,
    author: 'Dr. Lisa Martinez',
    authorTitle: 'Preventive Medicine Physician',
    authorImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&h=150&fit=crop',
    publishedDate: '2025-09-15',
    readTime: '9 min read',
    category: 'Health Benefits',
    image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1200&h=600&fit=crop',
    tags: ['health', 'benefits', 'wellness', 'science'],
    views: 2750,
    likes: 892
  },
  {
    id: 6,
    title: 'Blood Donation During COVID-19: What You Need to Know',
    slug: 'blood-donation-during-covid-19',
    excerpt: 'Stay informed about blood donation safety during the pandemic. Learn about protocols, eligibility, and why donations are more important than ever.',
    content: `The COVID-19 pandemic created unprecedented challenges for blood collection, but donations remain safe and critically important. Here's what you need to know about donating during these times.

## Safety First: Enhanced Protocols

### Donation Center Safety Measures
- Social distancing between donor stations
- Enhanced cleaning and disinfection
- Mandatory masks for staff and donors
- Temperature checks upon arrival
- Hand sanitizing stations everywhere
- Reduced capacity for spacing
- Appointment-only systems

### Donor Safety
- All equipment is sterile and single-use
- No risk of getting COVID from donating
- Extra sanitization between donors
- Staff trained in infection control
- Contactless check-in options
- Virtual queuing systems

## Eligibility After COVID

### Post-Infection Guidelines
**If you had COVID-19:**
- Wait until completely symptom-free
- No fever for at least 3 days without medication
- General waiting period: 10-14 days after recovery
- Positive test result: May need 14-day wait

**COVID Vaccination:**
- Most vaccines: Donate anytime after vaccination
- No waiting period for most COVID vaccines
- Exception: Certain types may require 2-week wait
- Bring vaccine card to appointment

### Convalescent Plasma
- Recovered patients may be eligible
- Antibodies in plasma help treat others
- Special collection requirements
- Contact blood center for details

## Why Donations Are Critical Now

### Shortage Challenges
The pandemic caused:
- Cancellation of thousands of blood drives
- 10% decrease in blood donations
- School and workplace drives eliminated
- Emergency supply shortages
- Delayed surgeries due to blood shortage

### Ongoing Needs
- Cancer patients still need treatment
- Accidents and emergencies continue
- Surgeries can't all be delayed
- Chronic illness patients depend on supply
- Blood has short shelf life (42 days)

## What to Expect

### Before You Go
1. Schedule an appointment online
2. Complete health questionnaire digitally
3. Stay home if you feel unwell
4. Wear a mask
5. Expect temperature check

### At the Center
1. Check-in (possibly contactless)
2. Sanitize hands
3. Health screening (may include COVID questions)
4. Donation as usual
5. Socially distanced refreshment area

### Modified Procedures
- Fewer donors at once
- More time between appointments
- Extended cleaning periods
- Virtual waiting rooms
- Pre-packaged snacks
- Grab-and-go refreshments

## Addressing Common Concerns

### "Can I get COVID from donating?"
**No.** Blood donation is safe. All equipment is sterile and used once.

### "Should I donate if I'm worried about exposure?"
Donation centers are among the safest places with strict protocols.

### "What if I've been vaccinated?"
Most vaccines have no waiting period. You can donate right after.

### "I had COVID months ago. Can I donate?"
Yes, once you've fully recovered and met the waiting period.

### "Are blood drives still happening?"
Many have resumed with safety protocols. Check local listings.

## The Critical Need

### Blood Shelf Life
- Red cells: 42 days
- Platelets: Just 5 days
- Plasma: Up to 1 year frozen
- Fresh supply always needed

### Patient Impact
Without sufficient donations:
- Surgeries are delayed
- Cancer treatments postponed
- Trauma care compromised
- Chronic patients suffer

## How You Can Help

### Regular Donation
- Schedule recurring appointments
- Set calendar reminders
- Make it a habit
- Recruit friends and family

### Spread Awareness
- Share your donation experience
- Post on social media
- Encourage others to donate
- Dispel myths and fears

### Host a Drive
- Virtual drives are possible
- Coordinate with blood centers
- Promote within your network
- Make it convenient for others

## Special Considerations

### High-Risk Individuals
Avoid donating if you:
- Have active COVID symptoms
- Recently exposed to COVID
- Are immunocompromised (consult doctor)
- Have underlying severe conditions

### Travel Restrictions
- Some international travel may require waiting
- Domestic travel usually fine
- Check specific guidelines
- Be honest during screening

## The Future of Blood Donation

### Innovations Emerging
- Mobile apps for scheduling
- Virtual reality for anxiety
- Contactless processes
- Enhanced tracking systems
- Home testing options

### Long-Term Changes
Some pandemic protocols may remain:
- Appointment systems
- Enhanced cleaning
- Digital check-in
- Social distancing options

## Your Role as a Life-Saver

### Making a Difference
During these challenging times:
- Your donation is more valuable than ever
- You're part of the solution
- Help prevent blood shortages
- Support your community
- Save lives safely

### Donate with Confidence
- Centers prioritize safety
- Risk is minimal
- Benefits are enormous
- You're protected
- Patients depend on you

## Take Action Today

Don't wait for emergencies. Be a hero:
1. Schedule your appointment now
2. Follow all safety guidelines
3. Encourage others to donate
4. Make regular donation a habit
5. Stay informed about guidelines

## Resources

- CDC Guidelines on Blood Donation
- American Red Cross Safety Protocols
- Local Blood Center Updates
- FDA Donor Eligibility Information

Together, we can maintain a safe, adequate blood supply and save lives during these unprecedented times!`,
    author: 'Dr. Robert Thompson',
    authorTitle: 'Infectious Disease Specialist',
    authorImage: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&h=150&fit=crop',
    publishedDate: '2025-09-10',
    readTime: '10 min read',
    category: 'Safety & Guidelines',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=1200&h=600&fit=crop',
    tags: ['covid-19', 'safety', 'pandemic', 'guidelines'],
    views: 1650,
    likes: 423
  }
];

export default placeholderData;
