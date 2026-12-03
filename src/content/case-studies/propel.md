---
title: "Extending Propel"
summary: "Grocery planning feature that turns a passive list into a weekly planning tool."
playlist: "UI/UX Case Studies"
order: 3
role: "UI/UX Designer"
team: "3 designers"
timeline: "FILL IN"
tools: "Figma"
cover: "/images/propel/landing-page.webp"
coverAlt: "Propel home screen with the meal planning entry point"
---
 
## Overview
 
47 million Americans face food insecurity. 40 million of them get SNAP benefits. And a lot of them still run out before the month is over.
 
Two out of three on our team use EBT. So when we decided to build something for EBT users, we thought we had a head start on understanding the problem. We didn't. Most of what we assumed about how people shop and cook turned out to be wrong.
 
We're extending **Propel**, an app that lets you check your EBT balance and see recent transactions. We're adding a meal planning feature so users can find recipes, see what a week of groceries might cost, and plan around what they actually have left on their card. One of our research participants was already using Propel to track her balance, which helped us decided which app to extend.
 
## Problem Statement
 
EBT SNAP otherwise known as Electronic Benefit Transfer of Supplemental Nutrition Assistance Program which is described to provide monthly food assistance to individuals in need. The EBT card that is given out to these people work as debit cards for the government's funding provisions. **A primary EBT cardholder supporting multiple family members needs clear, real-time visibility into their remaining balance and spending patterns in order to make their monthly benefit last without running out before the next refill.**
 
### What We're Building
 
A meal planning feature inside Propel. You put in your budget, how many people you're feeding, and how many servings you want to make. The app suggests recipes with estimated costs so you can actually see if the week adds up before you go shopping.
 
## User Research
 
We talked to three people. We went in expecting to hear that people just needed a better way to check their balance but walked out with learning new problems EBT users experience.
 
- **Ann** - 16-year-old whose family uses SNAP EBT and SUN Bucks
- **Lydia** - 24-year-old therapist who shares an EBT account with her parents
- **Jaden** - 21-year-old UCSD student who handles most of the grocery shopping for his household
### Ann doesn't plan meals. She opens the fridge.
 
We asked Ann how she figures out what to cook. She opens the fridge, looks at what's in there, and goes from there. That's it. No list, no plan, no thinking about it before she's hungry.
 
We had been ideating with the mindset that someone would sit down, pick out meals for the week, and shop from a list. Ann does none of that. She works backwards from whatever she already had in the house. Any feature that asks her to plan before she even opens the fridge is probably going to get skipped.
 
She also finds recipes on TikTok, not Google. Short videos, she can see exactly what the dish looks like without reading anything. That's worth keeping in mind for how recipes show up in the app.
 
One thing we almost missed: Ann doesn't use the EBT card. Her mom does. Ann tags along grocery trips but her mom handles the card the whole time. So whoever we're actually designing for here, it's the parent.
 
### Lydia had \$4 left and had no idea she could buy sushi.
 
Partway through our interview, we asked Lydia to check her balance. She opened Propel and showed us: **\$4 remaining** for the rest of the month. When she runs out, she said, the family just goes to fast food places until the deposit comes in on the 2nd.
 
Then we mentioned that cold pre made food, like sushi or deli items, is covered by EBT. She let out a little laugh. She had no idea. She'd been spending her own money on fast food when she could have been buying ready made stuff at the grocery store using her benefits.
 
There's a real gap between what EBT actually covers and what people think it covers, and nobody tells you. That gap has real consequences for how people eat and spend at the end of the month.
 
### Jaden's family passes one EBT card between two cities.
 
Jaden's dad takes the card to the Bay Area every week for work. His mom uses it in San Diego. Neither of them knows the balance without stopping to check.
 
Jaden wasn't complaining about it. It was just how things work for them. But it made us realize how many of our assumptions about one person, one card, one household don't actually hold up. For a lot of families the card moves around in ways a typical budgeting app doesn't account for.
 
### What changed for us
 
We came in thinking: give people a clean way to track their budget and pick out meals. What we actually heard was that people cook from what they already have, a lot of them don't know what their benefits cover, and the card itself isn't always in the same person's hands.
 
So we stopped trying to build something fixed and started thinking about something that fits around how people already live, not how we assumed they did.
 
## Design Process
 
Our research forced us to rethink the feature from the ground up. We had sketched a traditional meal planner: pick meals for the week, generate a list, shop from it. But Ann showed us that nobody in her household plans that way. She opens the fridge first. So we redesigned the flow around that behavior: the app lets you mark what you already have, and only adds what's missing to your shopping list.
 
Lydia's interview changed our recipe detail screen. She didn't know sushi was EBT-eligible. We realized the eligibility gap was something the app could close, so we added an EBT Eligible column to every ingredient list. The warning banner on the home screen came from noticing that by the time Lydia checked her balance, she already had \$4 left and no plan. We wanted the app to surface that signal earlier, not after the damage is done.
 
## Final Solution
 
### Your Shopping List
 
![Shopping List Screen](/images/propel/shopping-list-screen.webp)
 
The shopping list is the payoff of the whole feature. For the first time, users can see their EBT balance before and after a planned week of meals, before ever stepping into a store. This directly solves the core problem: people run out not from carelessness, but because they had no way to see the month's trajectory in advance.
 
### Home Screen
 
![Home Screen](/images/propel/landing-page.webp)
 
We integrated the meal planning entry point into Propel's existing home screen rather than creating a new tab. Propel users already open the app to check their balance, so the "Plan your week" prompt meets them at the exact moment they're thinking about money. The spending-pace warning banner also lives here, alerting users before the problem becomes critical, not after.
 
### Find Recipes
 
![Find Recipes Screen](/images/propel/recipe-screen.webp)
 
Before showing any recipes, the app surfaces the user's current plan: budget, people, and servings, so every suggestion is already filtered to what's actually affordable. The grid layout with food photography and price tags up front lets users evaluate options at a glance, without reading through ingredient lists first.
 
### Recipe Detail
 
![Recipe Detail Screen](/images/propel/expanded-recipe.webp)
 
The EBT Eligible column in the ingredient list was designed around Lydia's moment in our interview. She had \$4 left and didn't know she could buy sushi because she assumed pre-made food wasn't covered. By surfacing eligibility at the ingredient level, users can shop with confidence rather than anxiety at checkout.
 
### Plan This Recipe
 
![Plan This Recipe Screen](/images/propel/planning-recipe-without-items.png)
 
The "Have it?" checkboxes respond to Ann's actual behavior: she starts from the fridge, not from a recipe list. Checking off ingredients she already owns drops them from the estimated total in real time. The design respects how EBT families actually cook, resourcefully, from what's already there.
 
### Your EBT / Digital Envelope
 
![Your EBT Digital Envelope Screen](/images/propel/your-ebt.webp)
 
The Digital Envelope feature extends Propel's existing analytics view with proactive spending pacing. It shows users how quickly they're burning through their balance relative to days left in the month, and suggests a weekly spending split to make benefits last.
 
## User Testing
 
Our team conducted in-person user testing sessions with two participants from our target user population. We walked each participant through our Figma prototypes and asked them to think out loud as they navigated through the screens. Sessions lasted about 60 minutes and included three tasks: checking their EBT balance, creating a meal plan, and exploring the budgeting suggestions feature.
 
### Key Findings
 
- Both participants navigated the app quickly because nothing felt unfamiliar. Ann compared the recipe cards to scrolling TikTok, which is where she actually finds recipes in real life.
- The flat recipe list in the original shopping list screen felt hard to act on. Neither participant had a clear sense of when they would cook the meals they were adding.
- The "People" and "Servings" filters on the Find Recipes screen confused Jaden. He said adjusting them did not change what recipes appeared, so they felt pointless on that screen.
- Both participants responded most positively to the version of the app where the budgeting and meal planning features felt connected to each other rather than sitting on separate screens.
### Point of View
 
We believe that EBT users are more likely to use a feature if it feels like something they already do and if all the features feel like they belong together. Our participants picked up every part of the app quickly because nothing felt foreign. At the same time, the clearest signal from testing was that participants preferred the version where budgeting felt tied to meal planning rather than sitting on its own.
 
### Before & After: Shopping List to Meal Plan
 
The shopping list screen was redesigned into a meal plan view after both user testing participants said the recipe list felt disconnected from how they actually think about meals. The new screen organizes meals by day and meal type under a weekly calendar, making it immediately clear what to cook and when. The estimated post shopping balance got moved to the top since that is the number users care about most while planning.
 
![Shopping List Redesign](/images/propel/shopping-list-redesign.webp)
 
### What Changed
 
1. Changing the title helps reframe the screen from just a passive list to an active weekly planning tool.
2. When planning meals, users care about what they will have left after shopping. They are not really focusing on their current balance. Moving the estimated number up answers the most important question first.
3. Recipes had no time context. The new week view lets users see and manage meals day by day. This change directly addresses Jaden's feedback that the plan should be "mapped out across the week."
4. Lunch and Dinner headers give each recipe a time of day slot. Both participants thought about meals in terms of when to eat them.
### Why We Made These Changes
 
During user testing, Jaden said he wanted recipes "mapped out across the week more explicitly" and that the original list as designed did not help him act on a plan. Ann compared the recipe cards to scrolling TikTok. It was familiar to look at, but she did not really have a sense of when or how she would actually cook anything. Both participants also preferred the version of the app where budgeting and meal planning felt like one rather than two separate screens.
 
The redesigned meal plan screen addresses these issues directly. Adding a weekly calendar lets users see their meals organized by day, giving them the time based context that was not there before. Grouping recipes under Lunch and Dinner headers also helps because both participants described planning in terms of when they would eat something, not just what ingredients to buy. Moving the estimated balance to the top of the screen means users can immediately see how much they will have left after shopping without having to scroll. Together, these changes make the plan feel like something users can actually follow rather than just a list of recipes.
 
### Before & After: Find Recipes Screen
 
The Find Recipes screen was simplified and better connected to the meal plan based on user testing feedback. The People and Servings filters were removed because they did not change what recipes showed up and only made the screen feel cluttered. "Your Current Plan" was renamed "Your Next Week" to make it clear the budget is for that week. A "View Current Meal Plan" button was also added so users can quickly check what they have already planned without leaving the screen.
 
![Find Recipes screen redesign](/images/propel/find-recipes-screen.webp)
 
### What Changed
 
1. Changing the subheading is an important change because "Your Current Plan" was confusing to both participants. Saying "Your Next Week" supports the two components of budget and the current meal plan being confined to that week the user is in.
2. During user testing, Jaden talked about how the "people" and especially "servings" filter did not make sense to show on this screen. The filters did not change the screen in any significant way, and these numbers can be placed within the specific recipe view.
3. In the original flow, recipes and the meal plan were separated. Jaden noted during testing that the features felt a little disconnected. He wanted to be able to see his plan while browsing. The new button creates a direct link between the two screens, making the app feel like one tool rather than separate features.
### Why We Made These Changes
 
During user testing, Jaden pointed out that the People and Servings filters on the Find Recipes screen did not make sense there. Adjusting them did not change which recipes appeared, and those numbers fit better on the individual recipe page where they can actually affect ingredient amounts. The subheading "Your Current Plan" also confused both participants. Neither of them was sure if it referred to a weekly budget, a saved list, or something else, and they did not feel confident about how it connected to the rest of the app.
 
The redesigned screen removes the clutter and makes each element easier to understand. Renaming the section "Your Next Week" ties the budget to a weekly timeframe, which matches how both participants naturally thought about their EBT spending. Keeping only the Budget filter makes sense because this screen is for browsing recipes. The "View Current Meal Plan" button was the most important addition because both participants felt that the recipe browsing and meal planning features felt disconnected from each other. Adding a shortcut between the two screens makes the app feel like one tool instead of separate features.
 
### Personal Reflection
 
This project felt personal to me because I use EBT myself to buy groceries each month. I know firsthand how stressful it can be to watch your balance get low before the next deposit. Working on Propel gave me a chance to design something I would actually want to use. The biggest thing I took away from user testing is that people do not want to be told how to budget in abstract terms. They want to see their money connected to real meals on real days.
 
## Tradeoffs & Future Work
 
Our biggest assumption going in was that EBT users needed a better interface for something they were already doing. What we found was that most of them weren't doing it at all, not because they lacked motivation, but because no tool had ever fit around the way they actually live. Ann cooks from the fridge. Lydia doesn't know what's covered. Jaden's card is in two cities at once. A rigid meal planner wouldn't have helped any of them.
 
If we had more time, we'd test whether the "Have it?" pantry check-in is actually used in practice. Our instinct says yes, since it fits Ann's behavior, but we haven't validated it against the hi-fi prototype with a real user session. We'd also want to explore what happens when the estimated cost exceeds the remaining balance, and how to handle that gracefully without shaming the user.
 
The tradeoff we're most uncertain about is the recipe cost estimates. We used rough approximations based on average grocery prices, but actual costs vary by store and region. Being slightly wrong could erode trust fast, especially for users who are already anxious about money. A future version would need a more robust pricing data source, or at minimum, clearer framing that these are estimates.
