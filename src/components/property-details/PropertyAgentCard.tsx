import { Calendar, Mail, Phone, ArrowUpRight, CreditCard } from "lucide-react";
import { ScheduleViewingDialog } from "./dialogs/ScheduleViewingDialog";
import { RequestInfoDialog } from "./dialogs/RequestInfoDialog";
import { BookPropertyDialog } from "./dialogs/BookPropertyDialog";
import { useAppSelector, useAppDispatch } from "@/src/redux/hooks";
import { selectCurrentUser, showLoginToast } from "@/src/redux/features/auth/authSlice";
import { availabilityLabels, type Property } from "@/src/utils/properties";
import styles from "../home/home.module.css";

export function PropertyAgentCard({ property }: { property: Property }) {
  const user = useAppSelector(selectCurrentUser);
  const dispatch = useAppDispatch();
  const agent = property.agent;
  const availability = property.availability ?? "available";
  const closed = availability === "sold" || availability === "rented";
  const actions = [
    {
      Modal: ScheduleViewingDialog,
      title: "Schedule Viewing",
      login: "schedule a viewing",
      Icon: Calendar,
    },
    {
      Modal: RequestInfoDialog,
      title: "Request Info",
      login: "request information",
      Icon: ArrowUpRight,
    },
    {
      Modal: BookPropertyDialog,
      title: "Book Property",
      login: "book this property",
      Icon: CreditCard,
    },
  ];
  return (
    <aside aria-label="Contact agent" className="rounded-3xl bg-haven-mist p-5 sm:p-7">
      {agent ? (
        <>
          <div className="mb-6 flex items-center gap-4">
            <div
              className="grid size-14 shrink-0 place-items-center rounded-full bg-haven-navy text-2xl text-white"
              aria-hidden
            >
              {agent.name[0]}
            </div>
            <div>
              <p className="text-sm text-haven-muted">Listing agent</p>
              <h3 className="text-2xl tracking-tight wrap-anywhere">{agent.name}</h3>
            </div>
          </div>
          <div className="mb-6 grid gap-3 text-base">
            <a className="flex items-center gap-3 hover:underline" href={"tel:" + agent.number}>
              <Phone size={18} className="shrink-0 text-haven-deep" />
              {agent.number}
            </a>
            <a
              className="flex items-center gap-3 wrap-anywhere hover:underline"
              href={"mailto:" + agent.email}
            >
              <Mail size={18} className="shrink-0 text-haven-deep" />
              {agent.email}
            </a>
          </div>
        </>
      ) : (
        <h3 className="mb-5 text-2xl">Contact Haven Estate</h3>
      )}
      <div className="grid gap-3">
        {actions.map(({ Modal, title, login, Icon }, i) => {
          if (Modal === BookPropertyDialog && availability !== "available")
            return (
              <button key={title} disabled className={styles.lightButton + " !w-full cursor-not-allowed opacity-60"}>
                <Icon size={18} />
                {availabilityLabels[availability]}
              </button>
            );
          if (Modal === ScheduleViewingDialog && closed) return null;
          const trigger = (
            <button
              key={title}
              className={(i === 0 ? styles.button : styles.lightButton) + " !w-full"}
              onClick={() => {
                if (!user) dispatch(showLoginToast(login));
              }}
            >
              <Icon size={18} />
              {title}
            </button>
          );
          return user ? <Modal key={title} property={property} trigger={trigger} /> : trigger;
        })}
      </div>
    </aside>
  );
}
