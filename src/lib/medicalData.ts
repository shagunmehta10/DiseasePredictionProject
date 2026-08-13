export type Doctor = {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  rating: string;
  fee: string;
  location: string;
  about: string;
  availability: string[];
};

export const doctors: Doctor[] = [
  {
    id: "dr-sarah-sharma",
    name: "Dr. Sarah Sharma",
    specialization: "General Physician",
    experience: "10 years",
    rating: "4.9",
    fee: "₹500",
    location: "Delhi",
    about:
      "Experienced physician specializing in general health, preventive care and common medical conditions.",
    availability: ["10:00 AM", "11:00 AM", "3:00 PM", "5:00 PM"],
  },
  {
    id: "dr-rahul-mehta",
    name: "Dr. Rahul Mehta",
    specialization: "Cardiologist",
    experience: "12 years",
    rating: "4.8",
    fee: "₹800",
    location: "Gurgaon",
    about:
      "Cardiology specialist focused on heart health, cardiovascular risk assessment and consultation.",
    availability: ["9:00 AM", "12:00 PM", "4:00 PM", "6:00 PM"],
  },
  {
    id: "dr-priya-singh",
    name: "Dr. Priya Singh",
    specialization: "Dermatologist",
    experience: "8 years",
    rating: "4.9",
    fee: "₹600",
    location: "Delhi",
    about:
      "Dermatology specialist providing consultation for skin, hair and common dermatological conditions.",
    availability: ["10:00 AM", "1:00 PM", "3:00 PM", "6:00 PM"],
  },
  {
    id: "dr-amit-verma",
    name: "Dr. Amit Verma",
    specialization: "Neurologist",
    experience: "15 years",
    rating: "4.7",
    fee: "₹900",
    location: "Noida",
    about:
      "Neurologist specializing in neurological consultation and assessment.",
    availability: ["11:00 AM", "2:00 PM", "5:00 PM"],
  },
];

export type Consultation = {
  id: string;
  doctorId: string;
  doctorName: string;
  patientName: string;
  patientPhone: string;
  date: string;
  time: string;
  reason: string;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt: string;
};

export function getConsultations(): Consultation[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    return JSON.parse(
      localStorage.getItem("consultations") || "[]"
    );
  } catch {
    return [];
  }
}

export function saveConsultations(
  consultations: Consultation[]
) {
  localStorage.setItem(
    "consultations",
    JSON.stringify(consultations)
  );
}