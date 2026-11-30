/** A section body is a run of blocks: a paragraph (string), a bullet list, or a table. */
export type Block = string | { ul: string[] } | { table: { head: string[]; rows: string[][] } };
type Doc = { title: string; description: string; updated?: string; sections: { h?: string; p: Block[] }[] };

const contact = { h: "Contact", p: ["Email: enquiry@nunnari.academy", "Phone: +91 90033 13175"] };

export const legal: Record<"terms" | "privacy" | "refund", Doc> = {
  terms: {
    title: "Terms & Conditions",
    description: "The terms and conditions that govern your use of the Nunnari Academy website, learning platforms, AI programs, workshops and related services.",
    sections: [
      { p: ["Nunnari Academy (“Nunnari”, “we”, “our”, “us”) is an education and training institution based in India. These Terms and Conditions govern your access to and use of our website, platforms, programs, workshops, and associated services.", "By accessing this website or enrolling in any of our offerings, you confirm that you have read, understood, and agreed to be legally bound by these Terms and Conditions."] },
      { h: "Eligibility", p: ["There are no age restrictions to access Nunnari Academy programs. However, users below the age of 18 are advised to use the platform under the guidance of a parent or legal guardian."] },
      { h: "Acceptable Use", p: ["Users agree to use the website and services strictly for lawful and ethical purposes. Any attempt to compromise system security, misuse content, or engage in unlawful activities is strictly prohibited."] },
      { h: "Intellectual Property", p: ["All materials, including but not limited to branding, logos, curriculum, videos, text, graphics, and course content, are the exclusive intellectual property of Nunnari Academy and are protected under applicable laws."] },
      { h: "Payments & Enrollment", p: ["Enrollment into any program is confirmed only upon successful payment. Nunnari Academy offers both one-time and EMI-based payment options depending on the program."] },
      { h: "Limitation of Liability", p: ["Nunnari Academy shall not be liable for any indirect, incidental, or consequential damages arising from the use of its services, platforms, or content."] },
      { h: "Amendments", p: ["We reserve the right to update these Terms & Conditions at any time. Continued use of the website constitutes acceptance of the revised terms."] },
      contact,
    ],
  },
  privacy: {
    title: "Privacy Policy",
    description: "How Nunnari Academy collects, uses and protects your personal data when you visit the website, send an enquiry or enrol in our AI programs and workshops.",
    sections: [
      { p: ["Nunnari Academy is committed to safeguarding the privacy and personal information of its learners, visitors, and stakeholders. This Privacy Policy outlines how we collect, use, and protect personal data."] },
      { h: "Information Collected", p: ["We may collect personal details such as name, email address, contact number, educational background, course preferences, and payment-related information."] },
      { h: "Use of Information", p: ["Collected information is used solely for delivering educational services, processing enrollments, communication, support, and improving our offerings."] },
      { h: "Data Security", p: ["We employ industry-standard security practices to protect personal data from unauthorized access, disclosure, or misuse."] },
      { h: "Third-Party Services", p: ["We may engage trusted third-party services for analytics, communication, and payment processing. These services operate under their respective privacy policies."] },
      { h: "User Rights", p: ["Users may request access, correction, or deletion of their data, subject to applicable legal and operational requirements."] },
      contact,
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
