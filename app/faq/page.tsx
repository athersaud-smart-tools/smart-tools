import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "How SmartEdgeTools works: which tools run in your browser, how results are checked, what estimates exclude, and how to report a correction.",
  alternates: { canonical: "/faq" },
};

const groups: { heading: string; items: { q: string; a: React.ReactNode }[] }[] = [
  {
    heading: "Using the tools",
    items: [
      {
        q: "Do I need an account or an app?",
        a: <>No. Every tool on SmartEdgeTools works in your browser without sign-up or installation. Open the tool, enter your values, and read the result. The homepage search (press the / key) jumps straight to a tool by name.</>,
      },
      {
        q: "Which tools send my input anywhere?",
        a: <>Two tools use an outside service and are labeled “Outside service” on the homepage. The <Link href="/ai-rewrite" className="text-blue-600 hover:underline">AI Text Improver</Link> sends the text you submit to an external AI service, so never paste passwords or confidential material into it. The <Link href="/currency-converter" className="text-blue-600 hover:underline">Currency Converter</Link> requests exchange rates from a rates provider; the amount you type is not sent with that request. Every other tool, including the image, PDF, password, and text tools, processes your input locally in your browser.</>,
      },
      {
        q: "Are the tools really free?",
        a: <>Yes. There is no paid tier, trial, or account. The site is supported by advertising, which is why pages explain their methods and limits openly: an ad-supported site has to earn repeat visits with results people can trust and check.</>,
      },
    ],
  },
  {
    heading: "How results are checked",
    items: [
      {
        q: "How do I know a calculator result is right?",
        a: <>Each calculator page states its formula and shows a worked example with real numbers. For example, the <Link href="/mark-calculator" className="text-blue-600 hover:underline">Mark Calculator</Link> shows 432 out of 500 marks as 86.40%, and the <Link href="/mortgage-calculator" className="text-blue-600 hover:underline">Mortgage Calculator</Link> shows a $280,000 loan at 6.5% over 30 years as $1,769.79 a month before tax and insurance. You can verify either with the formula printed on the page.</>,
      },
      {
        q: "What do the estimates leave out?",
        a: <>Loan and mortgage estimates exclude fees, and mortgage figures exclude PMI, HOA dues, and closing costs unless the page says otherwise. Currency results use a provider reference rate, not the rate your bank or card will apply after spreads and fees. BMI is a screening measure based on height and weight, not a diagnosis. Each page names its exclusions next to the result.</>,
      },
      {
        q: "Why does my result differ from another site?",
        a: <>Usually units or rounding. Check whether height was entered in centimeters or meters, whether a tip percentage was applied to the pre-tax or post-tax amount, and whether the other site rounds at a different step. The guide section on each tool page lists the common causes for that specific tool.</>,
      },
    ],
  },
  {
    heading: "Files, privacy, and limits",
    items: [
      {
        q: "Are my images and PDFs uploaded?",
        a: <>No. The <Link href="/image/resize" className="text-blue-600 hover:underline">Image Resizer</Link>, <Link href="/image/compress" className="text-blue-600 hover:underline">Image Compressor</Link>, and <Link href="/pdf/merge" className="text-blue-600 hover:underline">PDF Merge</Link> tools read your files in the browser and create the output on your device. Very large files can still fail because they use device memory, so keep your originals.</>,
      },
      {
        q: "Can I use the password or random number tool for something important?",
        a: <>Both use your browser&apos;s cryptographic randomness, and both pages state plainly that the tools have not been independently audited. For high-value accounts use a reputable password manager&apos;s generator with multi-factor authentication. For official drawings or valuable prizes, use a documented, auditable selection method.</>,
      },
      {
        q: "What if a tool does not work on my device?",
        a: <>Try a current browser and close other tabs, especially for large images or PDFs. If it still fails, email <a href="mailto:support@smartedgetools.com" className="text-blue-600 hover:underline">support@smartedgetools.com</a> with the page address, your browser and device, what you entered, and the error you saw. Do not send passwords or identity documents.</>,
      },
    ],
  },
  {
    heading: "Corrections and contact",
    items: [
      {
        q: "I found a wrong example or explanation. What happens if I report it?",
        a: <>Email the page address and the sentence or result in question. The report is checked against the tool itself: if the page text and the tool disagree, one of them is corrected so they match, and the fixed page is republished. The <Link href="/about" className="text-blue-600 hover:underline">About page</Link> describes the editorial standards behind the guides.</>,
      },
      {
        q: "Who runs SmartEdgeTools?",
        a: <>SmartEdgeTools is written and published by Ather Saud. It was built for students and everyday users who need a quick result with the method explained, instead of a number with no way to check it. Read more on the <Link href="/about" className="text-blue-600 hover:underline">About page</Link> or write via the <Link href="/contact" className="text-blue-600 hover:underline">Contact page</Link>.</>,
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-12 text-gray-800">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="mb-8 inline-block text-sm font-medium text-blue-600 hover:underline">
          ← Back to SmartEdgeTools
        </Link>
        <article className="space-y-10">
          <header>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">Frequently Asked Questions</h1>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              How the tools work, which ones run entirely in your browser, how results are checked
              against worked examples, and how to get a mistake corrected.
            </p>
            <p className="mt-3 text-sm text-gray-500">By Ather Saud · Updated on January 1, 2027</p>
          </header>
          {groups.map((group) => (
            <section key={group.heading} className="space-y-5">
              <h2 className="text-2xl font-semibold text-gray-900">{group.heading}</h2>
              {group.items.map((item) => (
                <div key={item.q}>
                  <h3 className="text-lg font-semibold text-gray-900">{item.q}</h3>
                  <p className="mt-1 leading-7">{item.a}</p>
                </div>
              ))}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
