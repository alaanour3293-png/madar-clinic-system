/* Madar clinic demo — seeded patients, today's appointments, visits and money. */
(function () {
  function iso(offset) {
    var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + offset);
    return d.toISOString().slice(0, 10);
  }
  window.SEED = {
    clinic_ar: "عيادة مَدار", clinic_en: "Madar Clinic",
    doctor_ar: "د. علاء علي", doctor_en: "Dr Alaa Ali",
    specialty_ar: "باطنة وأطفال", specialty_en: "Internal medicine and paediatrics",
    doctors: [
      { id: "dc1", name_ar: "د. علاء علي", name_en: "Dr Alaa Ali", room_ar: "عيادة ١", room_en: "Room 1", from: "16:00", to: "21:00", days: [0, 1, 2, 3, 4] },
      { id: "dc2", name_ar: "د. منى شريف", name_en: "Dr Mona Sherif", room_ar: "عيادة ٢", room_en: "Room 2", from: "17:00", to: "22:00", days: [0, 2, 4, 6] }
    ],
    patients: [
      { id: "pa1", name_ar: "سارة إبراهيم", name_en: "Sara Ibrahim", phone: "01012345678", age: 34, allergies_ar: "بنسلين", allergies_en: "Penicillin", notes_ar: "ضغط مرتفع", notes_en: "High blood pressure", since: iso(-400) },
      { id: "pa2", name_ar: "يوسف إبراهيم", name_en: "Youssef Ibrahim", phone: "01012345678", age: 7, allergies_ar: "لا يوجد", allergies_en: "None", notes_ar: "", notes_en: "", since: iso(-300) },
      { id: "pa3", name_ar: "محمد الشريف", name_en: "Mohamed El Sherif", phone: "01198765432", age: 45, allergies_ar: "أسبرين", allergies_en: "Aspirin", notes_ar: "سكر type 2", notes_en: "Type 2 diabetes", since: iso(-260) },
      { id: "pa4", name_ar: "هدى مصطفى", name_en: "Hoda Mostafa", phone: "01234567890", age: 29, allergies_ar: "لا يوجد", allergies_en: "None", notes_ar: "", notes_en: "", since: iso(-150) },
      { id: "pa5", name_ar: "أحمد سامي", name_en: "Ahmed Samy", phone: "01066667777", age: 52, allergies_ar: "لا يوجد", allergies_en: "None", notes_ar: "عملية قلب", notes_en: "Cardiac history", since: iso(-90) },
      { id: "pa6", name_ar: "جنى وليد", name_en: "Jana Walid", phone: "01088889999", age: 4, allergies_ar: "لا يوجد", allergies_en: "None", notes_ar: "", notes_en: "", since: iso(-40) }
    ],
    appointments: [
      { id: "ap1", doctorId: "dc1", patientId: "pa1", date: iso(0), time: "16:00", status: "done", walkin: false },
      { id: "ap2", doctorId: "dc1", patientId: "pa2", date: iso(0), time: "16:30", status: "in_room", walkin: false },
      { id: "ap3", doctorId: "dc1", patientId: "pa3", date: iso(0), time: "17:00", status: "waiting", walkin: false },
      { id: "ap4", doctorId: "dc1", patientId: "pa4", date: iso(0), time: "17:30", status: "no_show", walkin: false },
      { id: "ap5", doctorId: "dc1", patientId: "pa6", date: iso(0), time: "18:00", status: "waiting", walkin: true },
      { id: "ap6", doctorId: "dc2", patientId: "pa5", date: iso(0), time: "17:15", status: "waiting", walkin: false },
      { id: "ap7", doctorId: "dc1", patientId: "pa1", date: iso(1), time: "16:00", status: "waiting", walkin: false }
    ],
    visits: [
      {
        id: "vi1", appointmentId: "ap1", patientId: "pa1", doctorId: "dc1", date: iso(0), time: "16:05",
        complaint_ar: "صداع ودوخة من ٣ أيام", complaint_en: "Headache and dizziness for 3 days",
        diagnosis_ar: "ارتفاع ضغط الدم", diagnosis_en: "Raised blood pressure",
        rx: [
          { drug_ar: "كونكور ٥ مجم", drug_en: "Concor 5mg", dose_ar: "قرص صباحًا", dose_en: "1 tablet morning", days: 30 },
          { drug_ar: "بانادول إكسترا", drug_en: "Panadol Extra", dose_ar: "قرص عند اللزوم", dose_en: "1 tablet as needed", days: 5 }
        ],
        fee: 200, paid: 200, payMethod: "cash"
      },
      {
        id: "vi2", appointmentId: "ap0", patientId: "pa3", doctorId: "dc1", date: iso(-12), time: "17:20",
        complaint_ar: "متابعة سكر", complaint_en: "Diabetes follow-up",
        diagnosis_ar: "سكر منتظم", diagnosis_en: "Controlled diabetes",
        rx: [{ drug_ar: "جلوكوفاج ٥٠٠", drug_en: "Glucophage 500", dose_ar: "قرص مرتين", dose_en: "1 tablet twice", days: 30 }],
        fee: 150, paid: 100, payMethod: "cash"
      },
      {
        id: "vi3", appointmentId: "ap0", patientId: "pa5", doctorId: "dc2", date: iso(-30), time: "18:00",
        complaint_ar: "نهجان مع المجهود", complaint_en: "Shortness of breath on effort",
        diagnosis_ar: "قصور بسيط بوظيفة القلب", diagnosis_en: "Mild cardiac impairment",
        rx: [{ drug_ar: "أسبرين ٧٥", drug_en: "Aspirin 75", dose_ar: "قرص بعد الغدا", dose_en: "1 tablet after lunch", days: 30 }],
        fee: 250, paid: 250, payMethod: "card"
      }
    ]
  };
})();
