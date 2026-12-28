# OSRS Max

A local Old School RuneScape tracker by **juicyjugz**. Track gear, bosses and skill progress across RuneLite characters, compare prices and plan your next upgrade.

**[Download the latest release](https://github.com/juicedjugs/osrsmax-releases/releases/latest)** · [Version history](https://github.com/juicedjugs/osrsmax-releases/releases)

## Getting started

Click the **OSRS Max** title or cape in the upper left to return to **Gear tracker** from any tab.

- **Mac** — Download the universal ZIP for macOS 13 or later. Unzip and move OSRS Max Beta to your Applications folder. Both Apple silicon and Intel Macs are supported.
- **Windows x64** — Download the setup EXE and install it for your user account. Start OSRS Max Beta from the Start menu. If you have an older portable build, quit that copy first.

OSRS Max uses its own update signing key. The Mac app is ad hoc signed without Apple notarization. The Windows installer has no Authenticode certificate. Your operating system may warn or block installation. Download only from this repository.

## Merch

Open **Merch** (⌘7 or Ctrl+7) to compare a week, 30 days, 90 days, 180 days or a year. Hover over the refresh button or focus it to check when prices last updated.

- **Bank value** starts a new local series with the first complete RuneLite save and fresh GE quotes seen in 2.14. It counts coins, platinum tokens and priced items in the bank, inventory and equipment. The total uses the latest instant-buy quote or the instant-sell quote when no buy is available. It excludes unpriced stacks and crafting estimates. Decorated gear maps to its base listing. Combined Nightmare staves count as the staff and orb.
- While the app is open it records the selected character when the RuneLite save changes, or about every 15 minutes with fresh prices. It keeps the first and latest readings each UTC day for about a year. **Details** shows the timestamps, full balances, excluded stack count and RuneLite save time. The app leaves gaps on days without readings. It keeps 2.13 records separate because they could include material estimates.
- **Bank impact** compares the first and latest readings in the range. The price effect covers units held at both ends. Added units use the closing price and removed units use the opening price. **Quote gaps** reconciles stacks missing a price at one end. **Bank share** shows the stack's share of the latest recorded balance.
- **For you** checks price targets first. Other suggestions require actively traded listings and at least 75% of the period’s samples. The ranking weighs your bank share, GE moves in GP, wishlist, watchlist, recent trades and the consistency of price changes across sample pairs. Up to six general trends appear after personal picks. These comparisons describe observed prices and do not predict returns.
- **Market** compares sampled daily averages with the latest quote. The default includes items worth at least 1M GP at either endpoint, with median daily volume of at least 10, a buy in the last 48 hours and at most a 20% spread. Change the filters or search with **/** to find any current listing. **Crashes** are at least 15% below the sampled high. **Rebounds** have regained at least 5% from a low after dropping at least 15%. Sampling can miss moves between dates.
- Expand **Market highlights** for five movers in each group. Select a priced item for its interactive 24-hour to one-year graph and available Gear tracker tools. **Watchlist** searches all current listings. Star a result or press Enter to add the first match. On the chart, enter a target like `140M`. The target is checked against the latest quote while using Merch. Removing the star clears that character’s target.
- **Trades** groups saved Flipping Utilities fills by item for the selected period, including the filled part of cancelled orders. Cash flow is the proceeds of sales minus purchases before tax. It can include items acquired before this period and does not measure profit.

## Prayers & spells

Open **Gear tracker → All categories → Prayers & spells**. The five prayers and six spells have their own progress counts and leave gear costs unchanged.

- Choose **Mark unlocked** for **Zeal**, **Rigour** or **Preserve** once you have used the Horn of Bran, dexterous prayer scroll or torn prayer scroll in game. Click again to undo. OSRS Max saves each choice separately for the selected character on this computer.
- RuneProfile supplies the two Royal Titans scrolls, Yama’s Rite of vile transference for Double Death Charge, all four elemental fragments from The Fractured Archive and the Bones to Peaches spell from the Mage Training Arena. Each logged reward counts once. You still need to use consumable rewards in game. Bones to Peaches tablets never count.
- If a reward is missing, sync your in-game Collection Log with RuneProfile, then choose **Refresh all**. Search by reward, prayer, spell or source. Shortcuts include **TFA**, **B2P** and **CoX**.

## Planner

Open **Planner** (⌘6 or Ctrl+6), type a task and press Enter. Choose a game icon by name, item ID or Wiki PNG filename. **Details** adds notes, a due date, tags and optional progress tracking.

- Skill levels, boss KC, Guardians of the Rift and Colosseum Glory use Hiscores. Cash includes coins and platinum tokens. Public RuneProfile data supplies quests, miniquests, combat achievements, achievement diaries, drops and log pages. Quest points count finished quests only. Unreported values stay unknown. Use a custom count for other goals.
- Click **Add tag** to reuse a tag or create one. Linked goals get an editable category. Click a tag on a task or choose **Tags** to filter. Tasks must match every selected tag.
- Drag to reorder tasks in **List** or move them between Short term, Long term and Done in **Board**. You can also focus a grip and use the arrow keys. Check off tasks yourself when you’re ready.
- Click a card’s trash icon to delete the task in one click. This removes the task and its links from all views and trees for this character. Its subgoals stay in place. Choose **Undo** within 12 seconds, before another edit, to restore the task, links and saved positions.
- Open **Categories** to group goals by Gear, Skills, Quests and more. Add a goal under a heading, choose a different category in **Details**, or create a category with a name and icon. Removing a category keeps its tasks.
- In **Tree**, choose **New tree** for an empty canvas or **Choose goals** to link tasks you already have. Switch files with the tree menu. Each tree saves its own layout and links. Editing, completing or deleting a linked goal affects every place it appears. Uncheck it in **Choose goals** to remove it from one tree.
- New tree goals stay off **List**, **Board** and **Categories** until you turn on **Show in List, Board & Categories**. Existing Planner tasks stay visible when linked. Trees from 2.8.0 keep their layout and start with sharing on.
- In **Tree**, select a card to light up every path back to the goals it supports. A link count marks shared steps. Choose **Subgoal** to add a task or **Links** to connect one you already have. A count such as **2/3 subgoals** reflects the direct tasks you checked off. Mark the parent when you finish it.
- Choose **Full screen** in the upper right to fill the app window. Search, create goals and edit cards here. Press **Esc** to close the current popup or editor, then **Esc** again to return to Planner.
- Choose **→** for a left-to-right tree or **↓** for a top-to-bottom tree. Both rearrange the current file and remember its direction. Drag a title or use its arrow keys to place a card manually. **Arrange** clears manual positions in the whole file. **Undo** restores them.
- Use **Outline** to fold the final steps of every branch. Click the numbered controls to reveal individual groups. **Focus** isolates the selected goal and its prerequisites. Search includes folded steps. Clear the search to return to the previous view.
- Drag the grid to pan. Hold Ctrl or ⌘ while scrolling to zoom at the pointer. **Fit tree** frames all visible cards without changing their positions. Click a zoomed-out card to read it. In large trees you can also drag the minimap, use its arrow keys, or hide it with the map button.

### Plan a goal

Start with **Plan a goal** and search for a destination, or open **Requirements** on an existing task. Choose an existing tree or create a new one from the preview. On a tree card, Requirements works in that tree. Browsing leaves your tasks untouched.

1. **Direct** starts with one layer of prerequisites. **Skip met goals** uses reported progress and checked tasks. An unknown level or missing profile leaves the requirement open. **Full tree** follows selected branches deeper. Open a row to inspect its own steps or pick just one. Selecting a nested step also includes the path back to the goal.
2. **Routes** lets you choose one method and includes its direct requirements. Try **Mith grapple**, open **Make Mith grapple**, and trace the unfinished grapple through its tip to a mithril bar. Ironman profiles skip Exchange routes. **Supplies** are opt-in. Counts use the last saved bank, inventory and equipment for unambiguous item IDs. Quantities are per use. The same stack might be needed in multiple places.
3. **Suggested next** favours shared goals. It considers outstanding tracked prerequisites, guide order for the account mode and known level gaps. Click it to review that step. **Suggestions** includes optional diary stops, recommended levels and fixed XP rewards. Choose one to put it in Short term on Board. These independent tasks never gate the parent or credit predicted XP.
4. **Review selection** shows the combined result. Uncheck a step to leave it out. Use **+ Board** to pin a new step to Short term while keeping the rest of a private tree off Board. Exact tracker matches can reuse tasks across trees. Choose a match explicitly for duplicate or name-only results. A linked task retains its name, notes, progress and other tree layouts.
5. Confirm the import to save it. **Undo** restores the previous plan in one action.

The offline guide is adapted from [Old School RuneScape Wiki contributors](https://oldschool.runescape.wiki/) under [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/). The 26 December 2026 snapshot includes quest and diary summaries, individual diary tasks, combat tasks, gear, sources, levels, rewards and guide advice. The extract keeps selected progression relationships and revision IDs. It omits general hyperlinks. A suggested route can still have costs, conditions or manual steps. Check the source for variants, boosts and alternatives. RuneProfile reports diary tier totals. Individual diary tasks and combat tasks created from Wiki entries need manual confirmation. Existing RuneProfile combat trackers keep their live identity.

## Drop rates and prices

Hover over a Collection Log item or pet to see its drop rates or unlock conditions. If the tooltip says **Click for all rates**, click the item to compare methods. In Gear tracker, open an item to see where it or its components drop. These lookups work offline and do not require the Luck plugin.

Hover over a price arrow to see what moved. Each row shows the old and new price per item and the change for the whole stack. Choose **Up** or **Down** to filter the list. Green means your gear gained value or the gear you want got cheaper.

**Synced value** estimates what it would cost to replace your bank, inventory and equipped gear. It uses the latest GE buy price when available and includes material costs for supported upgrades. RuneLite can use different prices and item mappings, so its bank total may differ.

## Skills and XP

Open **Skills** (⌘5 or Ctrl+5) to see all 24 skills in RuneLite order. Select an icon, bar or table row to see your rank, XP to the next level and XP history. Turn off **Virtual levels** to show the in-game levels up to 99.

Gains compare the earliest and latest available Hiscores readings in the selected period. History starts with the first reading saved on this computer and stays separate for each character. Use **Refresh all** to check for new scores. No extra plugin or account is needed.

## RuneLite setup

Ironman helmets appear beside names in the character picker, Bosses and Skills. Log in with Dude Where’s My Stuff enabled so RuneLite can save the account type. Regular accounts and characters with no saved type keep the person icon in the app bar.

Open **Settings → Setup** to check your plugins. Install and enable them in RuneLite’s Plugin Hub. OSRS Max reads local files after RuneLite saves them, which can take a few minutes.

| Plugin                                                               | What to do                                                                                                                                           |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dude, Where’s My Stuff** · Required for gear tracking              | Open the bank on each character to sync your bank, equipment and inventory.                                                                          |
| **Flipping Utilities** · Optional                                    | Complete a GE trade, then open **GE history** to search recorded buys and sales for the selected character.                                          |
| **Inventory Setups** · Optional                                      | Pick a shared preset under **Bosses** or create your own. OSRS Max remembers each character’s choice for each boss.                                  |
| **[RuneProfile](https://www.runeprofile.com/info/guide)** · Optional | Open the in-game Collection Log and click RuneProfile at the top left to publish your log. Allow a minute, then open **Collection Log** in OSRS Max. |

In **Bosses**, drag to move, swap or remove items. The original slot dims while you drag and the destination lights up. Press **Escape** to cancel.

Editing a Wiki guide or RuneLite preset creates a local copy. Use **New** or the pencil to name a setup, assign a boss, edit quantities, choose a spellbook and add notes. Review the suggested runes and quantities, then click **Save setup**.

Setups automatically use your matching Max capes, including locked versions. A named god cape keeps its allegiance. For a generic imbued god cape, OSRS Max checks equipped gear first, then inventory, then bank. **Copy for RuneLite** uses the same capes you see on the board.

To use the setup in RuneLite, click **Copy for RuneLite**. In **Inventory Setups**, click the green down arrow highlighted in the example, choose **Import setup**, paste and press **OK**. The clipboard contains the selected setup including notes and bank layout. OSRS Max leaves RuneLite files untouched.

Your bank, trades, presets and wishlist stay on your computer. The tracker requests market data, item and boss icons, item names and public Hiscores from OSRS Wiki, RuneLite and Jagex.

OSRS Max saves icons on this computer and shares them across characters. After 30 days it checks for changes in the background the next time you view an icon. **Refresh all** checks prices and character data without downloading saved icons again.

Open an item to see your latest GE purchase and sale from Flipping Utilities. If there’s no purchase, OSRS Max shows a recorded Collection Log drop when available. Material history stays with each ingredient. Use the star beside the item name to manage your wishlist.

OSRS Max looks up your selected character’s public RuneProfile by display name when you open **Collection Log**, view prayer or spell rewards tracked through the log, use a linked RuneProfile goal in **Planner** or view an item without a recorded GE purchase. These views share a cached copy for offline use. The log checks once a minute while its tab is visible. Use **Refresh all** to check a log you’ve accessed. Search by page or item and filter by **Obtained** or **Missing** to see recorded drops independently of your current gear.

**Luck %** uses [Collection Log Luck](https://github.com/peanubnutter/collection-log-luck) rates, RuneProfile quantities and public Hiscores to estimate the chance of receiving that many drops or fewer. The plugin is optional. OSRS Max uses its saved settings or defaults, and leaves out percentages when required counts or drop rules are missing. Use **Find** to search or filter your log.

## Updates

Mac updates installed by 2.2.2 and later preserve the pinned Dock shortcut. If an older updater left a duplicate, remove the inactive shortcut and choose **Options → Keep in Dock** on the running copy once.

Open **Settings → Updates** to see your installed version, last check, release notes and download progress. Automatic updates check GitHub after launch, every six hours and when you reopen Updates after a check found no new version. In manual mode, the status reads **Not checked yet** until you choose **Check for updates**.

The app verifies downloaded updates before installing them on quit. Use **Restart & update** to apply one sooner. On Mac, closing the window hides it. Press ⌘Q to quit.

Only the ZIP and setup EXE are needed for first installation. The app uses the other release files for updates. GitHub’s automatically generated source archives contain this README.

The [Prayer](https://oldschool.runescape.wiki/w/File:Prayer_icon.png), [Deadeye](https://oldschool.runescape.wiki/w/File:Deadeye.png), [Mystic Vigour](https://oldschool.runescape.wiki/w/File:Mystic_Vigour.png) and [Zeal](https://oldschool.runescape.wiki/w/File:Zeal.png) icons are bundled from the [OSRS Wiki](https://oldschool.runescape.wiki/) under [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/).

The new prayer and spell icons come from OSRS Wiki contributors under [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/). The bundled files are [Rigour](https://oldschool.runescape.wiki/w/File:Rigour.png), [Preserve](https://oldschool.runescape.wiki/w/File:Preserve.png), [Rite of vile transference](https://oldschool.runescape.wiki/w/File:Rite_of_vile_transference.png), [Fragment of whispering wind](https://oldschool.runescape.wiki/w/File:Fragment_of_whispering_wind.png), [Fragment of deep water](https://oldschool.runescape.wiki/w/File:Fragment_of_deep_water.png), [Fragment of living earth](https://oldschool.runescape.wiki/w/File:Fragment_of_living_earth.png), [Fragment of burning fire](https://oldschool.runescape.wiki/w/File:Fragment_of_burning_fire.png), and [Bones to Peaches](https://oldschool.runescape.wiki/w/File:Bones_to_Peaches.png).

RuneScape assets belong to Jagex. Planner includes the [green Achievement Diaries tab icon](https://oldschool.runescape.wiki/w/File:Achievement_Diaries_tab_icon.png) for offline use. Gear, encounter guides and drop data are adapted from [OSRS Wiki contributors](https://oldschool.runescape.wiki/) under [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/). The drop reference also uses [Collection Log Helper](https://github.com/cha-ndler/collection-log-helper) and [Collection Log Luck](https://github.com/peanubnutter/collection-log-luck). Credits and licenses are in Settings → Setup.
