import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import Brand from "../components/Brand.jsx";

const policies = {
  terms: {
    title: "Terms & Conditions",
    intro: "Quick Pickup is a demonstration ordering experience for restaurant pickup.",
    sections: [
      ["Placing an order", "Orders shown in this app are saved on this device for demonstration purposes. No payment is collected and no restaurant receives an order."],
      ["Pickup information", "Preparation times, pickup counters, availability and restaurant details are illustrative and may not reflect a live service."],
      ["Using the app", "Please provide accurate details when trying the checkout flow. You can manage demo orders from your order history."],
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro: "Your privacy matters. This Quick Pickup demo keeps its data on your device.",
    sections: [
      ["Information you enter", "Your pickup area, cart, and demo order information are stored in this browser’s local storage. They are not sent to a server."],
      ["Managing your data", "You can clear the app’s saved information by clearing this site’s local storage in your browser settings."],
      ["Payments and accounts", "This demo does not process payments, create accounts, or send order notifications."],
    ],
  },
};

export default function LegalPage() {
  const { document } = useParams();
  const policy = policies[document];
  if (!policy) return <Navigate to="/" replace />;

  return (
    <>
      <main className="page-shell legal-page">
        <div className="page-topline"><Brand /><Link to="/" className="desktop-back"><ArrowLeft size={15} /> Back to discovery</Link></div>
        <header className="page-title"><span className="section-kicker">The important details</span><h1>{policy.title}</h1></header>
        <section className="card legal-card">
          <p className="legal-intro">{policy.intro}</p>
          {policy.sections.map(([title, copy]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{copy}</p>
            </section>
          ))}
        </section>
      </main>
      <BottomNavigation />
    </>
  );
}
