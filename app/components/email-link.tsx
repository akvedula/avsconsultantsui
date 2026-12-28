import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { company } from "../content/company";
import { composeLinks, enquiryMessage } from "../content/enquiry";
import type { Service } from "../content/services";
import { CopyValue } from "./copy-value";

type Props = { service: Service; className?: string; children: ReactNode };

/**
 * A mailto: link does nothing when the visitor has no mail app set up, so this
 * offers webmail and copying too. Without JavaScript it is a plain mailto: link.
 */
export function EmailLink({ service, className, children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        href={composeLinks(company.email, enquiryMessage(service)).mailApp}
        aria-haspopup="dialog"
        className={className}
        onClick={(event) => {
          event.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>
      {open &&
        createPortal(
          <EmailDialog service={service} onClose={() => setOpen(false)} />,
          document.body,
        )}
    </>
  );
}

function EmailDialog({
  service,
  onClose,
}: {
  service: Service;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const message = enquiryMessage(service);
  const links = composeLinks(company.email, message);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const option =
    "block rounded-2xl bg-mist px-5 py-4 text-lg font-semibold hover:bg-silver";

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-panel bg-white p-6 text-ink backdrop:bg-ink/70 sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id={titleId} className="text-2xl sm:text-3xl">
          How do you send email?
        </h2>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="min-h-11 rounded-full px-4 font-semibold hover:bg-mist"
        >
          Close
        </button>
      </div>
      <p className="mt-3">
        We'll start a message to AVS for you. Fill in the details, then send it.
      </p>
      <ul className="mt-5 space-y-2">
        <li>
          <a
            className={option}
            href={links.gmail}
            target="_blank"
            rel="noreferrer"
          >
            Gmail
          </a>
        </li>
        <li>
          <a
            className={option}
            href={links.outlook}
            target="_blank"
            rel="noreferrer"
          >
            Outlook on the web, work or school
          </a>
        </li>
        <li>
          <a className={option} href={links.mailApp}>
            Mail app on this device
          </a>
        </li>
      </ul>
      <h3 className="mt-7 text-lg">Or copy it into any email</h3>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span className="wrap-anywhere">{company.email}</span>
        <CopyValue label="email address" value={company.email} />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span>Suggested message</span>
        <CopyValue label="message" value={message.body} />
      </div>
    </dialog>
  );
}
