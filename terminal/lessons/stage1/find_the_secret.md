# Capstone: find the secret

## What you know now

You can already do a lot:

- `pwd` tells you where you are.
- `ls` and `ls -la` show what is in a folder, including hidden files.
- `cd` moves you. `cd ..` goes up, `cd ~` goes home, `cd -` goes back.
- **Absolute** paths start at `/`. **Relative** paths start where you are.
- Tab completes names. The Up arrow brings back the last command.

![Two folders, lobby and greenhouse. A black arrow labeled cd ../garden/greenhouse goes from lobby to greenhouse, and a blue arrow labeled cd dash comes back to the folder you left.](../../images/stage1/find_the_secret/05_cd_dash.png)

## The skill that ties it all together

When you are lost in a folder, always do the same loop:

1. `pwd`: where am I?
2. `ls -la`: what is here, including hidden files?
3. `cat FILE`: what does this file say?
4. `cd FOLDER`: go deeper. `cd ..`: go back.

![A loop of four boxes: pwd (where am I), ls -la (see hidden too, highlighted), cat FILE (read the clue), cd FOLDER (go deeper), with a blue arrow from cd FOLDER back up to pwd and the word repeat in the middle.](../../images/stage1/find_the_secret/01_loop.png)

Every real task in the terminal starts with this loop. It is also how people read an unfamiliar project.

![A folder tree of find_the_secret with README.txt and the folders lobby, garden, basement and roof and their visible files. A dashed grey box marks a hidden entry in the lobby with a blue arrow saying start here.](../../images/stage1/find_the_secret/02_building_map.png)

## Before the capstone

- Clues in this exercise are in hidden files, so use `ls -la`.

![Two terminals for the lobby: plain ls shows only visible.txt, while ls -la also shows the highlighted hidden file .clue1 next to dot, dot dot and visible.txt.](../../images/stage1/find_the_secret/06_ls_vs_ls_la.png)
- Clues give directions as **relative paths**. Start from the folder that holds the clue file.

![A folder tree where you stand in lobby, highlighted. The relative path ../roof goes up one level to find_the_secret, then down into roof, shown by a black arrow up and a blue arrow down.](../../images/stage1/find_the_secret/03_relative_clue.png)
- If you get lost, `cd ~/learn-data/terminal` takes you back to the course folder, then walk in again.

![A worried stick figure beside a deep chain of folders learn-data/terminal, playground, find_the_secret, garden and greenhouse, with greenhouse highlighted and a blue arrow labeled cd ~/learn-data/terminal jumping straight back to learn-data/terminal.](../../images/stage1/find_the_secret/04_lost_go_home.png)

Ready? Press `n`, then open the exercise page.
