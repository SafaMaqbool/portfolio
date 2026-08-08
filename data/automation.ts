export type AutomationNode = {
  id: string;
  title: string;
  subtitle: string;
  payload: string;
};

export const automationNodes: AutomationNode[] = [
  {
    id: "webhook",
    title: "Webhook Trigger",
    subtitle: "Inbound event received",
    payload: `{
  "event": "ticket.created",
  "source": "support-inbox",
  "locale": "de-DE"
}`,
  },
  {
    id: "ai",
    title: "AI Processing & Translation",
    subtitle: "Classify, translate, extract intent",
    payload: `{
  "intent": "billing_issue",
  "translated": "Refund request for invoice #4021",
  "confidence": 0.94
}`,
  },
  {
    id: "db",
    title: "Database Ledger",
    subtitle: "Persist structured record",
    payload: `{
  "table": "tickets",
  "id": "tkt_8f21c",
  "status": "logged"
}`,
  },
  {
    id: "alert",
    title: "Automated Alert",
    subtitle: "Route to the right team",
    payload: `{
  "channel": "#billing-support",
  "priority": "high",
  "assignee": "auto-routed"
}`,
  },
];
