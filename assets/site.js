/* SITE SETTING: once both sites are live, put the other site's web address between the quotes. */
const OTHER_SITE_URL = "";
if (OTHER_SITE_URL) document.querySelectorAll("[data-other-site]").forEach(a => { a.href = OTHER_SITE_URL; });

/* SITE SETTING: put Gary's public email between the quotes to switch on story emails. */
const CONTACT_EMAIL = "";

const $ = s => document.querySelector(s);
function say(el, t){ el.textContent = t; }
async function copy(text, field, msg){
  try { await navigator.clipboard.writeText(text); say(msg, "Copied. Paste it into your email or print it."); }
  catch { field.focus(); field.select(); say(msg, "Press Ctrl+C (or Cmd+C) to copy the selected text."); }
}
const letter = $("#letter");
if (letter) {
  let edited = false;
  const body = $("#letter-text"), msg = $("#letter-msg");
  const build = () => {
    if (edited) return;
    const name = $("#name").value.trim() || "[Your name]";
    const town = $("#town").value.trim() || "[Your town]";
    const why = $("#why").value.trim();
    body.value =
`Dear Governor-elect Hinojosa,

My name is ${name}. I live in ${town}, Texas.

I am writing to ask you to support an independent, outside review of the Lubbock County Criminal District Attorney's office, led by K. Sunshine Stanek.

I ask that the review answer three questions in public:

1. Which prosecutions relied on officers who were later charged or convicted, and were the defendants told?
2. When the office prosecutes one of its own critics, who outside the office checks that decision?
3. How many people were jailed on charges the office later dropped, and for how long?
${why ? "\n" + why + "\n" : ""}
People sitting in a cell cannot make this request for themselves. I am making it with them in mind.

Respectfully,
${name}
${town}, Texas`;
  };
  ["#name","#town","#why"].forEach(s => $(s).addEventListener("input", build));
  body.addEventListener("input", () => { edited = true; });
  build();
  $("#copy").addEventListener("click", () => copy(body.value, body, msg));
  $("#print").addEventListener("click", () => {
    const w = window.open("", "_blank");
    if (!w) { say(msg, "Your browser blocked the print window. Copy the letter instead."); return; }
    const pre = w.document.createElement("pre");
    pre.style.cssText = "font:12pt/1.5 Georgia,serif;white-space:pre-wrap;max-width:6.5in;margin:.5in auto";
    pre.textContent = body.value; w.document.title = "Letter"; w.document.body.append(pre); w.print();
  });
}
const mail = $("#story-mail");
if (mail && CONTACT_EMAIL) {
  mail.hidden = false;
  $("#story-link").href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("My Lubbock story");
}
