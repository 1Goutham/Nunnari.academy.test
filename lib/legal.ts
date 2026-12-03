/** A section body is a run of blocks: a paragraph (string), a bullet list, or a table. */
export type Block = string | { ul: string[] } | { table: { head: string[]; rows: string[][] } };
type Doc = { title: string; description: string; updated?: string; sections: { h?: string; p: Block[] }[] };

/*
 * Terms & Conditions and Privacy Policy: content pack v1 (policies/*.md), dated 1 December 2026 and
 * confirmed by Navaneeth. Working drafts for a training business in India; to be checked by a lawyer.
 * In a paragraph or list item, **double asterisks** mark bold text.
 */
export const legal: Record<"terms" | "privacy" | "refund", Doc> = {
  terms: {
    title: "Terms & Conditions",
    description: "The terms that apply when you use nunnari.academy or enrol in a Nunnari Academy program: fees, access, conduct, certificates and the placement guarantee.",
    updated: "1 December 2026",
    sections: [
      { p: ["These terms apply when you use www.nunnari.academy or enrol in any program offered by Nunnari Academy Private Limited (“Nunnari Academy”, “we”, “us”), a company registered in India with its office at Thudiyalur-Saravanampatti Road, Coimbatore, Tamil Nadu, India. By using the site or enrolling, you agree to these terms."] },
      { h: "1. Programs", p: [
        "1.1 Program details (content, duration, schedule, instructors and fee) are described on each program page. We may update content to keep it current with the industry. If we make a material change to a program you have paid for, we will tell you before it takes effect.",
        "1.2 Live classes run on the schedule shared at enrolment. If a class has to be moved, we give notice and a recording or a replacement class.",
        "1.3 Instructors named on a program page lead the program. If an instructor is unavailable for a session, a qualified member of our team will take it.",
      ] },
      { h: "2. Eligibility and admission", p: [
        "2.1 Some programs require a screening test or counselling call. We may decline an application if the program is not a good fit.",
        "2.2 You must be at least 18 years old to enrol, or have consent from a parent or guardian.",
        "2.3 You must give accurate information when you apply.",
      ] },
      { h: "3. Fees and payment", p: [
        "3.1 Fees are listed in Indian Rupees on each program page and include GST.",
        "3.2 Payment is by UPI or bank transfer to Nunnari Academy's official accounts only. If you choose an instalment plan, each instalment must be paid by its due date. We may pause access to classes and materials while an instalment is overdue.",
        "3.3 Early bird and other offers are valid only until the date shown and cannot be combined unless we say so.",
        "3.4 Refunds are covered by our Refund Policy.",
      ] },
      { h: "4. Your account and access", p: [
        "4.1 Your learner account is for you alone. Do not share your login, recordings or course materials with anyone else.",
        "4.2 Access to recorded content lasts for the period stated on the program page.",
      ] },
      { h: "5. Conduct", p: [
        "You agree to:",
        { ul: [
          "treat instructors, staff and other learners with respect, in classes and online groups",
          "not record, copy, resell or publish live classes or course materials",
          "not submit someone else's work as your own in projects or assessments",
          "not use our platforms for spam, harassment or anything unlawful",
        ] },
        "We may suspend or remove a learner who breaks these rules, without a refund for the remaining program.",
      ] },
      { h: "6. Intellectual property", p: [
        "6.1 All course content (videos, slides, notebooks, code templates, assessments and brochures) belongs to Nunnari Academy or its licensors. You may use it for your own learning only.",
        "6.2 Code you write for your own projects belongs to you. You may show it in your portfolio and on GitHub. Starter code we provide may be reused in your projects.",
        "6.3 We may share your capstone project title and a short description as a learner showcase only with your consent.",
      ] },
      { h: "7. Certificates", p: ["Certificates are issued when you meet the completion criteria for your program. A certificate shows that you completed our program. It is not a university degree or a government qualification."] },
      { h: "8. Career support and placement guarantee", p: [
        "8.1 Career support (mock interviews, resume and LinkedIn review, referrals and hiring days) is offered as described on the program page.",
        "8.2 The placement guarantee applies only to programs whose page says so, and only on the conditions stated there and in the Refund Policy. Apart from that guarantee, we do not promise a job, a salary or an interview.",
      ] },
      { h: "9. Recordings and photos", p: ["Live classes are recorded so learners can review them. If you turn on your camera or speak in a class, you may appear in the recording, which is shared only with learners of that batch. We will ask for your separate consent before using your name, image or testimonial in marketing."] },
      { h: "10. Third-party tools", p: ["Programs use third-party services such as Google Meet, GitHub and AI model providers. Your use of those services is subject to their own terms. You are responsible for any paid API usage on accounts you create, although every program can be completed on free tiers."] },
      { h: "11. Limitation of liability", p: ["We take care to keep our content accurate and our classes running. To the extent the law allows, our total liability to you for any claim about a program is limited to the fees you paid for that program. We are not liable for indirect losses, such as loss of earnings or opportunity."] },
      { h: "12. Changes to these terms", p: ["We may update these terms. The date at the top shows the latest version. Changes do not affect a program you have already paid for unless the law requires it or you agree."] },
      { h: "13. Governing law and disputes", p: ["These terms are governed by the laws of India. Courts in Coimbatore, Tamil Nadu have jurisdiction. Before going to court, please contact our grievance officer (see Help & Contact) so we can try to resolve the issue."] },
      { h: "14. Contact", p: ["enquiry@nunnari.academy · +91 90033 13175"] },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    description: "What personal data Nunnari Academy collects, why we use it, who we share it with, how long we keep it, and your rights under India's DPDP Act, 2023.",
    updated: "1 December 2026",
    sections: [
      { p: ["Nunnari Academy Private Limited (“we”, “us”) respects your privacy. This policy explains what personal data we collect through www.nunnari.academy, our forms, webinars and programs, how we use it, and your rights under India's Digital Personal Data Protection Act, 2023."] },
      { h: "1. What we collect", p: [{ ul: [
        "**Contact details:** name, email, phone and WhatsApp number, city",
        "**Education and work details:** college, degree, year of graduation, current role and experience, when you apply or register for a webinar",
        "**Program data:** screening test results, attendance, assignments, project submissions, assessment scores and feedback",
        "**Payment details:** amounts, dates and UPI or bank transaction references. We do not collect or store card numbers or UPI PINs.",
        "**Placement data** (AI Engineering only): applications, interviews and offers you share with us, so we can provide career support and assess the placement guarantee",
        "**Technical data:** device, browser, pages visited and approximate location, through cookies and analytics tools",
      ] }] },
      { h: "2. Why we use it", p: [
        { ul: [
          "To answer your enquiry and call you about the program you asked about",
          "To register you for webinars and send joining links and reminders",
          "To run your program: access, classes, recordings, assessments and certificates",
          "To process payments and send receipts",
          "To provide career support, and to check eligibility under the placement guarantee",
          "To improve our programs using feedback and anonymous usage data",
          "To send updates about new batches and webinars. You can opt out at any time.",
          "To meet legal, tax and accounting obligations",
        ] },
        "We process your data based on your consent, which you give when you submit a form or enrol, and where needed to deliver a program you signed up for or to comply with law.",
      ] },
      { h: "3. Who we share it with", p: [
        "We do not sell your personal data. We share it only with:",
        { ul: [
          "service providers that help us run the Academy (for example Google Workspace, Google Meet, our learner portal and database hosting, WhatsApp, analytics), under agreements that limit how they use it",
          "hiring partners, only for AI Engineering learners and only with your consent, when we refer you for a role",
          "Nunnari Labs Private Limited, our group company, for teaching and career support",
          "authorities, when the law requires it",
        ] },
      ] },
      { h: "4. Storage and security", p: ["Your data is stored on secure cloud services. Some providers may store data outside India. We use access controls, encryption in transit and limited staff access to protect it."] },
      { h: "5. How long we keep it", p: [
        { ul: [
          "Enquiry and webinar data: up to 2 years after your last contact with us",
          "Learner records, certificates and payment records: as long as the law requires (for example, up to 8 years for accounting records)",
          "Recordings of live classes: for 12 months after the batch ends",
        ] },
        "Then we delete or anonymise it.",
      ] },
      { h: "6. Your rights", p: [
        "You can ask us to:",
        { ul: [
          "tell you what personal data we hold about you",
          "correct or update it",
          "delete it, where we are not required to keep it by law",
          "stop sending you marketing messages",
          "withdraw consent you have given (this does not affect processing already done)",
        ] },
        "You may also nominate another person to exercise these rights on your behalf if you die or become unable to do so.",
        "To make a request, email enquiry@nunnari.academy or our grievance officer (details on the Help & Contact page). We respond within 30 days. If you are not satisfied with our response, you may complain to the Data Protection Board of India.",
      ] },
      { h: "7. Cookies", p: ["We use cookies to keep the site working and, with analytics tools such as Google Analytics and Meta Pixel, to understand which pages and campaigns help people find us. You can block cookies in your browser settings. The site still works without analytics cookies."] },
      { h: "8. Children", p: ["Our programs are for adults. If you are under 18, please enrol only with a parent or guardian's consent."] },
      { h: "9. Changes", p: ["We may update this policy. The date at the top shows the latest version."] },
      { h: "10. Contact", p: ["Nunnari Academy Private Limited, Thudiyalur-Saravanampatti Road, Coimbatore, Tamil Nadu, India", "enquiry@nunnari.academy · +91 90033 13175"] },
    ],
  },
  /*
   * Refund Policy: content pack v1 (policies/refund-policy.md), confirmed by Navaneeth on 1 Dec 2026.
   * A working draft for a training business in India; to be checked by a lawyer.
   * `updated` is the date this version went on the site.
   */
  refund: {
    title: "Refund Policy",
    description: "When you can get a refund from Nunnari Academy and how to ask for one: live programs, the recorded program, and the AI Engineering placement guarantee.",
    updated: "1 December 2026",
    sections: [
      { p: ["We want you to join a program that is right for you. This policy explains when you can get a refund and how to ask for one."] },
      {
        h: "1. AI Engineering and Advanced GenAI & Leadership (live programs)",
        p: [
          { table: { head: ["When you ask", "Refund"], rows: [
            ["More than 7 days before the batch starts", "Full fee paid, minus a Rs 2,000 processing fee"],
            ["Within 7 days before the start, or before the end of week 1", "50% of the fee paid"],
            ["After week 1", "No refund, except under the placement guarantee below"],
          ] } },
          "You can also move to the next batch once, instead of taking a refund, if you tell us at least 7 days before your batch starts.",
        ],
      },
      { h: "2. GenAI Essentials (recorded program)", p: ["You can ask for a full refund within 7 days of purchase if you have watched less than 20% of the lessons. After that, no refund is available."] },
      {
        h: "3. Placement guarantee (AI Engineering only)",
        p: [
          "If you are not placed within 6 months of finishing AI Engineering, you can claim a refund of 35% of the program fee you paid, as long as you met all of these conditions:",
          { ul: [
            "at least 85% attendance in live classes",
            "all 11 projects submitted, including the capstone",
            "an overall assessment score of at least 70%",
            "you took part in the mock interviews and hiring days we arranged",
            "you applied to the roles we referred you to and attended the interviews",
          ] },
          "“Placed” means you received an offer for an AI or ML role at Rs 4 LPA or above. If you decline an offer that meets this standard, the guarantee ends.",
          "To claim, email enquiry@nunnari.academy within 30 days after the 6-month period ends, with the subject “Placement guarantee claim”. We check your records and reply within 15 working days.",
        ],
      },
      { h: "4. When we cancel", p: ["If we cancel or postpone a batch and you do not want to join the new dates, we refund the full fee you paid."] },
      { h: "5. Not refundable", p: [{ ul: ["Free webinars and workshops (no fee)", "Removal from a program for breaking our Terms & Conditions", "Fees for a program you completed"] }] },
      { h: "6. How to ask for a refund", p: ["Email enquiry@nunnari.academy with the subject “Refund request”, your full name, program, batch, payment reference and the reason. We confirm receipt within 2 working days. Approved refunds are paid to the original UPI or bank account within 7 to 10 working days."] },
      { h: "7. Questions", p: ["enquiry@nunnari.academy · +91 90033 13175"] },
    ],
  },
};
