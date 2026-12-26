# OSRS Max

A local Old School RuneScape tracker by **juicyjugz**. Track gear, bosses and skill progress across RuneLite characters, compare prices and plan your next upgrade.

**[Download the latest release](https://github.com/juicedjugs/osrsmax-releases/releases/latest)** · [Version history](https://github.com/juicedjugs/osrsmax-releases/releases)

## Getting started

Click the **OSRS Max** title or cape in the upper left to return to **Gear tracker** from any tab.

- **Mac** — Download the universal ZIP for macOS 13 or later. Unzip and move OSRS Max Beta to your Applications folder. Both Apple silicon and Intel Macs are supported.
- **Windows x64** — Download the setup EXE and install it for your user account. Start OSRS Max Beta from the Start menu. If you have an older portable build, quit that copy first.

OSRS Max uses its own update signing key. The Mac app is ad hoc signed without Apple notarization. The Windows installer has no Authenticode certificate. Your operating system may warn or block installation. Download only from this repository.

## Planner

Open **Planner** (⌘6 or Ctrl+6), type a task and press Enter. Choose a game icon by name, item ID or Wiki PNG filename. **Details** adds notes, a due date, tags and optional progress tracking.

- Skill levels, boss KC, Guardians of the Rift and Colosseum Glory use Hiscores. Cash includes coins and platinum tokens. Public RuneProfile data supplies quests, miniquests, combat achievements, achievement diaries, drops and log pages. Quest points count finished quests only. Unreported values stay unknown. Use a custom count for other goals.
- Click **Add tag** to reuse a tag or create one. Linked goals get an editable category. Click a tag on a task or choose **Tags** to filter. Tasks must match every selected tag.
- Drag to reorder tasks in **List** or move them between Short term, Long term and Done in **Board**. You can also focus a grip and use the arrow keys. Check off tasks yourself when you’re ready.
- Open **Categories** to group goals by Gear, Skills, Quests and more. Add a goal under a heading, choose a different category in **Details**, or create a category with a name and icon. Removing a category keeps its tasks.
- In **Tree**, choose **New tree** for an empty canvas or **Choose goals** to link tasks you already have. Switch files with the tree menu. Each tree saves its own layout and links. Editing, completing or deleting a linked goal affects every place it appears. Uncheck it in **Choose goals** to remove it from one tree.
- New tree goals stay off **List**, **Board** and **Categories** until you turn on **Show in List, Board & Categories**. Existing Planner tasks stay visible when linked. Trees from 2.8.0 keep their layout and start with sharing on.
- Select a goal in a tree and choose **Subgoal** or **Links**. Drag nodes by the title, pan on the grid and use **Focus** to isolate a branch. **Arrange** resets custom positions.
- Open **Requirements** on a quest, diary tier or supported unlock in any view. Try **Barrows gloves**, then click **Recipe for Disaster** to inspect its prerequisites. Choose **Direct** or **Full tree** and optionally skip met goals. Viewing a chain leaves your plan unchanged. Choose a destination and add the goals when ready. **Undo** reverses the import.

The offline [quest](https://oldschool.runescape.wiki/w/Quests) and [Achievement Diary](https://oldschool.runescape.wiki/w/Achievement_Diary) requirements are adapted from OSRS Wiki contributors under [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/). Diary overviews include earlier tiers for claiming rewards. RuneProfile tracks completion totals by tier. Check the linked guides for individual tasks, boosts, items, alternatives and partial quest steps.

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

OSRS Max looks up your selected character’s public RuneProfile by display name when you open **Collection Log**, use a linked RuneProfile goal in **Planner** or view an item without a recorded GE purchase. These views share a cached copy for offline use. The log checks once a minute while its tab is visible. Use **Refresh all** to check a log you’ve accessed. Search by page or item and filter by **Obtained** or **Missing** to see recorded drops independently of your current gear.

**Luck %** uses [Collection Log Luck](https://github.com/peanubnutter/collection-log-luck) rates, RuneProfile quantities and public Hiscores to estimate the chance of receiving that many drops or fewer. The plugin is optional. OSRS Max uses its saved settings or defaults, and leaves out percentages when required counts or drop rules are missing. Use **Find** to search or filter your log.

## Updates

Mac updates installed by 2.2.2 and later preserve the pinned Dock shortcut. If an older updater left a duplicate, remove the inactive shortcut and choose **Options → Keep in Dock** on the running copy once.

Open **Settings → Updates** to see your installed version, release notes and download progress. Automatic updates check GitHub after launch and every six hours. The app verifies downloaded updates before installing them on quit. Use **Restart & update** to apply one sooner. On Mac, closing the window hides it. Press ⌘Q to quit.

Only the ZIP and setup EXE are needed for first installation. The app uses the other release files for updates. GitHub’s automatically generated source archives contain this README.

RuneScape assets belong to Jagex. Gear, encounter guides and drop data are adapted from [OSRS Wiki contributors](https://oldschool.runescape.wiki/) under [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/). The drop reference also uses [Collection Log Helper](https://github.com/cha-ndler/collection-log-helper) and [Collection Log Luck](https://github.com/peanubnutter/collection-log-luck). Credits and licenses are in Settings → Setup.
