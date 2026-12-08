import { splitText } from '../../components/common/textFunctions';
import { Link } from 'react-router-dom';

import YouTubeVideo from '../../components/posts/youtubeVideo';

// import CustomImage from "../../components/posts/customImage";

// import FinalShowdown from '../../images/post-0069/final-showdown.jpg';
// import FFCollectors from '../../images/post-0069/ff-collectors.jpg';

const post = {
    title: "The End of an Era",
    date: new Date("2026-12-08"),
    smartContent: (
        <>
            <YouTubeVideo videoId="98wXIjkO4i0" align="right" caption=""/>
            <p>It is done.</p>
            <br/>
            <p>In spring 2025, Wizards of the Coast released the Final Fantasy set for Magic: The Gathering, hooking me in once again and prompting me to write <Link reloadDocument to="/posts/63">that infamous post</Link> on the cards they designed.</p>
            {splitText(`
                We're talking about a journey that lasted 514 days, almost a year and a half - something I didn't plan to last so long, transformed into a whole revisitation of my relationship with the whole franchise.

                I ended up replaying many games I had left behind for good, sometimes remembering why I loved them in the first place, sometimes realizing that I was too harsh in my previous judgments.

                Now that it's over I do feel relieved, but at the same time I wonder what I should do next.

                As previously mentioned I've started playing The Binding of Isaac again, but I working towards that platinum feels like a chore, and while I sometimes find some pockets of brilliance that let me get some achievements in a row, we're talking being at 89.5% completion when my oldest achievement is dated back to February 2014.

                Changing topic: in the next weeks I'm MAYBE going to share some thoughts on the impact of GTA VI and my thoughts on the Game Awards 2026, but please avoid holding your breath for them.

                Sadly, this website has outlived its intended purpose and I can't guarantee I won't take it down in the near future.
            `)}
        </>
    ),
    signature: `Romeo`
};

export default post;
