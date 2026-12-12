import type { Metadata } from "next";
import LegalPage, { Section, Table } from "@/components/LegalPage";
import { buildPageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, GITHUB_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "What Setu accesses in your Google account (send-only gmail.send scope), how that data is used, protected and retained, and how to delete your account and data.",
  path: "/privacy",
});

const UPDATED = "10 December 2026";

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      updated={UPDATED}
      intro="Setu sends email from your own Gmail account. This page sets out exactly what it can see, what it stores, and how to remove it."
    >
      <Section title="The short version">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Setu can send email as you. It cannot read your inbox.</li>
          <li>It never sees or stores your Google password.</li>
          <li>
            The sign-in tokens that keep your connection alive are stored
            encrypted, and deleted when you delete your account.
          </li>
          <li>
            Your data is never sold, never used for advertising, and never used
            to train AI models.
          </li>
          <li>
            You can delete your account and all your data yourself, instantly,
            from the dashboard.
          </li>
        </ul>
      </Section>

      <Section title="What Setu accesses in your Google account">
        <p>
          When you connect Setu, Google asks you to grant these permissions and
          nothing else:
        </p>
        <Table
          head={["Permission", "Why"]}
          rows={[
            [
              <code key="1">gmail.send</code>,
              "To send the emails you approve, from your account.",
            ],
            [
              <code key="2">userinfo.email</code>,
              "To know which account you are, so your data is yours.",
            ],
            [<code key="3">openid</code>, "Standard sign-in identifier."],
          ]}
        />
        <p>
          <strong className="text-[var(--text-primary)]">
            Setu cannot read your inbox.
          </strong>{" "}
          Reading mail requires a separate permission
          (<code>gmail.readonly</code> or similar) that Setu never requests and
          could not use. This is not a policy choice we could quietly reverse —
          it is the boundary Google enforces on the permission you granted.
          Replies from the people you email go to your inbox only.
        </p>
      </Section>

      <Section title="How Setu uses your data">
        <p>
          Google user data (your account ID, email address, name, and the
          ability to send mail as you) is used for one purpose: to provide the
          features you see in Setu.
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Your account ID and email identify you, so your data is yours.</li>
          <li>
            The <code>gmail.send</code> permission is used only to deliver an
            email you asked Setu to send, at the moment you ask.
          </li>
          <li>
            Your send history is used to show you your own activity, enforce
            daily limits, and stop you emailing the same person twice.
          </li>
        </ul>
        <p>
          Setu does not use Google user data for advertising, profiling,
          credit or lending decisions, or to build a database about you or the
          people you email. Setu does not read, scan or analyse the content of
          your mailbox, because it has no permission to.
        </p>
      </Section>

      <Section title="What Setu stores">
        <Table
          head={["Data", "Why it exists"]}
          rows={[
            [
              "Your Google account ID, email address, and name",
              "To identify you across sessions and clients.",
            ],
            [
              "Your role, saved links and their descriptions",
              "To attach the right resume or portfolio to your emails.",
            ],
            [
              "Files you upload",
              "So the document can be linked in the emails you send.",
            ],
            [
              "A record of each email sent: recipient, company, subject, time, and whether it succeeded",
              "To show your history, enforce sending limits, and avoid emailing the same person twice.",
            ],
            [
              "Link-open counts and timestamps",
              "To tell you when a follow-up is worth making.",
            ],
            [
              "Plan and subscription dates, and the Razorpay order and payment IDs of Pro purchases",
              "To apply the free allowance and any paid plan, and to fix a payment problem if one occurs.",
            ],
          ]}
        />
        <p>
          <strong className="text-[var(--text-primary)]">
            Setu never sees your Google password.
          </strong>{" "}
          To keep your AI assistant connected between sessions, the OAuth layer
          keeps the sign-in session it received from Google (including the
          tokens Google issued) in the database. Those records are{" "}
          <strong className="text-[var(--text-primary)]">
            encrypted before they are written
          </strong>{" "}
          and expire on their own schedule. They can do one thing: send email
          through the single <code>gmail.send</code> permission you granted. They
          cannot read your mail. They are deleted when you delete your account,
          and are made useless the moment you revoke access with Google.
        </p>
        <p>
          Email bodies are not stored. Setu keeps the subject line and the
          recipient for your history, not the text you sent.
        </p>
      </Section>

      <Section title="Link tracking, and the people you email">
        <p>
          When Setu attaches your resume link, it wraps it in a redirect so it
          can count opens. If the recipient clicks it, Setu records that a click
          happened and when, then sends them straight on to your document.
        </p>
        <p>
          This is worth being plain about, because it affects someone who never
          signed up for Setu:{" "}
          <strong className="text-[var(--text-primary)]">
            recipients are not individually identified.
          </strong>{" "}
          Setu records a count and a timestamp against the email you sent. It
          does not build a profile of the recipient, and does not sell or share
          this with anyone.
        </p>
        <p>
          An open is also only a signal, not proof — automated link scanners
          exist, and a person can read your email without clicking anything.
        </p>
      </Section>

      <Section title="Website visitors">
        <p>
          When you visit this site, Setu records your IP address, an approximate
          location derived from it (city, region, country, network), your browser
          user agent, and which page you opened. Repeat visits from the same IP
          increment a counter rather than creating new records.
        </p>
        <p>
          This is used to understand traffic. It is visible only to the site
          operator, and is not used for advertising or shared with advertisers.
        </p>
      </Section>

      <Section title="Who else is involved">
        <p>Setu relies on these services to operate:</p>
        <Table
          head={["Service", "Role"]}
          rows={[
            ["Google", "Sign-in and the Gmail API that delivers your email."],
            ["Neon", "The database where the data above is stored."],
            ["Razorpay", "Processes Pro plan payments. It receives your email address and name to pre-fill checkout, and handles your card or bank details itself. Setu never sees or stores them."],
            ["Render", "Hosting for the Setu server."],
            ["Vercel", "Hosting for this website."],
            ["ip-api.com", "Turns a visitor IP into an approximate location."],
          ]}
        />
        <p>
          Your data is not sold, rented, or shared with anyone beyond what these
          services need to do their job.
        </p>
      </Section>

      <Section title="Sharing and transfer of Google user data">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong className="text-[var(--text-primary)]">Not sold.</strong>{" "}
            Google user data is never sold, rented, or given to data brokers,
            advertisers, or marketing platforms.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">
              Only to run the service.
            </strong>{" "}
            It is processed by the infrastructure providers in the table above,
            solely so Setu can store it and deliver your email.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">
              Only as the law requires.
            </strong>{" "}
            It is disclosed to others only to comply with applicable law, a
            valid legal request, or to protect against fraud, abuse, or a
            security incident.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">
              Not to train AI or ML models.
            </strong>{" "}
            Setu does not use Google user data to develop, improve, or train
            generalised AI or machine-learning models, and does not send it to
            any third party for that purpose.
          </li>
        </ul>
        <p>
          The AI assistant you connect (for example Claude or ChatGPT) is a
          service you chose and that you sign in to yourself. It receives what
          Setu&apos;s tools return to it, such as your profile and send history,
          under your own agreement with that provider. Setu cannot give it your
          inbox, because Setu cannot read your inbox.
        </p>
      </Section>

      <Section title="How your data is protected">
        <p>
          Setu protects the data it holds with these measures. They are
          implemented in the open-source code, so you can verify them.
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong className="text-[var(--text-primary)]">
              Least privilege by design.
            </strong>{" "}
            Setu requests only <code>gmail.send</code> and sign-in identity
            scopes. It has no permission to read, list, modify or delete
            anything in your mailbox, so that data cannot be exposed through
            Setu even in a breach.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">
              Encryption in transit.
            </strong>{" "}
            All traffic to the Setu server and this website uses HTTPS (TLS). The
            production server refuses to start with a plain-HTTP public address.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">
              Encryption of sign-in records.
            </strong>{" "}
            OAuth session records and the tokens inside them are encrypted
            (Fernet: AES-128 with HMAC-SHA256 authentication) before being
            written to the database, with a key held only in the server&apos;s
            environment, never in the database or the code.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">
              Encryption at rest.
            </strong>{" "}
            The database is a managed Postgres service (Neon) that encrypts
            stored data at rest.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">
              Strict access control.
            </strong>{" "}
            Every request is authenticated with a Google-issued token that is
            verified with Google, and every query is scoped to the signed-in
            account, so one user cannot read or change another&apos;s data. Tokens
            that Google has revoked stop working within minutes. The admin area
            requires separate credentials that are held only in the server
            environment.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">
              No passwords, no stored email content.
            </strong>{" "}
            Setu never receives your Google password, and does not store the
            body of emails you send.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">Abuse limits.</strong>{" "}
            Daily send limits, per-batch limits, duplicate prevention and request
            rate limits reduce the damage a compromised or misused account could
            do.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">
              Access by people.
            </strong>{" "}
            Only the site operator can access production data, and does not read
            the contents of your records except to investigate a security issue,
            comply with law, or with your explicit permission.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">
              Incident response.
            </strong>{" "}
            If we learn that your personal data has been accessed without
            authorisation, we will notify affected users by email without undue
            delay, and tell you what happened and what to do.
          </li>
        </ul>
        <p>
          No system is perfectly secure, and we cannot promise otherwise. We
          keep the amount of data we hold small so that there is less to lose.
        </p>
        <p>
          Uploaded files are reachable by anyone who holds the file&apos;s
          unguessable link, because that is how a recipient opens your resume.
          Only upload documents you are happy to share with people you send the
          link to.
        </p>
      </Section>

      <Section title="Google API Services Limited Use">
        <p>
          Setu&apos;s use of information received from Google APIs adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noreferrer noopener"
            className="text-[var(--accent)] hover:underline"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. Specifically, data obtained
          through Google APIs is used only to provide the features described
          here, is not transferred to others except as required to operate the
          service or by law, is not used for advertising, and is not read by
          humans except with your explicit permission, for security purposes, or
          where required by law.
        </p>
        <p>
          In particular: Setu does not use Google user data to serve
          advertising; does not allow humans to read it except in the cases
          above; and does not use it to develop, improve or train generalised
          AI or machine-learning models.
        </p>
      </Section>

      <Section title="How long we keep data">
        <Table
          head={["Data", "Kept until"]}
          rows={[
            [
              "Account, saved links, uploaded files, send history, open counts",
              "You delete them or your account. There is no automatic expiry.",
            ],
            [
              "OAuth session records and tokens",
              "They expire on their own schedule, and are deleted immediately when you delete your account.",
            ],
            [
              "Website visitor records (IP, approximate location, page)",
              "Kept for traffic analysis and not linked to your account. To have an IP address removed, email us.",
            ],
          ]}
        />
        <p>
          When you delete your account, Setu stops keeping any of the account
          data above. Backups held by our database provider are overwritten on
          the provider&apos;s normal rotation schedule.
        </p>
      </Section>

      <Section title="Deleting your account and data">
        <p>You are in control. Any of these works, and they can be combined:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong className="text-[var(--text-primary)]">
              Delete your account yourself.
            </strong>{" "}
            Sign in to the{" "}
            <a href="/dashboard" className="text-[var(--accent)] hover:underline">
              dashboard
            </a>{" "}
            and choose <em>Delete account</em>. After you type DELETE to
            confirm, Setu immediately and permanently removes your profile,
            saved links, uploaded files, send history and stored sign-in
            records, and revokes Setu&apos;s access to your Google account. It
            cannot be undone.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">Revoke access</strong>{" "}
            at{" "}
            <a
              href="https://myaccount.google.com/permissions"
              target="_blank"
              rel="noreferrer noopener"
              className="text-[var(--accent)] hover:underline"
            >
              myaccount.google.com/permissions
            </a>
            . Setu immediately loses the ability to send anything. You do not
            need our cooperation for this.
          </li>
          <li>
            <strong className="text-[var(--text-primary)]">
              Ask us to delete it
            </strong>{" "}
            by emailing{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-[var(--accent)] hover:underline">
              {CONTACT_EMAIL}
            </a>{" "}
            from your Setu account address. We will complete the deletion
            promptly.
          </li>
        </ul>
        <p>
          Emails already delivered cannot be recalled — they are in the
          recipient&apos;s mailbox, outside Setu&apos;s reach.
        </p>
      </Section>

      <Section title="Reading the code">
        <p>
          Setu is open source. If a claim on this page matters to you, you can
          check it against the implementation rather than take our word for it:{" "}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="text-[var(--accent)] hover:underline"
          >
            {GITHUB_URL.replace("https://", "")}
          </a>
          .
        </p>
      </Section>

      <Section title="Changes and contact">
        <p>
          If this policy changes in a way that affects what is collected or how
          it is used, the date at the top will change. Questions, corrections, or
          deletion requests:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-[var(--accent)] hover:underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </Section>
    </LegalPage>
  );
}
