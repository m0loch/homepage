import { splitText } from '../../components/common/textFunctions';

// import { Link } from 'react-router-dom';
// import YouTubeVideo from '../../components/posts/youtubeVideo';
// import CustomImage from "../../components/posts/customImage";

// import FinalShowdown from '../../images/post-0069/final-showdown.jpg';
// import FFCollectors from '../../images/post-0069/ff-collectors.jpg';

const post = {
    title: "Mandatory update",
    date: new Date("2026-11-28"),
    smartContent: (
        <>
            {splitText(`
                If you're wondering: yes, I'm still alive - and I've also ended my FF15 rerun <i>some weeks ago</i>, I just never found the energies to finalize that post.

                There are just a few things going on that deflected my attention from this blog, mainly work-related matters.

                On the personal side, the idea of starting to play The Binding of Isaac again has been <i>problematic</i>, as the game is still fun but requires a level of focus that's aggressively demanding in a time schedule like mine.

                "Why post now?" one might ask.

                Well, I've just had a week off from work which I <i>productively</i> used to play Final Fantasy Resonance and just earned my PS5 platinum trophy and, I know this will sound cheesy, I feel like a little part of me is back to life.
                
                In the meantime, as EVERYBODY ON THIS GLOBE SHOULD HAVE NOTICED, GTA VI has been released and, while I'm going to keep away from it with all my might, it sparked some interesting side effects I will share here one day, <i>hopefully</i>.
            `)}
        </>
    ),
    signature: `Have fun!
    Romeo`
};

export default post;
