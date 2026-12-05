import { splitText } from '../../../components/common/textFunctions';
import { Bookmark } from "../../../components/posts/bookmarks";
import InlineSpoiler from '../../../components/posts/inlineSpoiler';
import CustomImage from "../../../components/posts/customImage";
import YouTubeVideo from '../../../components/posts/youtubeVideo';

import CoverArt from '../../../images/post-0063/ffxv/logo.png';
import SplashText from '../../../images/post-0063/ffxv/splash.jpg';
import Cindy from '../../../images/post-0063/ffxv/cindy.jpg';
import CampingWithArdyn from '../../../images/post-0063/ffxv/camping_with_ardyn.jpg';
import Father from '../../../images/post-0063/ffxv/father.jpg';
import Behemoth from '../../../images/post-0063/ffxv/behemoth.jpg';
import Iris from '../../../images/post-0063/ffxv/iris.jpg';
import Fly from '../../../images/post-0063/ffxv/fly.jpg';
import Regalia from '../../../images/post-0063/ffxv/regalia.jpg';
import Fishing from '../../../images/post-0063/ffxv/fishing.jpg';

import Noctis from '../../../images/post-0063/ffxv/noctis.jpg';
import Gladio from '../../../images/post-0063/ffxv/gladio.jpg';
import Ignis from '../../../images/post-0063/ffxv/ignis.jpg';
import Prompto from '../../../images/post-0063/ffxv/prompto.jpg';
import Aranea from '../../../images/post-0063/ffxv/aranea.jpg';
import Luna from '../../../images/post-0063/ffxv/luna.jpg';
import Ardyn from '../../../images/post-0063/ffxv/ardyn.jpg';

function FF15() {
    return (
        <>
            <Bookmark id="FF15Nutshell">A bit of context</Bookmark>
            <CustomImage
                alt="Cover art for Final Fantasy XV"
                src={CoverArt}
            />
            {splitText(`
                Let's dive right in: if Final Fantasy XIII and Final Fantasy XIV had a tormented development cycle, what Final Fantasy XV went through is just a whole new level of hell.
            `)}
            <YouTubeVideo videoId="YiIx9VJWSl8" align="right" caption="The first trailer of Final Fantasy Versus XIII, that already featured Noctis, Gladio, Ignis, Prompto and, for a brief second, Aranea"/>
            {splitText(`
                Originally announced at E3 2006 as Final Fantasy Versus XIII, as the original plan was to have it "bundled" with the original FFXIII another entry called Final Fantasy Agito XIII, the game was supposed to be rooted in an almost contemporary world with darker themes than the rest of the series - an ambitious project that never really got off the ground, as most of Square Enix's resources were being focused on other projects (the mainline FFXIII for example, or FF7 Advent Children), to the point that its intended director, Tetsuya Nomura, appeared to focus more on the Kingdom Hearts franchise.

                Apparently, in the first 4 years of its intended development that lead to the release of the mainline Final Fantasy XIII, the team working on Versus XIII only managed to produce some trailers and concepts, but nothing remotely reminiscent of a playable game.

                Once the "main game" was out, though, some <i>actual</i> development was meant to start... except it didn't, as its intended engine, the infamous Crystal Tools that proved to be a hindrance for both FFXIII and FFXIV, was simply unable to support an action RPG set into an open world, forcing the team to begin the creation of a new engine (the Luminous Engine) from scratch.

                In late 2012 fans were already treating the game as vaporware when it was announced that the game will be developed for the PlayStation 4, instead of for the PlayStation 3 - a move that <i>at least</i> proved the game wasn't being cancelled <i>yet</i>.

                Behind the scenes the situation was becoming more and more complicated by the day, as the uncertainty of <i>various</i> projects was stacking up on Square Enix's finances: just to focus on the brand, FFXIII suffered from a troubled development cycle, FFXIV was suffering after its troublesome first release, FF Agito XIII had its own troubles and, in the end, was published as Type-0 for the PSP rather than being a FFXIII-related mobile game as initially envisioned.
            `)}
            <YouTubeVideo videoId="IcUSXub_ypU" align="left" caption="This comment section is pure gold"/>
            <p>The whole Square Enix situation was so chaotic that, in March 2013, Yoichi Wada resigned from his position as CEO of the company (I mean, after everything we said about the last 3 entries, you shouldn't be surprised, huh?), with its place being inherited by <a href="https://www.youtube.com/watch?v=cYUOe8yY5Ck" target="_blank" rel="noreferrer">Yosuke Matsuda</a><InlineSpoiler mask="*">He would deserve a discussion of its own,<br/>but I won't engage in it here for the foreseeable future</InlineSpoiler>, leading to some inevitable changes.</p>
            <br/>
            <p>The interesting part here is that shortly after that, at E3 2013, it was announced that the game was being rebranded as Final Fantasy XV, with Hajime Tabata (director of Crisis Core: Final Fantasy VII and Final Fantasy Type-0, the latter being the originally intended "Final Fantasy Agito XIII") being assigned as co-director of the project besides Tetsuya Nomura.</p>
            <br/>

            {splitText(`
                This was just a prelude to the <i>actual</i> power move that happened in December 2013, when Nomura was completely removed from the project giving Tabata full control - and a strict deadline of 2016 to deliver the game.

                To keep things short: during the next 3 years the game was almost remade from scratch, with characters and assets being recycled but most of the original aesthetic being scrapped: gone were the darker themes of the trailers, gone was the city landscape of Insomnia... the new game was being built on completely different premises, that <i>eventually</i> collapsed on what the original story was supposed to be.

                This because the new idea was to have FF15 to be, to quote the very splash screen of the game:`)}
            <CustomImage src={SplashText} alt="Final Fantasy XV splash screen" />
            {splitText(`
                This <i>new</i> Final Fantasy XV was radically influenced by the open world craze that was characterizing the 2010s and shaped the early chapters of the game in a somewhat unorthodox way for a Final Fantasy entry - nonetheless, this is not a problem <i>per sé</i>, as we're talking of a franchise that has always focused on experimentation.

                Issues stemmed more from the dissonance between the glimpse we, the audience, got from the trailers and the final product: we expected a dark, mature story-driven RPG and were presented a lighthearted road trip experience that, while having its merits, had to face some major criticism.

                I'll close this section by stating that the game was finally released, in an unacceptably incomplete state, on November 29, 2016 - we'll discuss the details in the next sections.

                TRIVIA: various characters - mostly feminine, but also Big Boy Ardyn - were designed by Roberto Ferrari, as discussed in <a href="https://www.akibagamers.it/26-12-2016/intervista-roberto-ferrari-character-designer-final-fantasy-xv/" target="_blank" rel="noopener noreferrer">this interview</a>.
            `)}

            <YouTubeVideo videoId="LmWbiMwxmOU" align="center" caption="Why is he so obsessed with fishing?!?"/><br/>

            <Bookmark id="FF15Mechanics">The mechanics</Bookmark>
            <p>
                Final Fantasy XV is an action RPG. Period. Its combat system, while not being deep as what we later witnessed in Final Fantasy VII Remake or Final Fantasy XVI, features real-time positioning, (automated) combos, MP-based dodging, a completely skippable magic system, parries and warping around the battlefield for both offensive and defensive purposes.
            </p>
            <CustomImage
                src={Cindy}
                alt="Cindy Aurum"
                align="right"
            >
                <i>
                    I believe this is the proper place to introduce Cindy, the local <s>fanservice tax</s> mechanic.<br/>
                </i>
            </CustomImage>
            {splitText(`

                Outside combat, the game features a huge, explorable map with a day-night cycle, a car <i>that breaks down before the game even starts</i>, fast travel, resource gathering, fishing, camping and side quests that can either be triggered in specific points of interest or by randomly encountering some starting event.

                The world, albeit initially pretty empty (the Leide region is a desert setting, after all), feels alive and populated <i>up until the point the plot moves on</i>, and the light-hearted, road-trip vibe that the early game is trying to convey is reinforced by the incessant chit-chat between the characters.

                I also feel the need to point out that the day-night cycle is not just a visual gimmick, but at night the usual fauna is replaced by daemons, Ignis will initially refuse to drive the car, and the usual banter will be replaced by our companions warning of the useless dangers Noctis is facing and, tackling the issue from a different angle, the party will not level up until they rest at a campsite (Gladio's specialty) or an inn (that will provide an experience multiplier).
            `)}

            <CustomImage
                src={CampingWithArdyn}
                alt="An evening with Ardyn"
                align="left"
            >
                <i>I've yet to find another game where the plot forces you to spend some amicable evening with your archnemesis.</i>
            </CustomImage>

            {splitText(`
                Camping will also trigger some occasional side quests and character interactions, and give Ignis his opportunity to cook some sometimes very elaborate meals that provide various buffs to the party.

                There are some things that show the age of the game though, like the occasional glitches or the need to crawl through some narrow spaces to give older hardware some much needed loading time, but the overall experience is well crafted and the graphics are still impressive - especially when you witness the various summoning animations.

                The flip side of this -something that caused some criticism back in the day- is that working with such strict deadlines while trying to deliver a visually impressive game led to some compromises, i.e. <a href="https://gamingbolt.com/final-fantasy-15-gets-new-images-of-assets-made-by-xpec-and-plusmile" target="_blank" rel="noopener noreferrer">outsourcing the production of assets to external contractors</a>.

                The <i>real</i> issues with the game, however, appear when it comes to the plot.
            `)}


            <Bookmark id="FF15Game">The game</Bookmark>
            {splitText(`
                Let's address the elephant in the room: the game we have at our disposal right now features various degrees of extra content that were not available at launch, and yet a player who wants to experience the full story needs to do his homework before even launching it.
            `)}
            <CustomImage 
                src={Father}
                alt="Our good old father Regis"
                align="right"
            >
                <i>...or you could just jump into the game</i>
            </CustomImage>
            {splitText(`
                Extra bits of background story are scattered through the Platinum Demo (delisted from stores in 2017, but you can find various playthrough videos online), a light novel called Parting Ways and a a five-episode anime series called Brotherhood: Final Fantasy XV.

                Alternatively, one could just start the game and witness various scenes from all around the story arc, leading to our father King Regis gifting Noctis his royal car (the Regalia) and wishing him well on his journey.

                Things IMMEDIATELY go awry, as said car breaks down before the player is even able to reach Hammerhead, a service station run by Cid and his <i>skimpily dressed</i> niece Cindy.

                As we witness the party pushing a broken car through the desert, while listening to <a href="https://www.youtube.com/watch?v=vv2DSmy3Tro" target="_blank" rel="noopener noreferrer">Florence and the Machine's rendition of "Stand by Me"</a>, we get a sense of how the game is fully focused on the party's internal dynamics.

                For short: Noctis is the protagonist and the other three party members are both his closest friends and his personal bodyguards escorting him to the city of Altissia where his wedding with Lunafreya is scheduled.

                The first three chapters are spent guiding players through the basic gameplay loop, and letting them explore the first, desert region of Eos, called Leide.
            `)}
            <CustomImage
                alt="A Behemoth undertaking indeed"
                src={Behemoth}
                align="left"
            >
                <i>Cinematic quests are cool, btw</i>
            </CustomImage>
            {splitText(`
                After reaching Galdin Quay in order to catch a ferry towards Altissia, the party stumbles upon Ardyn for the first time and gets stuck at the local inn, as no boat is available during <i>the war that broke out overnight when the Empire of Niflheim invaded the Kingdom of Lucis and killed the king</i>.

                ...aaaand this is when you're supposed to watch <i>Kingsglaive: Final Fantasy XV</i>, an almost two-hour long OAV detailing what happened during this time: the game will just give you some glimpses of what happened and immediately move on.

                Chapter 3 opens the world up a little, then Chapter 4 is centered around a trip following Ardyn's car (probably the weirdest part of the game) followed by the awakening of Titan (the first Astral we meet), then the party loses access to the Regalia and has to retrieve it on a stealth mission in Chapter 5 (after also receiving Ramuh's blessing)...

                After that (Chapter 6) we meet Iris -Gladio's sister- and her less memorable friends, watch Noctis go on a speed date with her, and start the repairs of the boat the party will need to reach Altissia.

                During this, we also get attacked by Aranea for the first time - she will join us in Chapter 7 while we search for the Mithril we need to repair the boat, taking Gladio's place (wanna know why he left? Sorry, you'll have to play his DLC).
            `)}
            <CustomImage
                alt="A date with Iris"
                src={Iris}
                align="right"
            >
                <i>Sometimes foreshadowing really gets out of hand</i>
            </CustomImage>
            {splitText(`
                Speeding up: in Chapter 8 the party gets back together and the boat is repaired, Chapter 9 takes place in <s>Venezia</s> (Altissia) and, if the product placement hasn't yet got under your skin (by now you should have noticed Cup Noodles, the FF14/<a href="https://www.reddit.com/r/FinalFantasy/comments/1hbm1q0/terra_wars_whats_the_deal_with_this_absolute/?tl=it" target="_blank" rel="noopener noreferrer">Terra Wars</a> collab, the Coleman camping equipment...), you will be sent to a Vivienne Westwood store to witness the bride's dress I MEAN DON'T YOU KNOW THAT BRINGS BAD LUCK?

                Shit then hits the fan and Noctis battles Leviathan (a massive cutscene fight that will become the foundation of many boss fights in FF16), then the game shifts gears from car trip to <i>train trip</i> from Chapter 10 to 13, while bad things happen to Ignis first and Prompto later (remember to pay for your DLCs).

                To be fair, Chapter 11 is probably my favourite one, but let's wrap this up: Chapter 13 ends with the end of the big travel and a plot twist/exposition dump, leading to Chapter 14 being the final confrontation and resolution of the story.

                Chapter 15 is there just for the post-game content, allowing players to unlock some extra features, visit some previously inaccessible locations, and complete additional quests.
            `)}
            <CustomImage
                alt="The flying Regalia"
                src={Fly}
                align="left"
            >
                <i>Now THAT's a convertible...</i>
            </CustomImage>
            {splitText(`
                Now, after all the trouble, this might be a good moment to play Ardyn's DLC (the last one that saw the light of day) and enjoy <a href="https://finalfantasy.fandom.com/wiki/Final_Fantasy_XV_-The_Dawn_of_the_Future-" target="_blank" rel="noopener noreferrer">Final Fantasy XV: The Dawn of the Future</a>, a novel covering the alternate ending we were supposed to enjoy by playing the other DLCs that were canceled: the ones for Aranea, Lunafreya, and Noctis himself.

                As you might have noticed, the story is pretty linear in itself AND was meant to be bigger than it ended up being, with some alternate routes (i.e. Chapter 13.2 can be played from Gladio and Ignis' perspective, the optional path in Ignis' DLC) and a less tragic ending that ended up existing only on paper.

                In conclusion, I don't care whether you're in the camp of those who consider FF15 to be a great game or on the other side, among those who are disappointed by how it underperformed given the high expectations: I consider the game itself to be a flawed but pretty good product overall.
            `)}

            <Bookmark id="FF15Cast">The cast</Bookmark>
            <CustomImage
                alt="Noctis"
                src={Noctis}
                align="left"
                maxHeight="350px"
            />
            {splitText(`
                <b>Noctis</b>, crown prince of Lucis, is the protagonist of Final Fantasy XV, and the main playable character - the only one up until patch 1.20 (that came out in December 2017, <i>a solid year after the game's initial release</i>), where the chance of switching control to other characters was implemented.

                Despite the plot being completely centered around him and the tone being somewhat swingy at times, they managed to depict different aspects of his personality throughout the game without making him feel too one-dimensional.

                He is the last heir to the Kings of Lucis, a lineage that started 2 millennia before the events of the game and featured some 113 different rulers before him.

                Now: the entire premise of the game is that he's destined to be the True King, as his whole family has been granted its powers by the Six Gods (Bahamut, Leviathan, Ifrit, Shiva, Ramuh and Titan) to stop Ardyn if he is ever released - with Ardyn freed during his timeline, this duty falls upon this poor teenager that just wanted to spend some quality time with his friends and get married.

                Unluckily for him, he just knows the second part of the whole drill, so his fun trip becomes a personal odyssey with a bittersweet ending.

                He is a <b>VERY</b> popular character for a million of reasons, ranging from the very relatable day-to-day life the game puts him through (this is maybe the less <i>Fantasy</i> game of the entire series) to how much people waited for him to appear in an actual game.
            `)}

            <CustomImage
                alt="Gladio"
                src={Gladio}
                align="right"
                maxHeight="350px"
            />
            {splitText(`
                <b>Gladio</b> is the nickname of the rough and tough member of Noctis' party, with his full name being Gladiolus Amicitia - I usually have mixed feelings about the full names of characters in the series, but OH MY GOD being Italian I find this one too cringe to be left unmentioned.

                He is big and muscular, and while he bears various scars from past battles, they're doomed to grow in number over the course of the game.

                Coming from a family with a long tradition of serving as Shields (sic) for the royal family, he represents both the party's tank in combat and the rough but dependable anchor of the group during non-combat segments.

                Other than being the bulkiest member of the group, he is in charge of camping and keeping Noctis disciplined during their travels: he will often propose camping rather than staying at inns, and there are multiple special events where he wakes Noctis up early to try pushing some healthy habits into his head, the most memorable being an early morning run in Galdin Quay, but also a fishing challenge at the Vesperpool.

                Despite being generally amicable (nomen omen), he comes off as very strict on multiple occasions, like during the encounter with Titan or when he decides to leave the party temporarily when he feels he needs some extra training to be properly up to the task (and justify a DLC...).

                His strictness becomes excessive in Chapter 10 in my opinion: while I can understand his demands for more empathy for Ignis, there's really nothing wrong in Noctis sulking after the events in Altissia and, <i>just to be very clear about it</i>, it feels inorganic to see that the writers wanted to force the gravity of the issue into the player's mind this way when they could simply have made those events playable <i>rather than being paywalled behind a DLC</i>.

                TRIVIA: despite his appearance, he is often shown reading a book during car trips. This might feel like an uninteresting bit, but I love when characters get a bit more rounded personality through little details like this.
            `)}

            <CustomImage
                alt="Ignis"
                src={Ignis}
                align="left"
                maxHeight="350px"
            />
            {splitText(`
                <b>Ignis</b> is the wise and responsible one among the members of the group.

                Chosen as a tutor figure for Noctis by King Regis himself when they were both still young boys, he acts as the voice of reason multiple times throughout the game, while also being in charge of cooking during the camping sections and driving the car when the player doesn't want to sit behind the wheel.

                A glimpse of how bossy he can be at times -in a good way, of course- is the fact that he refuses to drive at night; when the party reaches level 30, though, he will acknowledge the party's strength and lift this "curfew" for good.

                Now, I don't want to say that I find him underdeveloped as a character (as previously mentioned, this game is VERY character-centric), but I find the fact that his big moment comes in a DLC is disappointing to say the least - while Gladio's is pretty much useless and Prompto's is a bit more introspective, Ignis does actually get a meaningful arc where his sense of duty and loyalty really shine, bringing him to lose his sight out of sheer dedication to his friends and his liege.

                Players that just play the base game will just experience a time skip between the end of Chapter 9 and the beginning of Chapter 10 and discover that Ignis has gone blind.

                In fact, Chapter 10 is makes a big deal out of <i>the aftermath</i> of Ignis losing his sight and how he does want to continue his duties despite his impairment, with the game even going as far as to force the party to explore a one-off dungeon at a snail's pace to really drill into your head how big of an issue this is.

                Don't worry though - while he never gets better, he eventually adapts and continues to fulfill his duties to the very end.

                And no, you can't have him drive the Regalia while blind, from Chapter 10 onwards you will only drive the car yourself for a short segment (except when you ask Umbra to go back to the past, of course).
            `)}

            <CustomImage
                alt="Prompto"
                src={Prompto}
                align="right"
                maxHeight="350px"
            />
            {splitText(`
                <b>Prompto</b> is the Keet of the group (yes, the Genki Girl trope has a male counterpart), and kinds of reminds me of Zell from FF8.

                He's always cheerful and energetic, and serves as a counterbalance to both Gladio's and Ignis' more serious personalities.

                In fact, in stark contrast with the other two companions of the prince, Prompto was chosen to join the group by Noctis himself due to them being childhood best friends.

                During a cutscene we might witness during the game, we discover that in elementary school Prompto was a chubby, awkward kid that found the motivation to change himself by his desire to get in touch with Noctis, that attended the same class as him.

                Other than being kind of a comic relief character, he is also very fond of women (he openly fantasizes about both Cindy and Aranea) and his big role in the party is... taking photographs.

                <i>Noctis: "I swear, half your photos are selfies!"</i>
                <i>Prompto: "Hashtag 'sorry not sorry'"</i>

                Obviously, given the very nature of this game, in the endgame we discover he is, in fact, a soldier clone created in Niflheim that was smuggled to Insomnia as a child. This, of course, breaks him, but bears little to no significance in the grand scheme of the story.

                I believe this is a plot point that could have been explored better.
            `)}

            <CustomImage
                alt="Lunafreya"
                src={Luna}
                align="left"
                maxHeight="350px"
            />
            {splitText(`
                <b>Luna</b> (short for Lunafreya) is the Oracle, Noctis' fiancée, and the sister of Ravus Nox Fleuret, the underdeveloped former ruler of Tenebrae that joins the rank of Niflheim as High Commander blaming Insomnia for the death of their mother.

                She is a difficult character to comment upon, as she only pops up sporadically in cutscenes up until a single yet significant arc in Altissia.

                What we do know, from her limited screen time, is that she's the youngest Oracle to ever take up the role and that she's unanimously beloved for her compassion and her dedication towards the community.

                We also see glimpses of their shared past, which hint at how their bond developed and how they stayed in touch despite the distance and the political situation, in particular by having Umbra (her <i>magical</i> dog) act as a courier between them.

                I'll get straight to the point: I think her character falls short due to the limited and indirect screen time, but had the development process been less troublesome, she would have become the centerpiece of a second, more benign route that would bring the story to a less bitter conclusion.

                Said route, though, ended up being limited to the canceled DLC that was then re-adapted to be <a href="https://finalfantasy.fandom.com/wiki/Final_Fantasy_XV_-The_Dawn_of_the_Future-" target="_blank" rel="noopener noreferrer">the aforementioned short story</a>, leaving us a character that never fully reaches her potential.

                TRIVIA: before Versus XIII was rebranded as Final Fantasy XV, Luna's character was meant to be significantly different; when Tabata took over as director and started reworking the script, her character and role ended up being altered so much that the team decided to rename her to Lunafreya; her original iteration was named Stella.
            `)}

            <CustomImage
                alt="Aranea"
                src={Aranea}
                align="right"
                maxHeight="350px"
            />
            {splitText(`
                <b>Aranea</b> should probably be considered a minor character in the story, but I decided to add her to this list anyway, since she joins the party every now and then and is a surprisingly popular character among fans.

                Other than being very cute, she's a former mercenary, high-ranking dragoon officer for the Niflheim Empire, despite not being really fond of the ways of the Empire itself.

                The first time we encounter her is at the end of Chapter 6 and she is an actual boss fight, but after that, despite her allegiance, she only acts as an ally to the group, going as far as taking part in combat during random encounters in the overworld, but also giving support to the group (along with her subordinates Biggs and Wedge) during their train journey towards Gralea, the capital of the Niflheim Empire.

                As previously mentioned, she was meant to have her own DLC as part of a second route that should have led to a different outcome for the story, but was canceled.

                After the events of Chapter 13, she leads her own army to fend off the armies of daemons that haunt the sunless lands, becoming a champion of the people despite the fearsome reputation she had built while in the ranks of the Niflheim Empire.
            `)}

            <CustomImage
                alt="Ardyn"
                src={Ardyn}
                align="left"
                maxHeight="350px"
            />
            {splitText(`
                <b>Ardyn</b> is the main antagonist of the story, a cunning and manipulative figure who orchestrates much of the conflict from behind the scenes.

                He is probably the best villain in the game since the Golden Era of Final Fantasy, and mixes elements from various classic Final Fantasy antagonists, with the main source of inspiration being Kefka from FF6.

                His first appearance in the game is an unprompted encounter in Galdin Quay, where he sets the tone for his enigmatic nature and eerie presence, just a few hours before the party discovers of the invasion of Insomnia and the subsequent death of King Regis (that also allowed the Empire to take control of the Crystal).

                He comes back later guiding Noctis towards Titan, giving the Regalia back to the party after the Empire gets its hands on it, helping the party retrieve the mythril required to reach Altissia, <i>solving forever the issue of marriage for Noctis</i>, etc.

                His presence is constant and gets progressively more menacing as the story unfolds (especially when he disguises himself as Prompto during the train section to better mess with Noctis' psyche), up to the point where he guides our protagonist astray from the rest of the party to the Crystal, in order to let him fulfill his destiny.

                <b>Obviously</b>, if you want to really know his full story, you will need to pay for his own DLC - let's just say he is basically an ancestor of Noctis himself, that was once on the good side (originally he was a healer), then saved humanity by absorbing the Starscourge (what is a Starscourge? think of Final Fantasy 7 Advent Children's Geostigma) becoming immortal in the process, then got sealed into a cave until pretty much yesteryear.

                Yeah, that sounds <i>annoying</i>.

                All in all, he's top tier for style, behavior, and his lingering omnipresence that makes him menacing... but if you really think about it, you have to admit that his plan is just a little bit too deranged to make sense.

                Still: 10/10.
            `)}

            <Bookmark id="FF15Cards">The cards</Bookmark>
            {splitText(`
                For obvious reasons, we're going to start with the main character, as usual.

                <a href="https://gatherer.wizards.com/FIN/en-us/235/noctis-prince-of-lucis" target="_blank" rel="noreferrer">Noctis, Prince of Lucis</a> is a is a pretty straightforward Esper (white-blue-black) commander that synergizes with artifacts and graveyards - just build a shell with <a href="https://gatherer.wizards.com/HOU/en-us/22/solemnity" target="_blank" rel="noreferrer">Solemnity</a> and <a href="https://gatherer.wizards.com/MH3/en-us/212/vexing-bauble" target="_blank" rel="noreferrer">Vexing Bauble</a> to get around the finality counter mechanic, then stick an <a href="https://gatherer.wizards.com/KLD/en-us/192/aetherflux-reservoir" target="_blank" rel="noreferrer">Aetherflux Reservoir</a> on the board and go <b>craaaaazy</b> with <a href="https://gatherer.wizards.com/DK/en-us/0/tormods-crypt" target="_blank" rel="noreferrer">Tormod's Crypt</a>, <a href="https://gatherer.wizards.com/CSP/en-us/138/mishras-bauble" target="_blank" rel="noreferrer">Mishra's Bauble</a> or whatever alternative you find.
                
                But Noctis also features a Through the Ages reprint in the form of <a href="https://gatherer.wizards.com/FCA/en-us/23/kenrith-the-returned-king" target="_blank" rel="noreferrer">Noctis Lucis Caelum</a>, one of the most popular 5c commanders <i>up to the printing of <a href="https://gatherer.wizards.com/FIN/en-us/245/terra-magical-adept" target="_blank" rel="noreferrer">Terra</a> in this very set</i>.

                The rest of the party is comprised of <a href="https://gatherer.wizards.com/FIN/en-us/224/gladiolus-amicitia" target="_blank" rel="noreferrer">Gladiolus Amicitia</a>, <a href="https://gatherer.wizards.com/FIN/en-us/227/ignis-scientia" target="_blank" rel="noreferrer">Ignis Scientia</a> and <a href="https://gatherer.wizards.com/FIN/en-us/148/prompto-argentum" target="_blank" rel="noreferrer">Prompto Argentum</a>, all depicted in some uncommon cards with a varying degree of effectiveness.
            `)}
            <CustomImage
                alt="A short pit stop for the Regalia"
                src={Regalia}
                align="right"
                maxHeight="350px"
            >
                <p><i>Fun fact: the Regalia will also need refueling and maintenance</i></p>
            </CustomImage>
                <p><a href="https://gatherer.wizards.com/FIN/en-us/267/the-regalia" target="_blank" rel="noreferrer">The Regalia</a> might probably qualify as part of the main cast as well, and its card is a very popular ramp spell in casual Commander as well.
                This card is so important that it also gets an additional rare card depicting it: <a href="https://gatherer.wizards.com/FIN/en-us/20/from-father-to-son" target="_blank" rel="noreferrer">From Father to Son</a>, a tutor <i>for vehicles</i>, which can be good in your <a href="https://gatherer.wizards.com/WAR/en-us/24/parhelion-ii" target="_blank" rel="noreferrer">Parhelion II</a> deck, I guess...?</p>
                <br/>

                <p>Speaking of inheritance, <a href="https://gatherer.wizards.com/FIN/en-us/269/ring-of-the-lucii" target="_blank" rel="noreferrer">Ring of the Lucii</a> is a good ramp card in limited that doubles as <a href="https://gatherer.wizards.com/2U/en-us/0/icy-manipulator" target="_blank" rel="noreferrer">Icy Manipulator</a><InlineSpoiler mask='*'>Yes, I deliberately chose the shout-out to that famous self-portrait from Escher</InlineSpoiler> with a downside.</p>
            {splitText(`
                A bit underwhelming for an ancient, powerful artifact that doubles as <b>game breaking weapon</b>...

                Obligatory <a href="https://gatherer.wizards.com/FIN/en-us/419/cid-timeless-artificer" target="_blank" rel="noreferrer">Cid, Timeless Artificer</a> mention: the first thing we have to do after the beginning of the game is to reach his gas station; I'm happy they ignored his fan-servicey daughter, let's just move on.

                <a href="https://gatherer.wizards.com/FIN/en-us/89/ardyn-the-usurper" target="_blank" rel="noreferrer">Ardyn, the Usurper</a> is a proper villain, the best in a while I dare say, and this card is very powerful on paper, but its steep mana cost is a problem; also, being the cool villain that he is, he deserved a Through the Ages reprint in the form of <a href="https://gatherer.wizards.com/FCA/en-us/37/varragoth-bloodsky-sire" target="_blank" rel="noreferrer">Ardyn Izunia</a>.

                Summons:
                <a href="https://gatherer.wizards.com/FIN/en-us/204/summon-titan" target="_blank" rel="noreferrer">Summon: Titan</a> is the first summon the player gets, and as pretty much every other summon cards it's not constructed playable but interesting in Commander; ironically, its Through the Ages reprint, on the other hand <a href="https://gatherer.wizards.com/FCA/en-us/48/primeval-titan" target="_blank" rel="noreferrer">Astral Titan</a>, is an iconic card that spawned a whole deck archetype in Modern (just google "Amulet Titan"), but it's <b>banned</b> in Commander.
                <a href="https://gatherer.wizards.com/FIN/en-us/77/summon-leviathan" target="_blank" rel="noreferrer">Summon: Leviathan</a> is a very strong card in limited, but I don't know how much play it sees outside of that - I want to point out that Leviathan's in-game appearance, this time, is a MAJOR plot point, but also the moment when I really felt like the game was <i>losing steam</i>, as I could really get behind the spectacle angle they were going for, but the whole boss fight was just a big quick-time event.

                Speaking of things that made me angry from this game, I guess WotC couldn't pass the opportunity to rub some extra salt in my wounds by printing this <a href="https://gatherer.wizards.com/FIN/en-us/259/instant-ramen" target="_blank" rel="noreferrer">Instant Ramen</a>, even if I have to recognize the <i>memetic value</i> of the side quest it's referencing.
            `)}

                <CustomImage
                    alt="Fishing"
                    src={Fishing}
                    align="right"
                    maxHeight="350px"
                >
                    <p><i>I expected fishing to be somewhat more relaxing...</i></p>
                </CustomImage>

            {splitText(`
                And, speaking of side quests, let's also discuss <a href="https://gatherer.wizards.com/FIN/en-us/31/sidequest-catch-a-fish" target="_blank" rel="noreferrer">Sidequest: Catch a Fish</a>: I'm not a fan of that minigame and the card is not even that good, but it's pretty on point, flavour-wise.

                For the locations section, we have just <a href="https://gatherer.wizards.com/FIN/en-us/282/insomnia-crown-city" target="_blank" rel="noreferrer">Insomnia, Crown City</a>, a place that you can witness in all its splendor in the <i>companion anime</i>.
                I sure do love FFXV.

                A quick mention to the monsters tied to this game as well:
                The <a href="https://gatherer.wizards.com/FIN/en-us/25/magitek-infantry" target="_blank" rel="noreferrer">Magitek Infantry</a>, while having a name that reminds of the imperial special forces from FF6, is a very specific enemy from this game, aka random soldiers from Niflheim that dropship out of nowhere at random times while in the open - they are represented in this random common.
                
                The <a href="https://gatherer.wizards.com/FIN/en-us/187/gigantoad" target="_blank" rel="noreferrer">Gigantoad</a>, the <a href="https://gatherer.wizards.com/FIN/en-us/260/iron-giant" target="_blank" rel="noreferrer">Iron Giant</a> and the <a href="https://gatherer.wizards.com/FIN/en-us/106/malboro" target="_blank" rel="noreferrer">Malboro</a>, on the other hand, are recurrent enemies from the series that get tagged for this entry, I believe, just to balance the lack of other more flavourful cards.
                They're all unpowered common cards, with only the last one having some vague potential of seeing play in Pauper, but I wouldn't bet on it.

                <a href="https://gatherer.wizards.com/FIN/en-us/172/ancient-adamantoise" target="_blank" rel="noreferrer">Ancient Adamantoise</a> is a more interesting entry, as it's representing the big, optional boss of the game - the card is pretty underwhelming, though.

                As a last entry, the final Through the Ages card for this game: <a href="https://gatherer.wizards.com/FCA/en-us/21/akromas-will" target="_blank" rel="noreferrer">Blessing of the Oracle</a>, with the titular Oracle being Lunafreya, the soon-to-be wife of Noctis and the girl depicted in the logo.
            `)}
        </>
    )
}

export default FF15;