# Phishing Detector

## Description
**DO NOT USE THIS FOR REAL SAFETY TESTS!!!** This is a project of mine, I never coded in javascript or made an extension at  
all so this is me dipping my toes in a usecase i find intresting (Cyber Security). I used claude (free tier on medium) as a  
tutor to guide me through this project. I did NOT copy paste slop code rather I had it question me on the structure and to  
ask about syntax (why is or = || ???).

## Contents:
1. [What is this?](#what-is-this)
2. [How does it work?](#how-does-it-work)
3. [How can you install it?](#how-can-you-install-it)
4. [Privacy](#privacy)
5. [What can it NOT do?](#what-can-it-not-do)
6. [Known limitations](#known-limitations)
7. [What's next?](#whats-next)
8. [How I built it](#how-i-built-ithow-i-used-ai-to-help)
9. [License](#license)


### What is this?
An firefox extension coded in javascript, click on the extension after you pin it and you can input any link to check it against a database that google keeps of known bad links  (phishing, malware, ect...). IT also auto grabs the link of the current webpage you're on and auto checks it so you dont have to copy the link and click on "Detect."  


### How does it work?
It works by first of all getting permission to view the current website URL, then it checks if the URL is valid or not. After that it checks it against Google's database  
(Safe Browsing API.) Lastly with a few simple "if else' statements it checks if the URL is inside the database, if it is -> change background color to red and say the  
link isn't safe, if it's not in the database -> change background color to green and while it cant guarantee safety it is a better sign. If it can't check it the background color turns gray and says that it couldn't check it.


### How can you install it?
Since the API key is included in this folder (I used .gitignore so it isnt in this repo) if I were to publish this on the Firefox store for extensions anyone coulde  
hypothetically get the API key. Thus ill leave it as it is right now, if you want to install this extension follow these steps:

1. clone the repo.
2. create an API key enable Safe Browsing API and restrict the key to it.
3. Copy config.example.js to config.js and paste the key in.
4. Load manifest.json through about:debugging (temporary add-on) in the firefox browser


### Privacy
The URL of the current website you're on + any URL you might input inside the input box gets sent to Google so it can check it against its database. The Google Safe Browsing  
API is for non commercial use only, which fits this project.


### What can it NOT do?
It can NOT guarantee safety, as i said in the [description](#description) the intended use is not for real safety tests, this is a hobby of mine since i am interested in  
cyber security and programming in general. This is my first project in javascript (I only ever coded in Python before) and I have learned a lot about this language.


### Known limitations:
- free google API has a rate limit of 10K uses per day (since opening the extension auto checks the website you're on opening it also counts as 1 use)
- NOT a real way to judge the safety of links, it is a project for me to learn
- Uses browser.tabs which only support FireFox


### What's next?
I am currently busy with school, other projects, trying to have a life ect. ect. so te chance of my regularly updating this project to the point its a full on completed extension
is small but its not 0 either. I would need to find a way to actually improve detection, make it so it doesnt check the  current website but the URl of a website you are about to enter so it stops you before you might have already gone into a malicious website. And lastly add Chrome support.


### How I built it/How I used AI to help:
I didn't build this on my own, I used Claude AI (free tier on medium) to guide me and act as an tutor. I never copy pasted code without understanding it. What did happend   
is that Claude gave me some snippets a few of them complete, I firstly got myself to understand the code snippet then wrote it in the file and completed the  snipper/debugged it myself. Thus i understand and can explain every part of my code. I also had it question me about the structure of the extension, my understanding of  programming and javascript, and sometimes got it to explain concepts to me when i got stuck. I understand every single line and word of code in this project. While AI can produce a bunch of code slop I believe if you use it to learn and only as a free private tutor & only use it for guidance. Then you're still learning and thats what matter.  
As for some other stuff I used VScode as my code editor, and I  haven't really used any libraries.


### License
MIT