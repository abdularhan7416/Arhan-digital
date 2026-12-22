export const inr = (paise: number) => (paise/100).toLocaleString("en-IN", {style:"currency", currency:"INR", minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: 2});
export const packages: Record<string,number> = {"Digital Starter":14999,"Business Growth":29999,"Complete Automation":49999};
export const rates: [string, string, number, string, string][] = [
 ["website-development","Website development",9999,"project","A mobile-friendly business site with an enquiry form."],
 ["whatsapp-automation","WhatsApp automation",4999,"setup","One enquiry flow with a greeting, three reply choices and a handoff to staff."],
 ["instagram-automation","Instagram automation",4999,"setup","One keyword or comment trigger with a DM reply and enquiry handoff."],
 ["email-automation","Gmail automation",3999,"setup","One inbox workflow to sort enquiries and send an acknowledgement."],
 ["ai-video-creation","AI promotional video",2999,"video","One vertical video up to 30 seconds with a short script, captions, music and one round of edits. Extra versions, languages and reshoots cost extra."],
 ["seo-digital-marketing","SEO management",7999,"month","On-page improvements, local search checks and a monthly report."],
 ["business-automation","Social media management",9999,"month","Content planning, scheduling and reporting. We agree on channels and post counts in writing."],
 ["paid-advertising","Google Ads management",5999,"month","Search campaign setup, monitoring and reporting. Ad spend is separate."],
 ["paid-advertising","Meta Ads management",5999,"month","Facebook and Instagram campaign management. Ad spend is separate."],
 ["support","Automation support",1999,"month","Optional per channel for WhatsApp, Instagram or Gmail. Includes monitoring, troubleshooting and minor edits to the existing flow. New workflows are quoted separately."]
];
export const terms = "Projects and setups start with a 50% advance. The balance is due after review, before handover. Monthly services are prepaid, with no automatic debit. Ad spend, messaging fees, third-party tools, domains and hosting are separate.";
export const price = (amount:number, unit:string) => inr(amount*100) + (unit==="month" ? " / month" : unit==="video" ? " / video" : unit==="setup" ? " one-time setup" : " one-time");
