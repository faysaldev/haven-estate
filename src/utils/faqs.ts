export type Faq = { question: string; answer: string };

// Keep these true to how the site works. Search engines receive the same text.
export const homeFaqs: Faq[] = [
  {
    question: "What kinds of property can I find on Haven Estate?",
    answer: "Houses, apartments, condos and land in Bangladesh, for sale and for rent. On the Properties page you can filter by type, price, sale or rent, and whether a property is still available.",
  },
  {
    question: "How do I arrange a viewing?",
    answer: "Open the property, choose Schedule Viewing, and pick a day and time. You need a free account. You can follow or cancel the viewing from your dashboard.",
  },
  {
    question: "How do I book a property online?",
    answer: "Open an available property and choose Book Property. You decide how much to pay in advance, from $1 up to the full price, and pay by card through Stripe. The property is reserved for you once the payment is confirmed.",
  },
  {
    question: "What happens if I leave the payment page?",
    answer: "Nothing is booked until you pay. We hold the property for you for about 30 minutes after you start paying, so you can go back to it and choose Book Property again.",
  },
  {
    question: "Can I pay in installments?",
    answer: "Some purchases have a payment plan agreed with our office. If yours does, My Installments in your account shows what you have paid and what is due next, and you can pay there by card.",
  },
  {
    question: "Can Haven Estate list my property?",
    answer: "Contact us with the location, size, price and a few photos. Our team adds and manages all listings, so you do not need to upload anything yourself.",
  },
];

export const contactFaqs: Faq[] = [
  {
    question: "Do I need an account to contact you?",
    answer: "No. Anyone can send the form on this page, call or email. You need a free account to schedule a viewing, ask about a specific listing, or book a property.",
  },
  {
    question: "Where can I see the answer to my property question?",
    answer: "When you use Request Info on a listing, the agent’s reply appears under Request Info in your account. We also send it to your email.",
  },
  {
    question: "Can I change or cancel a viewing?",
    answer: "You can cancel a scheduled viewing from Schedule Viewing in your account, then choose a new day and time on the property page.",
  },
  {
    question: "What documents do I need to buy a property?",
    answer: "It depends on the property and how you pay. Buyers are usually asked for a valid ID and proof of funds. Ask the agent for the exact list before you pay anything.",
  },
];
