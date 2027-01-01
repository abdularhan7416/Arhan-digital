import { Link } from "react-router-dom";
import { waLink } from "@/lib/business";
import { terms } from "@/data/pricing";
import { useSeo } from "@/lib/seo";
export default function PayInvoice(){
 useSeo({title:"Pay an invoice | Arhan Digital",description:"Request a private payment link from Arhan Digital.",path:"/pay-invoice",noIndex:true});
 return <article className="mx-auto max-w-2xl space-y-6 px-6 pb-32 pt-36">
   <p className="eyebrow">Client billing</p>
   <h1 className="text-4xl font-bold">Pay your invoice</h1>
   <p className="text-lg leading-8">Open the private Razorpay link sent with your quote or invoice. Check the business name, amount and reference before paying. If anything differs, contact us first.</p>
   <p className="text-white/75">{terms}</p>
   <h2 className="text-xl font-bold">Need a payment link?</h2>
   <p>Submit your business name and invoice reference through our billing enquiry form. We will verify the request and share the payment link privately. Never send a card number, PIN or OTP.</p>
   <div className="flex flex-wrap items-center gap-5"><Link to="/contact#brief" className="btn-primary">Submit a billing enquiry</Link><a className="underline" href={waLink("Hi Syed, please send my payment link. Business name and invoice reference: ")}>Request link on WhatsApp</a></div>
   <Link className="block text-brand-300 underline" to="/terms">Payment, cancellation and refund terms</Link>
 </article>
}