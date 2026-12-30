# Reporting a hole in Open World

If you find a way to read what is not yours, to write in somebody else's name, to run code in another visitor's
browser, or anything of that kind, please tell the keeper in private first, so that it can be mended before it is
widely known.

- Use GitHub's private report: on this repository, **Security**, **Report a vulnerability**. Nobody but the
  maintainer sees it.
- If that is not offered, open an issue that says only "I would like to report a security problem" and nothing
  about what it is, and you will be asked how to reach you.
- *Report a problem* in the menu of the site is not the way for this: what is sent there becomes public.

Please do not try things out on other people's streams, notes or letters on the live site. The folder `tests/`
holds everything needed to try an idea on a local copy with made-up people: a stand-in for every service the page
talks to, and the database rules on a local emulator.

What helps most: what you did, what happened, what you expected, and the address or commit you looked at.

## What is in scope

The page at https://freeopenworld.github.io/OpenWorld/ and the code in this repository, including the database rules
(`firestore.rules`) and the workshop script.

The open data services the layers read from, GitHub Pages itself, Firebase and OpenRouter are other people's
systems; please report problems there to them.
