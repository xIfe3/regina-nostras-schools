import React, { useEffect } from "react";
import { BookOpen, CheckCircle2, ExternalLink, Lightbulb, X } from "lucide-react";
import { Link } from "react-router-dom";

type Portal = "admin" | "student" | "parent";

interface WalkthroughTopic {
  id: string;
  title: string;
  href: string;
  summary: string;
  requirements?: string;
  steps: string[];
  tips?: string[];
}

const signInTopic: WalkthroughTopic = {
  id: "sign-in",
  title: "Sign in and recover access",
  href: "/login",
  summary: "Use the portal account issued by the school. Password recovery works for admin, student, and parent accounts.",
  requirements: "The email address registered to the account and access to that email inbox.",
  steps: [
    "Open the login page, enter the account email and password, then choose Sign In. The system opens the dashboard for the account's role.",
    "If the password is forgotten, choose Forgot your password? and submit the registered email address.",
    "Open the reset email promptly. The link expires after 10 minutes; check spam or junk mail if it is not in the inbox.",
    "Choose a new password that is at least 6 characters and includes an uppercase letter, a lowercase letter, and a number. Confirm it and submit.",
    "A valid reset signs the account in and opens its dashboard. If the link expired, request a fresh one.",
  ],
  tips: ["Never share a reset link or password. A parent should use the email assigned to their parent account, not the student's email."],
};

const walkthroughs: Record<Portal, WalkthroughTopic[]> = {
  admin: [
    {
      id: "admin-dashboard",
      title: "Dashboard",
      href: "/admin/dashboard",
      summary: "Start here for school activity, key totals, pending work, and shortcuts to common tasks.",
      steps: [
        "Review the student, results, parent-account, and payment figures to understand what needs attention.",
        "Use the quick-action links to add students, upload or publish results, post announcements, or create events.",
        "Watch for draft-result and pending-payment notices; open the linked page to review each item.",
        "Use the student search in the top bar to find a student by name or student ID.",
      ],
      tips: ["A portal-access warning in the top bar means student or parent sign-in is disabled, or maintenance mode is active. Open System Settings to review it."],
    },
    {
      id: "admin-students",
      title: "All Students",
      href: "/admin/students",
      summary: "Find, filter, inspect, edit, and maintain student records and their family access.",
      requirements: "Search by student name or ID, or narrow the list by class or student status.",
      steps: [
        "Use the search and filters to locate the correct student, then open the record to check the identity and class before changing anything.",
        "Choose Edit Student to update personal, academic, contact, medical, or parent/guardian information.",
        "To correct family details, enter the parent or guardian's name, phone, and a valid email address in the editor, then save.",
        "Saving an email can create a parent login or link an existing parent account. If the email cannot be delivered, open Parent Portal Access on the student's record to issue credentials another way.",
        "Use the Parent Portal Access panel to check whether a login is linked, create one if the student has a guardian email, or reset/resend credentials. Confirm before resetting because the old password stops working.",
      ],
      tips: ["Guardian email is used to choose the parent account; a guardian email takes priority, followed by father and then mother. One parent account can be linked to siblings using the same email."],
    },
    {
      id: "admin-add-student",
      title: "Add Student",
      href: "/admin/students/add",
      summary: "Create a student record and their student portal login, with optional parent portal access.",
      requirements: "Accurate student identity and contact details, class/admission details, and a valid student email. Add a guardian email if the family should receive portal access.",
      steps: [
        "Complete the required personal, contact/address, class, admission, and status fields. Check spelling and dates before saving.",
        "Add parent/guardian name and phone. Add the email address that should own parent access; guardian is considered before father and mother.",
        "Add relevant medical or emergency-contact information and an optional profile photo if available.",
        "Submit the form and review the success message and any generated login details. Share temporary credentials privately and ask the recipient to change the password.",
        "Open the new student record to confirm the saved information and verify the Parent Portal Access panel when a guardian email was supplied.",
      ],
      tips: ["An email already used by another non-parent account cannot be used for a parent login. Correct the family email before provisioning access."],
    },
    {
      id: "admin-bulk-upload",
      title: "Bulk Upload Students",
      href: "/admin/students/bulk-upload",
      summary: "Import multiple student records from the supported spreadsheet template.",
      requirements: "Use the downloadable template and verify the class, contact, and guardian columns before importing.",
      steps: [
        "Download the current student template from the page; do not rename or remove its required columns.",
        "Enter one student per row. Check required fields, valid email addresses, dates, and unique student IDs where applicable.",
        "Upload the completed file and review the import summary rather than assuming every row succeeded.",
        "Download or review row-level errors, fix those rows in the source sheet, and upload the corrected rows.",
        "Open a few imported records to confirm details and parent portal status.",
      ],
      tips: ["Keep a copy of the original spreadsheet. Fix duplicate or malformed emails before retrying so accounts are not linked to the wrong family."],
    },
    {
      id: "admin-student-editor",
      title: "Edit Student and Guardian",
      href: "/admin/students",
      summary: "Update an existing student's record, including the parent or guardian contact used for portal access.",
      requirements: "The student record must exist. Use the correct contact email before saving family changes.",
      steps: [
        "Open All Students, search for the record, and select Edit Student.",
        "Update the relevant personal, academic, contact, address, parent/guardian, and medical fields.",
        "For a new parent login, enter a valid guardian or parent email. The guardian email takes precedence when more than one family email is listed.",
        "Save changes and read the notification: the system may create a new parent login, link an existing one, or report an email conflict.",
        "Return to the student record and use Parent Portal Access to confirm the linked email. If email delivery failed, use the panel's show-password option and pass the credentials privately.",
      ],
      tips: ["Changing the selected guardian email can move the student from the former parent account to the account matching the new email. Verify the address before saving."],
    },
    {
      id: "admin-upload-results",
      title: "Upload Results",
      href: "/admin/results",
      summary: "Create result drafts from the class spreadsheet template.",
      requirements: "Choose the correct class, academic session, and term. Enter scores in the expected columns.",
      steps: [
        "Choose the class/session/term and download the generated results sheet so student IDs match school records.",
        "Fill in subject scores from 0 to 100. Leave a subject blank only when the student does not take it.",
        "Upload the completed sheet and inspect successful and failed row counts.",
        "Fix any reported student ID, subject, or score errors and re-upload corrected rows.",
        "Treat uploaded records as drafts. Continue to Publish Results to review and make them visible to families.",
      ],
      tips: ["Students and parents cannot see drafts. Publishing is a separate step and can trigger result notifications."],
    },
    {
      id: "admin-publish-results",
      title: "Publish Results",
      href: "/admin/results/view",
      summary: "Review result records, preview report sheets, and control what families can see.",
      steps: [
        "Filter by session, term, class, and draft/published status to find the intended results.",
        "Inspect each record for the correct student and scores. Open the printable sheet preview when needed.",
        "Publish only after review. Published results become visible to students and parents and may send notifications.",
        "If a result needs correction or must be hidden, use the page's edit/unpublish controls and confirm the resulting status.",
        "Use the report/print action to review the formatted result sheet; school branding and report options come from System Settings.",
      ],
      tips: ["Do not publish while a bulk upload still has unresolved row errors."],
    },
    {
      id: "admin-events",
      title: "Events",
      href: "/admin/events",
      summary: "Create and maintain school-calendar events and choose their audience.",
      steps: [
        "Choose Add Event and enter the event title, description, date/time, and any location or organizer details.",
        "Select the intended audience (for example students, parents, staff, or all) and set the event status.",
        "Save the event, then check it in the list using search and status/type filters.",
        "Use view or edit to verify published details; delete only when the event should be removed.",
      ],
      tips: ["Check audience and date carefully before publishing because those determine who sees the event and when."],
    },
    {
      id: "admin-payments",
      title: "Payments",
      href: "/admin/payments",
      summary: "Review receipt submissions, decide whether to verify or reject them, and export payment records.",
      steps: [
        "Search by student or payment details, then filter by status, academic session, and term.",
        "Open a payment and inspect the receipt, student, amount, and period before taking action.",
        "Verify a correct submission. Reject an incorrect one and provide a clear reason so the family knows what to fix.",
        "Use the receipt download action when a local copy is required.",
        "Use Export CSV after applying the desired filters to download the matching payment data.",
      ],
      tips: ["A student and parent share the same child payment record; check for an existing submission before requesting another receipt."],
    },
    {
      id: "admin-announcements",
      title: "Announcements",
      href: "/admin/announcements",
      summary: "Publish school news and target it to the appropriate portal audience.",
      steps: [
        "Use search and category/status filters to find existing posts; pin, edit, view, or delete them from the list.",
        "Choose New Announcement and fill in the title, summary, full content, and category.",
        "Add relevant images, attachments, and tags if needed. Set the target audience, publish/schedule status, and expiry options.",
        "Preview the content and audience before saving or publishing.",
        "Return to the list to confirm the announcement is in the intended state and pinned only if it should stay prominent.",
      ],
      tips: ["Use a clear title and include dates, instructions, or action owners in the full announcement."],
    },
    {
      id: "admin-settings",
      title: "System Settings",
      href: "/admin/settings",
      summary: "Configure school identity, printed result sheets, portal availability, and login notices.",
      steps: [
        "School & letterhead: maintain school details, logo, and optional full letterhead, then save that section.",
        "Result sheet: configure the title, principal, footer, signature, stamp, and which report sections appear.",
        "Portal access: enable or disable student and parent sign-in, or turn on maintenance mode; set the message users will see and save.",
        "Login notices: create or edit a notice, choose its type, active dates, and whether it appears once or again to people who saw it.",
        "Review the saved state after each change. Admin sign-in remains available so access can be restored.",
      ],
      tips: ["Maintenance mode signs out students and parents. Avoid enabling it during active use unless that is intentional."],
    },
    {
      id: "admin-profile",
      title: "My Profile",
      href: "/admin/profile",
      summary: "Maintain administrator details, profile photo, and account password.",
      steps: [
        "Review your profile and choose Edit Profile to change the available personal/contact details.",
        "Save changes and verify the updated values.",
        "Use the photo control to upload a clear image within the displayed file-size limit.",
        "Use the password action to enter the current password, new password, and confirmation.",
        "Sign out when finished on a shared computer.",
      ],
      tips: ["Forgot your current password? Use the public Forgot Password link on the login page instead of repeatedly guessing."],
    },
    signInTopic,
  ],
  student: [
    {
      id: "student-dashboard",
      title: "Dashboard",
      href: "/student/dashboard",
      summary: "Your starting page for school updates, academic information, and shortcuts.",
      steps: [
        "Check the student name, class, and summary cards to make sure you are signed into the correct account.",
        "Review recent results, notices, and upcoming calendar information shown on the page.",
        "Use the quick links to open Results, Payments, Profile, or Academic Calendar.",
        "Open the sidebar to move between all sections. Sign out from the account control when using a shared device.",
      ],
    },
    {
      id: "student-results",
      title: "My Results",
      href: "/student/results",
      summary: "View results the school has published for your account.",
      steps: [
        "Choose the session and term filters to find the report you need.",
        "Open a result and review each subject, score, grade, and overall summary.",
        "Use the available print or download action to keep a copy for reference.",
        "If a result is missing or looks incorrect, contact the school office; only administrators can upload or publish results.",
      ],
      tips: ["Draft results are not visible in the student portal. Wait for the school to publish them."],
    },
    {
      id: "student-payments",
      title: "Payments",
      href: "/student/payments",
      summary: "Upload fee-payment receipts and track whether the school has reviewed them.",
      requirements: "A clear receipt image or document and the correct fee/session/term details.",
      steps: [
        "Check the payment list first to see whether you or a parent already submitted a receipt for that fee.",
        "Choose the receipt-upload action, select the correct fee period, enter the requested details, and attach a readable receipt.",
        "Submit once, then return to the payments list to track pending, verified, or rejected status.",
        "If rejected, read the reason, correct the issue, and contact the school if you are unsure before resubmitting.",
      ],
      tips: ["Students and parents share a child's payment record, so coordinate before uploading to avoid duplicate receipts."],
    },
    {
      id: "student-calendar",
      title: "Academic Calendar",
      href: "/student/calendar",
      summary: "Browse school events and dates relevant to students.",
      steps: [
        "Browse the calendar/list for upcoming dates and event details.",
        "Use the available calendar controls to move between dates or views.",
        "Open an event to read its time, location, and description.",
        "Ask the school office if an important event is missing or its details appear wrong.",
      ],
    },
    {
      id: "student-profile",
      title: "My Profile",
      href: "/student/profile",
      summary: "Review your student and school-record information.",
      steps: [
        "Check your name, student ID, class, and the contact information displayed.",
        "Use profile photo controls only if the page allows an update.",
        "For a correction to official student or guardian details, contact the school administrator; those records are maintained by school staff.",
      ],
    },
    {
      id: "student-settings",
      title: "Settings",
      href: "/student/settings",
      summary: "Review account, password, notification, and security options shown for students.",
      steps: [
        "Open the Profile & Password section to review your account email and available password controls.",
        "When changing a password, provide the current password, enter a new one of at least 6 characters, and confirm it.",
        "Review notification and security preferences before changing them.",
        "If an option does not save or is unavailable, contact the school rather than assuming the preference has been stored.",
      ],
      tips: ["Use Forgot your password? on the login page if you no longer know the current password."],
    },
    signInTopic,
  ],
  parent: [
    {
      id: "parent-dashboard",
      title: "Dashboard and child selector",
      href: "/parent/dashboard",
      summary: "See linked children and switch which child's results and payments you are viewing.",
      steps: [
        "Check the child selector in the top bar. Choose the child whose information you want to view.",
        "Review the overview for that child, including school and recent activity.",
        "Use the Results or Payments shortcuts to open the selected child's records.",
        "If a child is missing, contact the school office and confirm that the email used for your parent login is on that child's guardian record.",
      ],
      tips: ["Always check the selected child's name before uploading a receipt or reviewing results."],
    },
    {
      id: "parent-results",
      title: "Results",
      href: "/parent/results",
      summary: "Review and download published results for your selected child.",
      steps: [
        "Select the correct child from the top-bar selector.",
        "Choose the session or term and open the result to inspect the report.",
        "Use the print/download action when you need a copy.",
        "Contact the school if a published report appears incorrect or is missing.",
      ],
      tips: ["Only published results appear in the portal; ask the school about results that are still being prepared."],
    },
    {
      id: "parent-payments",
      title: "Payments",
      href: "/parent/payments",
      summary: "Submit fee receipts for your child and track school verification.",
      requirements: "The correct child and fee period, plus a clear receipt image or document.",
      steps: [
        "Select the correct child and review existing submissions first.",
        "Choose the receipt-upload action, complete the fee/session/term details, attach the receipt, and submit.",
        "Return to the payment list to track whether the receipt is pending, verified, or rejected.",
        "If rejected, follow the reason shown and contact the school if you need clarification.",
      ],
      tips: ["Payments are shared with the student's portal. Coordinate with your child to avoid duplicate uploads."],
    },
    {
      id: "parent-settings",
      title: "Settings",
      href: "/parent/settings",
      summary: "Update the parent contact details and change the account password.",
      steps: [
        "Edit your name or phone number under My details and save.",
        "The login email is shown but cannot be changed here; contact the school office to update it.",
        "To change the password, enter the current password, the new password, and confirmation.",
        "Use a unique password and sign out on shared devices.",
      ],
      tips: ["If the current password is unavailable, use Forgot your password? on the login page."],
    },
    signInTopic,
  ],
};

const currentTopicId = (portal: Portal, pathname: string): string => {
  if (portal === "admin") {
    if (/^\/admin\/students\/[^/]+\/edit\/?$/.test(pathname)) return "admin-student-editor";
    if (/^\/admin\/students\/(?!add(?:\/|$)|bulk-upload(?:\/|$))[^/]+\/?$/.test(pathname)) return "admin-students";
    if (/^\/admin\/students\/add/.test(pathname)) return "admin-add-student";
    if (/^\/admin\/students\/bulk-upload/.test(pathname)) return "admin-bulk-upload";
    if (/^\/admin\/results\/view/.test(pathname)) return "admin-publish-results";
    if (/^\/admin\/results/.test(pathname)) return "admin-upload-results";
    if (/^\/admin\/events/.test(pathname)) return "admin-events";
    if (/^\/admin\/payments/.test(pathname)) return "admin-payments";
    if (/^\/admin\/announcements\/(create|[^/]+\/edit)/.test(pathname)) return "admin-announcements";
    if (/^\/admin\/announcements/.test(pathname)) return "admin-announcements";
    if (/^\/admin\/settings/.test(pathname)) return "admin-settings";
    if (/^\/admin\/profile/.test(pathname)) return "admin-profile";
    if (/^\/admin\/students/.test(pathname)) return "admin-students";
    return "admin-dashboard";
  }
  if (portal === "student") {
    if (pathname.startsWith("/student/results")) return "student-results";
    if (pathname.startsWith("/student/payments")) return "student-payments";
    if (pathname.startsWith("/student/calendar")) return "student-calendar";
    if (pathname.startsWith("/student/profile")) return "student-profile";
    if (pathname.startsWith("/student/settings")) return "student-settings";
    return "student-dashboard";
  }
  if (pathname.startsWith("/parent/results")) return "parent-results";
  if (pathname.startsWith("/parent/payments")) return "parent-payments";
  if (pathname.startsWith("/parent/settings")) return "parent-settings";
  return "parent-dashboard";
};

interface DashboardWalkthroughProps {
  portal: Portal;
  pathname: string;
  onClose: () => void;
}

const DashboardWalkthrough: React.FC<DashboardWalkthroughProps> = ({
  portal,
  pathname,
  onClose,
}) => {
  const topics = walkthroughs[portal];
  const activeTopicId = currentTopicId(portal, pathname);
  const portalLabel = portal === "admin" ? "Administrator" : portal === "student" ? "Student" : "Parent";

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const scrollToTopic = (id: string) => {
    document.getElementById(`walkthrough-${id}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-0 sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="walkthrough-title"
        className="flex h-full w-full max-w-6xl flex-col overflow-hidden bg-white shadow-2xl sm:h-[min(90vh,900px)] sm:rounded-2xl"
      >
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0C4A9F]">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 id="walkthrough-title" className="text-lg font-semibold text-slate-900">
                {portalLabel} portal walkthrough
              </h2>
              <p className="text-sm text-slate-500">A practical guide to every page and the main tasks.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close walkthrough"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex min-h-0 flex-1">
          <nav aria-label="Walkthrough contents" className="sidebar-scrollbar-hidden hidden w-64 flex-shrink-0 overflow-y-auto border-r border-slate-200 bg-slate-50 p-3 sm:block">
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-400">All pages and tasks</p>
            {topics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => scrollToTopic(topic.id)}
                className={`mb-1 flex w-full items-start gap-2 rounded-lg px-3 py-2.5 text-left text-sm ${
                  topic.id === activeTopicId
                    ? "bg-blue-100 font-semibold text-[#0C4A9F]"
                    : "text-slate-600 hover:bg-white hover:text-slate-900"
                }`}
              >
                {topic.id === activeTopicId ? <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" /> : <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-slate-300" />}
                <span>{topic.title}</span>
              </button>
            ))}
          </nav>

          <main className="min-w-0 flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-7">
            <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">
              <p className="font-semibold">How to use this guide</p>
              <p className="mt-1">This walkthrough covers the whole {portalLabel.toLowerCase()} portal. Select a topic in the contents or scroll through each page in order. Use “Open page” to jump into the system.</p>
            </div>
            <div className="space-y-5">
              {topics.map((topic, index) => (
                <article
                  key={topic.id}
                  id={`walkthrough-${topic.id}`}
                  className={`scroll-mt-5 rounded-xl border p-5 sm:p-6 ${
                    topic.id === activeTopicId ? "border-blue-300 bg-blue-50/40" : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#0C4A9F] text-sm font-semibold text-white">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-slate-900">{topic.title}</h3>
                        <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">{topic.summary}</p>
                      </div>
                    </div>
                    <Link
                      to={topic.href}
                      onClick={onClose}
                      className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-[#0C4A9F] hover:border-blue-300 hover:bg-blue-50"
                    >
                      Open page <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  {topic.requirements && (
                    <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
                      <strong>Before you start:</strong> {topic.requirements}
                    </p>
                  )}
                  <ol className="mt-4 space-y-3">
                    {topic.steps.map((step, stepIndex) => (
                      <li key={step} className="flex gap-3 text-sm leading-6 text-slate-700">
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                          {stepIndex + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  {topic.tips?.map((tip) => (
                    <p key={tip} className="mt-4 flex gap-2 rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-sm leading-5 text-emerald-900">
                      <Lightbulb className="mt-0.5 h-4 w-4 flex-shrink-0" />
                      <span><strong>Tip:</strong> {tip}</span>
                    </p>
                  ))}
                </article>
              ))}
            </div>
            <p className="mt-6 text-center text-xs text-slate-400">Press Esc or use the close button to return to the dashboard.</p>
          </main>
        </div>
      </section>
    </div>
  );
};

export default DashboardWalkthrough;
