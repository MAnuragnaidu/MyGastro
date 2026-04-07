export const testimonials = [
  {
    id: 1,
    quote:
      "The AI triage helped me understand my symptoms before my visit. My specialist had everything ready — it felt coordinated and calm.",
    name: "Sarah M.",
    role: "Patient · Crohn’s care",
    initials: "SM",
  },
  {
    id: 2,
    quote:
      "As a clinician, having structured intake and imaging in one place saves hours every week. The workflow actually matches how we practice.",
    name: "Dr. James Okonkwo",
    role: "Gastroenterologist",
    initials: "JO",
  },
  {
    id: 3,
    quote:
      "Scheduling, reminders, and report access are seamless for our family. Finally a portal that doesn’t feel like it was built in 2005.",
    name: "Elena R.",
    role: "Patient · IBS program",
    initials: "ER",
  },
];

export const patientAppointments = [
  {
    id: "apt-1",
    doctor: "Dr. James Okonkwo",
    specialty: "Gastroenterology",
    date: "Apr 12, 2026",
    time: "10:30 AM",
    status: "Confirmed",
    location: "mygastro Clinic · Downtown",
  },
  {
    id: "apt-2",
    doctor: "Dr. Priya Nair",
    specialty: "Hepatology",
    date: "May 3, 2026",
    time: "2:00 PM",
    status: "Pending",
    location: "Telehealth",
  },
];

export const patientReports = [
  {
    id: "rep-1",
    title: "Upper endoscopy summary",
    date: "Mar 18, 2026",
    provider: "Dr. James Okonkwo",
    status: "Final",
  },
  {
    id: "rep-2",
    title: "Calprotectin · stool panel",
    date: "Feb 2, 2026",
    provider: "mygastro Lab",
    status: "Final",
  },
  {
    id: "rep-3",
    title: "Liver function panel",
    date: "Jan 9, 2026",
    provider: "Dr. Priya Nair",
    status: "Amended",
  },
];

export const doctorAppointments = [
  {
    id: "d1",
    patient: "Sarah M.",
    reason: "Follow-up · IBD maintenance",
    date: "Apr 7, 2026",
    time: "9:00 AM",
    type: "In person",
  },
  {
    id: "d2",
    patient: "Marcus Chen",
    reason: "New patient · reflux",
    date: "Apr 7, 2026",
    time: "11:15 AM",
    type: "Telehealth",
  },
  {
    id: "d3",
    patient: "Elena R.",
    reason: "IBS program check-in",
    date: "Apr 8, 2026",
    time: "8:45 AM",
    type: "In person",
  },
];

export const doctorPatients = [
  { id: "p1", name: "Sarah M.", mrn: "MG-10492", lastVisit: "Mar 28, 2026", flag: "Stable" },
  { id: "p2", name: "Marcus Chen", mrn: "MG-22108", lastVisit: "Apr 1, 2026", flag: "Review labs" },
  { id: "p3", name: "Elena R.", mrn: "MG-88301", lastVisit: "Feb 14, 2026", flag: "Program" },
  { id: "p4", name: "David Hughes", mrn: "MG-55120", lastVisit: "Jan 30, 2026", flag: "Stable" },
];

export const adminDoctors = [
  { id: "doc1", name: "Dr. James Okonkwo", specialty: "Gastroenterology", patients: 184, status: "Active" },
  { id: "doc2", name: "Dr. Priya Nair", specialty: "Hepatology", patients: 96, status: "Active" },
  { id: "doc3", name: "Dr. Amélie Fortin", specialty: "GI surgery", patients: 42, status: "On leave" },
];

export const adminPatients = [
  { id: "pt1", name: "Sarah M.", plan: "Commercial", lastActive: "Today", risk: "Low" },
  { id: "pt2", name: "Marcus Chen", plan: "Medicare", lastActive: "Yesterday", risk: "Low" },
  { id: "pt3", name: "Elena R.", plan: "Commercial", lastActive: "3d ago", risk: "Moderate" },
  { id: "pt4", name: "David Hughes", plan: "Medicaid", lastActive: "1w ago", risk: "Low" },
];

export const adminAnalytics = [
  { label: "Active patients", value: "12,480", delta: "+4.2%", trend: "up" },
  { label: "Appointments (30d)", value: "3,942", delta: "+1.8%", trend: "up" },
  { label: "Avg. wait time", value: "11 min", delta: "−2.1 min", trend: "up" },
  { label: "Satisfaction (NPS)", value: "62", delta: "+3", trend: "up" },
];
