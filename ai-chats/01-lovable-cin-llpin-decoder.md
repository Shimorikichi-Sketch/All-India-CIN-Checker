# Status

_Exported Dec 26, 2026_


## 📅 Dec 24

### 👤 User · at 3:07 PM

ok so this is my internship task and i wanna make it THE BEST one they get... they're judging design as much as code, so don't treat design like just a paint over

the task, word for word:

"Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234.

Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long"

if i've attached filesure screenshots of its home screen-colours, fonts and spacing:

1. - The home page, showing the headline and search box, match their look and spacing, but no logo and don't pretend to be them... add a small "built as an internship task" line.

1. - second is the compliance checker screenshot to show you how they work/how they show their results

what i've already looked into (use this instead of re-researching, but verify anything that smells off, blogs copy each other):

- CIN = L/U (listed/unlisted) + 5 digit NIC code + 2 letter state + 4 digit year + 3 letter type + 6 digit reg number
- LLPIN = AAA-1234. it carries no state, year or type, so don't pretend it does
- types: PTC, PLC, OPC, GOI, SGC, NPL (section 8), FTC, FLC, GAT, GAP, ULT, ULL
- FLC is a trap: lots of blogs say "financial lease company", others say public foreign subsidiary (FTC being the private one). i'm going with the second... verify it
- state codes are another trap: ladakh is LH, pune and coimbatore ROCs use PN and TZ, telangana is TG or TS, odisha OR or OD, uttarakhand UR or UT, chhattisgarh CT
- "valid" only means the format is right, not that the company exists or is active. the page should say that honestly
- filesure already has free tools (compliance check, xbrl viewer) and their search takes CIN, LLPIN, PAN and GSTIN... so this should feel like their next free tool

design, this is where i wanna win:

- the X factor: the CIN itself is the hero. split it into its six parts, each its own colour with a plain label, so anyone gets it in 5 seconds. show the task's CIN already decoded before they type, and reuse those colours in the results
- layout: short headline → big paste box with line numbers, "check numbers" + "try an example" → summary → filters → table on laptop, compact cards on phone (tap to explain each part) → small "how to read a CIN" guide
- one number pasted → a big decoded card. many → summary and table
- wrong ones: highlight the exact wrong characters, say why in plain english, suggest a fix only when there's one obvious fix, plus "fix all"
- it should NOT look AI-made: no purple gradients, no emoji, no generic card grids, no ALL CAPS labels. think company registrar... calm, precise, trustworthy. a font where 0 and O look clearly different
- light + dark, 360px phone with no sideways scroll, big tap targets, keyboard friendly, nothing uploaded

must survive: empty input, junk, header rows, company names next to numbers, lowercase and spaces, two numbers on a line, duplicates, a PAN or GSTIN pasted by mistake, and 10,000+ lines without freezing

only after all that works: copy to excel, CSV download, drag in a CSV/TXT, print/PDF view, "look it up on filesure" link (only if you can confirm their URL, don't guess)

test these before showing me:

L17110MH1973PLC019786 → valid, listed public company, maharashtra, 1973

AAA-1234 → valid LLP

l17110 mh 1973 plc 019786 → valid, cleaned up

L17110MH1973PLC01978O → wrong, points at the O, suggests 0

U72900LH2021PTC000123 → valid, ladakh

U72200ZZ2015PTC012345 → wrong, ZZ isn't a state

U72200KA2031PTC012345 → wrong, future year

AB-1234 → wrong LLPIN

ABCDE1234F → "that's a PAN, not a CIN"

how to work:

1. - don't ask me stuff unless you're truly stuck... make the call and list your assumptions at the end

2. - plain html/css/js. final = one self-contained index.html for github pages + a short README with your judgment calls

3)plan the design in 5 lines first and ask "would any AI make this same page?" if yes, change it

3. - i'm on a free plan, so be efficient: working version first then polish, no long explanations, no code dumps in chat

4. - check it in a real browser at phone and laptop size, actually LOOK at the screenshots, fix the ugly bits

5. - send me the file after every working stage, and keep a short STATUS.md (done / left) so we can pick up if i hit the limit

### 🤖 Lovable

On it — I'll build this as one self-contained index.html you can drop on GitHub Pages, starting with a working version and then polishing. First I'm studying your two screenshots and double-checking the FLC and state-code traps.

### 🤖 Lovable · at 3:07 PM

Your checker is ready as one self-contained `index.html`, and all nine of your test numbers pass, checked in a real browser at 1280px and 360px, light and dark. Open it and press "Try an example" to see every case at once.

**The design plan**

1. - The CIN is the picture: six parts, six fixed colours, used in the example, the table, the phone cards and the guide.

2. - FileSure's layout and orchid accent (centred headline, bordered box, button in its footer), flat with a faint plus grid, no logo.

3. - Results read as sentences ("A listed public limited company, registered in Maharashtra in 1973"), not a grid of stat cards.

4. - The paste box has line numbers, and the lines with problems turn red.

5. - Errors underline the exact wrong characters and say why in plain words.

"Would any AI make this?" The first draft in my head had stat cards and green and red pills, so I replaced them with the sentence summary and quiet text verdicts.

**Assumptions and calls I made**

- **FLC:** I read it as a public foreign subsidiary, as you chose. One decoder lists the same meaning but notes it couldn't confirm it in an MCA document [dailytools.in](https://www.dailytools.in/india-utilities/cin-decoder), and I found no MCA source either.
- **State codes:** I used your list of alternates as given and did not verify them separately.
- **Industry code:** it is shown but not translated, because older companies use older code lists and a wrong industry is worse than none.
- **Fixes:** one is offered only for O/0 and I/1 mix-ups, and only if the corrected number then passes every check.
- **Year:** it must be between 1850 and this year; 1850 is my own cut-off.
- **Extras:** copy for Excel, CSV download, file drop and the print view are in. The FileSure lookup link is left out because their company pages need the company name in the address and their site blocked my check.
- **Long lists:** 12,000 lines checked and displayed in about 0.2 seconds.

**Not done or not checked**

- It is not online yet; I can't upload to GitHub Pages for you, and the three steps are in the README.
- I tested only in Chromium, so Safari, Firefox and a real phone are unchecked.
- Dropping a file onto the box is untested; choosing a file through the button works.
- The fonts load from Google Fonts, so offline the page falls back to system fonts.

### 👤 User · at 4:13 PM

read STATUS.md and carry on. don't rebuild, don't re-research.

now be a picky filesure design lead. screenshot every state on phone and laptop (empty, one number, mixed list, all wrong, 5,000 lines, dark mode) and list the 10 weakest things, honestly. then fix them, worst first:

- spacing and alignment on one consistent scale
- one obvious main button per screen
- type that's comfortable on a phone, contrast that holds in dark mode
- nothing jumping around while typing
- words a CA gets in one read

one small meaningful animation (the CIN splitting into its parts), nothing flashy, respect reduced motion. show me before and after.

### 🤖 Lovable

Picking up from STATUS.md — I'm screenshotting every state on phone and laptop first, then I'll list the weakest ten things and fix them worst first.

### 🤖 Lovable · at 4:14 PM

Credits ran out before I could save the improved version, so the `index.html` in your Files is still the earlier one. The fixes were made on a working copy that was never copied into your Files and may not survive, and no before/after images or STATUS.md update were saved either.

**The 10 weakest things in your current file, worst first**

1. - **Two left edges on laptop.** The paste box is 850 wide and centred, while the results and guide are 1120 wide, so nothing lines up down the page.

2. - **Too many buttons that look important.** "Try an example", "Clear", "Fix it", "Copy for Excel", "Download CSV" and "Print" are all outlined boxes competing with "Check numbers".

3. - **The box jumps while typing.** "Clear" appears on the first keystroke and reflows the buttons on a phone, and the box grows line by line, pushing the page down.

4. - **Small text on a phone.** The internship line is 12.5px, the tags are 12.5px, and labels, line numbers and notes are 13 to 13.5px.

5. - **Dark mode main button fails contrast.** White on the purple measures 4.29:1, under the 4.5:1 minimum.

6. - **No spacing or type scale.** The page uses about 14 different gaps and 10 font sizes (13, 13.5, 14.5, 15, 16.5, 19.5 and so on).

7. - **Three names for one thing.** "Need attention", "Not valid" and "Not a CIN" all mean the same; "correctly formed", "Activity code" and "tidied" need a second read.

8. - **The headline says nothing.** "Company numbers, decoded." doesn't tell a CA what the page does.

9. - **Phone results are cramped.** The filter row is cut off at "Dup…", the summary heading breaks mid-phrase, and several tap targets are 33 to 40px tall.

10. - **The example and the real result look different.** The example is centred and loose, the result is a left-aligned card, so the preview doesn't match what you get.

**What I got to on the working copy**

I applied fixes for all ten plus the splitting animation, and re-screenshotted on phone and laptop. The measurements came back clean: no text under 14px, no contrast failures, no tap target under 44px on phone, and no sideways scroll.

Three things were still wrong or unconfirmed when the credits ran out:

- On a phone, "Clear" drops onto its own row under the other two links.
- The animation is unconfirmed. The one frame I captured showed the parts separated but the labels beneath still blank, so I can't say it finishes properly.
- The nine test numbers, fix-all, CSV download and the long list were not re-run after the changes.

Continuing needs available credits. The first step would be to recover or redo the working copy, fix those three, re-run your nine tests, then save the file with before/after images and an updated STATUS.md.
