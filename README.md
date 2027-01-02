# Nox Dominus guild page

The public page with the guild's scheduled events and members, read live from the Discord bot:
https://wojcikman.github.io/nox-dominus/

- `index.html`: members, events and who needs what
- `members.html`: everyone's rank, level, class and race. Names of ranks go in `RANKS` at the top of its script
- `professions.html`, `news.html`, `achievements.html`: the other pages in the menu
- `privacy.html` and `terms.html`: the privacy policy and terms for the Discord bot. They're unlisted on
  purpose, so don't link to them from the other pages. Discord's app settings hold their addresses.
  Update them when the bot starts saving something new.
- `site.css` and `site.js`: the look and the code all pages share. After changing one, raise the
  number after `?v=` in every page, so browsers load the new version.

Changes pushed to `main` go live in a minute or two.
