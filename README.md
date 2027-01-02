# Nox Dominus guild page

The public page with the guild's scheduled events and members, read live from the Discord bot:
https://wojcikman.github.io/nox-dominus/

- `index.html`: the front page with everyone's rank, level, class, race and gear, with portraits. Picking one opens the
  pieces they have and need. Names of ranks go in `RANKS` at the top of its script
- `events.html`: a calendar of the events from Discord, and who needs what in each dungeon
- `members.html`: only sends old links to the front page
- `professions.html`, `news.html`, `achievements.html`: the other pages in the menu
- `privacy.html` and `terms.html`: the privacy policy and terms for the Discord bot. They're unlisted on
  purpose, so don't link to them from the other pages. Discord's app settings hold their addresses.
  Update them when the bot starts saving something new.
- `gear.js`: the Tier 0 and Tier 0.5 pieces per class, for the Members and Events pages
- `site.css` and `site.js`: the look and the code all pages share. After changing one, raise the
  number after `?v=` in every page, so browsers load the new version.

Changes pushed to `main` go live in a minute or two.
