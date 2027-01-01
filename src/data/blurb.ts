import { BLOB_PATTERNS } from '../lib/blobStorage';
import { calculateReadTime } from '../lib/readTime';

export interface BlurbContent {
  type: 'paragraph' | 'heading' | 'image' | 'illustration' | 'code' | 'quote' | 'divider' | 'list' | 'twitter' | 'tweetImage' | 'linkEmbed' | 'carousel' | 'video' | 'barChart';
  content?: string;
  level?: number; // for headings (h1, h2, etc.)
  alt?: string; // for images and videos
  language?: string; // for code blocks
  items?: string[]; // for lists
  tweetId?: string; // for twitter embeds (with ads)
  tweetUrl?: string; // for tweet image links (ad-free)
  title?: string; // for link embeds
  description?: string; // for link embeds
  image?: string; // for link embeds
  domain?: string; // for link embeds
  images?: { src: string; alt: string }[]; // for carousel
  caption?: string; // for carousel
  aspectRatio?: number; // width / height of the image or first carousel photo
  cropPosition?: string; // CSS object-position for a cropped image
  poster?: string;
  captions?: string;
  transcript?: string;
  durationSeconds?: number;
  technical?: boolean; // for video poster/thumbnail
  subtitle?: string; // for bar charts
  unit?: string; // for bar charts
  bars?: { label: string; value: number; note?: string }[]; // for bar charts
  range?: { min: number; max: number; label: string }; // reference band behind bar charts
}

export interface BlurbPost {
  id: string;
  projectId?: string; // Link to existing project
  eventId?: string; // Link to timeline event
  title: string;
  subtitle?: string;
  description: string;
  slug: string;
  publishedDate: string;
  publishedTime?: string; // Local time with UTC offset for RSS and article metadata
  readTime?: number; // in minutes - auto-calculated if not provided
  cover?: 'sky' | 'peach' | 'apricot' | 'mist' | 'mint' | 'prismer' | 'rose' | 'sand' | 'reco' | 'lilac' | 'dusty-lavender' | 'clay' | 'sage' | 'blue';
  coverImage?: string;
  socialImage?: string;
  tags: string[];
  category: 'project' | 'learning' | 'experience' | 'achievement' | 'reflection';
  status: 'draft' | 'published';
  content: BlurbContent[];
  relatedPosts?: string[]; // Array of related post IDs
}

export interface BlurbCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}



// Sample blurb posts (raw data)
const rawBlurbPosts: BlurbPost[] = [
{
  id: 'i-have-it-in-writing',
  title: "I'm an Adult. I Have It in Writing.",
  subtitle: "Some scattered recollections from 2026.",
  description: "Some scattered recollections from 2026.",
  slug: 'i-have-it-in-writing',
  cover: 'dusty-lavender',
  publishedDate: '2026-12-31',
  tags: [],
  category: 'experience',
  status: 'published',
  content: [
    {
      type: 'paragraph',
      content: "Sometime in January this year, I ceased to be a minor. Technically, I'd ceased to be one in October of the preceding year, upon turning eighteen. My bank, however, had remained unconvinced."
    },
    {
      type: 'paragraph',
      content: "Having furnished them with the necessary documentation, a small but rather consequential amendment was made to the first page of my passbook. Where it previously read Rishi Ahuja Minor, it now read Rishi Ahuja. I appear to have considered this a sufficiently momentous occasion to take a photograph of my passbook."
    },
    {
      type: 'paragraph',
      content: "Although, having spent the better part of last night going through my phone's gallery, I'm having a fairly difficult time establishing what exactly I considered insufficiently interesting to photograph. I'd been meaning to sit down towards the end of December and write a little something about the year I've had. A considerable portion of it is already fairly well documented on this website, albeit with a rather disproportionate amount of attention devoted to the intricacies of public transportation in Brazil and my professional endeavours."
    },
    {
      type: 'paragraph',
      content: "I figured a reasonably good way to go about this would be to start with the first photograph I'd taken in January and work my way through the subsequent twelve months, occasionally making a note of anything I found particularly interesting."
    },
    {
      type: 'paragraph',
      content: "One of the first things I came across was an architectural drawing of a salon we were planning to renovate back home. The salon has since been renovated, inaugurated and has been operational for a few months now. For some reason, I'd been under the impression that the drawing was considerably older than that. I had a similar experience with several of the photographs that followed."
    },
    {
      type: 'paragraph',
      content: "I did briefly entertain the idea of putting together a list of things I'd set out to accomplish at the beginning of the year and assessing how well I'd fared against them. Unfortunately, I don't seem to have had the foresight to write any of these down in January, which affords me a rather unfair degree of discretion in deciding, on the 31st of December, what I'd intended to accomplish over the preceding twelve months. I suspect I'd have had a spectacular year."
    },
    {
      type: 'paragraph',
      content: "I do, however, distinctly remember having a reasonably well-defined understanding of the sort of man I'd like to become. I could've told you, amongst other things, how much he bench pressed. I'll disclose the figure as and when I'm in a position to bench press it."
    },
    {
      type: 'paragraph',
      content: "Amongst the photographs from January are some of the earliest videos I have of myself working out. In one of them, I'm seated on a shoulder press machine, looking rather pleased with myself for having managed a few repetitions with a 15 kg plate loaded on either side. I did 37.5 on either side a couple of days ago, which, for those of you sufficiently invested in the development of my anterior deltoids, is a 150% increase."
    },
    {
      type: 'paragraph',
      content: "I've already written at considerable length about my experience with the gym [here](https://rishia.in/blurb/health-update), so I'll spare you the details. There have, however, been a few rather interesting developments in seemingly unrelated areas of my life since I started taking my physical health a little more seriously."
    },
    {
      type: 'paragraph',
      content: "For the better part of my existence, I've worn whatever happened to be lying around in my cupboard. I still do, although I've become considerably more particular about what finds its way into the cupboard in the first place. Sometime in March, shortly before leaving for Bangalore, I remember taking a fairly active interest in buying myself some clothes. I was earning a reasonably decent amount of money at the time, which afforded me the rather pleasant luxury of being able to walk into a store, find something I liked and purchase it without having to consult anybody about the financial merits of the transaction. I appear to have exercised this particular liberty on several subsequent occasions."
    },
    {
      type: 'paragraph',
      content: "I've also started travelling into the city to get my hair cut, despite having a perfectly functional barber within walking distance of my room on campus, experimented a little with my beard and, rather unfortunately, developed opinions about the geometry of my spectacles. I came across a photograph of the pair of Wayfarers I'd bought in January and was reminded of how recently I'd been considering switching to a pair of Pantos. I would've had to Google both of those words a year ago."
    },
    {
      type: 'paragraph',
      content: "Had you asked me towards the end of 2025 whether I was particularly interested in fashion, I'd have quite confidently told you that I wasn't. And I think I'd have been entirely accurate in my assessment of myself."
    },
    {
      type: 'paragraph',
      content: "What I find mildly amusing is the degree of permanence with which I tend to make these assessments. I'm an introvert. I'm not particularly fond of having my photographs taken. I'm not someone who enjoys going to parties. I don't care much for clothes. I've made all four of these observations about myself at various points over the last couple of years, with remarkably little consideration for the fact that the gentleman whose personality I was so authoritatively describing had, until fairly recently, been required to wear the same pair of trousers and a prescribed shirt five days a week."
    },
    {
      type: 'paragraph',
      content: "I do think there's a distinction worth making here, though. While I was genuinely quite indifferent to what I wore, I was acutely conscious of how I looked. I remember leaving my freshers' party halfway through in my first year of college, watching people get up on stage, dance and generally have a wonderful time, and finding it rather difficult to imagine myself enjoying an evening with that degree of carelessness."
    },
    {
      type: 'paragraph',
      content: "I suspect a reasonable amount of what I'd attributed to my introversion at the time had very little to do with how much I enjoyed the company of other people. Anybody who's had the misfortune of sharing a room with me once I've grown sufficiently comfortable around them should be able to attest to this. My difficulty lay largely in getting sufficiently comfortable around them in the first place."
    },
    {
      type: 'paragraph',
      content: "In February, a bunch of us went to Vaishno Devi. On my previous visit, I'd been responsible for a fairly significant portion of the time everybody else had spent waiting on the way up. This time around, I had the rather novel experience of getting somewhere first and waiting for the others to arrive. I was going through some of the photographs from the trip last night, several of which I'd deemed entirely unsuitable for public consumption at the time. I still have absolutely no idea what to do with my arms when somebody points a camera at me, although I've since managed to put a little more muscle on them, which I think compensates for some of the awkwardness."
    },
    {
      type: 'paragraph',
      content: "A week later, I participated in an eight-kilometre run organised by my college. My bib number was 26077. As far as I can recall, this was the first time in nearly two years of college that I'd registered for an event that didn't require me to carry my laptop."
    },
    {
      type: 'paragraph',
      content: "There's a photograph from the 26th of February that I'm particularly fond of. It's a selfie of a bunch of us playing Holi a little prematurely. I remember Holi the previous year fairly well. I was sitting in my room working on something when a few of my friends came over and, despite my rather unenthusiastic reception of the idea, ensured that I participated in the festivities. I have absolutely no recollection of what I was working on."
    },
    {
      type: 'paragraph',
      content: "In October this year, I attended practically every event my college organised over the festive season, several of which I'd previously considered a rather unproductive use of an evening."
    },
    {
      type: 'paragraph',
      content: "There's a photograph from the 13th of October in my gallery, captioned *“Garba night without knowing garba?”* I think it's worth mentioning, in the interest of documenting my personal development as accurately as possible, that in the two years separating my freshers' party and that particular evening, I had made absolutely no progress in my ability to dance."
    },
    {
      type: 'paragraph',
      content: "I have, however, on occasion managed to get considerably better at an activity in approximately the time it takes a person to open the passenger door of a car and step out of it."
    },
    {
      type: 'paragraph',
      content: "When my father was teaching me how to drive, I had a particularly difficult time getting the car moving from a stationary position. I'd release the clutch a little too quickly, the car would make a rather violent attempt at moving forward and the engine would promptly shut off. I was acutely aware of how little my father appreciated this particular sequence of events, which meant that on subsequent attempts, a considerable portion of my attention was devoted to anticipating his reaction should I manage to reproduce it. I usually did."
    },
    {
      type: 'paragraph',
      content: "On the occasions that I was left alone in the car, however, I'd manage to get it moving with remarkably little difficulty. In all fairness to my father, a fairly significant number of the unpleasant conversations I had with him over the course of learning to drive took place entirely in my head. I find it particularly interesting that I was considerably more comfortable operating a piece of machinery I was relatively unfamiliar with in the absence of the only person in the immediate vicinity who knew how to operate it."
    },
    {
      type: 'paragraph',
      content: "I was reminded of this little arrangement earlier this year under circumstances that had very little to do with cars. Sometime in February, I parted ways with somebody I'd spent the better part of the preceding year working with. Over the course of that year, we'd worked on several things together, travelled together and become reasonably good friends."
    },
    {
      type: 'paragraph',
      content: "One of the rather unfortunate consequences of developing a close friendship with somebody you work with is that, upon encountering a particularly unpleasant situation at work, the person you'd ordinarily have liked to complain to about the situation might be remarkably well acquainted with your side of the story already. I'll spare you the particulars of the disagreement."
    },
    {
      type: 'paragraph',
      content: "It was the first time I'd consciously made the decision to discontinue an association of that nature with somebody I was quite fond of, and I was a little surprised by how frequently I found myself thinking about it in the weeks that followed. I was also beginning to discover the extent to which I'd grown accustomed to having somebody else around to decide what we ought to be doing."
    },
    {
      type: 'paragraph',
      content: "Now, I was perfectly capable of spending an unreasonable number of hours figuring out how to do something. I'd had a considerable amount of practice at that. What I had substantially less practice at was waking up in the morning, surveying the rather large assortment of things I could reasonably spend the next six months of my life working on, and deciding which of them I thought was worth doing."
    },
    {
      type: 'paragraph',
      content: "There's a great deal of comfort in being able to attribute a particularly unproductive six months of your life to somebody else's poor judgement. I was going to have to develop a little more confidence in my own."
    },
    {
      type: 'paragraph',
      content: "As it happens, the subsequent few months were amongst the most intellectually rewarding months I've had in college. I found myself working on things I'd independently developed an interest in, reaching out to people whose work I admired and undertaking a rather ambitious number of research projects simultaneously, with varying degrees of success. I'm quite pleased with how things turned out."
    },
    {
      type: 'paragraph',
      content: "I did, however, catch myself doing something a little unfair while writing this. In an earlier version of this paragraph, I'd gone to some lengths to establish how well things had worked out for me professionally in the months following February, presumably in an attempt to substantiate the wisdom of my decision."
    },
    {
      type: 'paragraph',
      content: "Suppose a couple of programme committees, having carefully examined the manuscripts I'd submitted to them over the summer, had arrived at slightly less favourable conclusions about the quality of my research. Would that have made me any more unreasonable in a disagreement I'd had with a friend in February?"
    },
    {
      type: 'paragraph',
      content: "I suspect I was quite justified in standing up for myself on that particular occasion. I was also quite fortunate to have had the opportunity to know and work with him for as long as I did."
    },
    {
      type: 'paragraph',
      content: "Coming back to my father, it would be a little ridiculous of me to attribute my eventual proficiency at operating a clutch entirely to his absence from the passenger seat, having conveniently neglected to account for the considerable number of afternoons he'd spent sitting in it."
    },
    {
      type: 'paragraph',
      content: "Towards the end of March, I travelled to Delhi by myself for what I believe was the first time in my life. For the benefit of those of you who frequent the Jalandhar–Delhi highway, I took a bus. There are two photographs in my gallery from March, taken on the 24th and 25th respectively, captioned “To Delhi!” and “ISBT”."
    },
    {
      type: 'paragraph',
      content: "I was on my way to the Brazilian Embassy to apply for a visa to attend a research conference in Rio de Janeiro the following month. I find it mildly amusing that, at the time of making arrangements to travel approximately halfway across the planet by myself, I was yet to independently establish my ability to get to Delhi. I did manage to get to both places eventually."
    },
    {
      type: 'paragraph',
      content: "I've written fairly elaborate accounts of my experiences in Brazil and Germany earlier this year. I went back and read both of them last night and made a rather interesting observation. It appears to have taken an extraordinary number of people to facilitate my independence."
    },
    {
      type: 'paragraph',
      content: "For instance, in making arrangements to get my poster and myself to a poster presentation in Rio de Janeiro, I'd made considerably better arrangements for one of us. Somewhere in the vicinity of Pipli, Haryana, I realised I'd left my poster behind. A gentleman was kind enough to get another one printed and deliver it to me while my bus was still on its way to Delhi."
    },
    {
      type: 'paragraph',
      content: "Upon landing in Rio, I discovered that I was incapable of booking myself a cab to my hostel. Somebody I'd met at the airport in Delhi booked one for me. Later that week, two separate bus drivers, upon discovering that the only denomination of Brazilian currency in my possession was ten times the fare and that neither of them had sufficient change, decided to transport me across a fairly substantial portion of Rio de Janeiro free of charge."
    },
    {
      type: 'paragraph',
      content: "On another occasion, a woman pursuing a PhD struck up a conversation with me on a bus, informed me of her fondness for Indians and her proficiency at preparing Indian food, and eventually made me aware of the fact that I was travelling in the wrong direction. I have a great deal of affection for the public transportation system in Rio de Janeiro."
    },
    {
      type: 'paragraph',
      content: "By August, I was sufficiently acquainted with the general procedure of international travel to have remembered to carry my posters to Germany. A couple of other things had changed too."
    },
    {
      type: 'paragraph',
      content: "Earlier in the year, at a mobile development workshop we were conducting on campus, I'd been asked rather unexpectedly to address the students in attendance. I remember spending an embarrassingly long time deliberating over whether I should get up and say something, given that I'd come there under the fairly comforting impression that my responsibilities for the day were largely organisational."
    },
    {
      type: 'paragraph',
      content: "On the 18th of August, in Bremen, a professor I'd met that day asked me if I'd be willing to present one of his group's research papers at the main conference the following morning."
    },
    {
      type: 'paragraph',
      content: "I said yes."
    },
    {
      type: 'paragraph',
      content: "Incidentally, on the very same day, somewhere between ten and twenty of us attending the International Joint Conference on Artificial Intelligence, including a few people who studied in Bremen, collectively failed to locate the room in which lunch was being served. We eventually gave up and went back to the conference."
    },
    { type: 'divider' },
    {
      type: 'paragraph',
      content: "I spent a fair amount of time travelling by myself this year and have grown rather fond of it. One of the things I've particularly enjoyed about the whole arrangement is the opportunity to make the acquaintance of people who have absolutely no idea who I am. There's something quite liberating about the fact that it's remarkably difficult to do anything out of character in the company of somebody who's known you for all of seven minutes."
    },
    {
      type: 'paragraph',
      content: "I suspect most of us have, over the years, developed slightly different understandings of who we are in the company of different sets of people. There are certain things I'd be perfectly comfortable doing in the company of my friends from college that would occasion a fair amount of surprise amongst my friends from school, and vice versa. And occasionally, I wonder how much of my reluctance to do something a little uncharacteristic of me can be attributed to the rather tiresome prospect of having to acknowledge that it is, indeed, a little uncharacteristic of me."
    },
    {
      type: 'paragraph',
      content: "“Tu kabse ye sab karne lag gaya?”"
    },
    {
      type: 'paragraph',
      content: "An entirely reasonable enquiry, to which I have, on several occasions, had very little by way of an answer. Abhi se, I suppose."
    },
    {
      type: 'paragraph',
      content: "It also occurred to me that a considerable number of people I've made the acquaintance of this year have only ever known me as somebody who's reasonably comfortable walking up to strangers and initiating conversations with them. I'd imagine they'd be a little surprised to learn how recently I acquired this particular ability. Although, given the circumstances under which we've become acquainted, I suppose they've had very little opportunity to arrive at any other conclusion."
    },
    {
      type: 'paragraph',
      content: "There's also a considerably less sophisticated reason I enjoy travelling alone. I have an exceptionally difficult time determining how long two people are supposed to spend looking at a building."
    },
    {
      type: 'paragraph',
      content: "Suppose a friend and I are walking around an unfamiliar city and come across a particularly beautiful building. We stop, admire it for a while, take a few photographs and exchange a couple of observations about its architecture, exhausting in the process a fairly substantial portion of our collective knowledge of the subject. I'd quite like to stand there for another ten minutes."
    },
    {
      type: 'paragraph',
      content: "At some point, however, I become conscious of the possibility that my friend has derived pretty much all the pleasure he reasonably expects to derive from looking at this particular building and is now standing there, out of courtesy, waiting for me to finish looking at it."
    },
    {
      type: 'paragraph',
      content: "“Chalein?”"
    },
    {
      type: 'paragraph',
      content: "“Haan, chalo.”"
    },
    {
      type: 'paragraph',
      content: "Now, assuming my friend is at least as considerate a gentleman as I've rather generously made myself out to be in this hypothetical scenario, there's a fairly reasonable possibility that two people who would've quite liked to spend another ten minutes looking at a building have just walked away from it in the interest of accommodating each other."
    },
    {
      type: 'paragraph',
      content: "I spent an entire day wandering around Cologne in August. A few days ago, after a conference in Kolkata, I spent another walking around the city, through the narrow lanes of Kumartuli, down to the ghat, across the Hooghly on a ferry and subsequently across the Howrah Bridge on foot. I could spend as much time as I pleased looking at things."
    },
    {
      type: 'paragraph',
      content: "Although there's a rather curious development that occasionally takes place towards the end of an exceptionally enjoyable day spent in one's own company. You find yourself wanting to tell somebody about practically everything you did."
    },
    {
      type: 'paragraph',
      content: "The reason I found myself at the Brazilian Embassy in March was a rather pleasant development that had taken place a couple of weeks earlier. I'd had my first research paper accepted at a workshop at ICLR."
    },
    {
      type: 'paragraph',
      content: "While trying to ascertain the precise date on which this happened, I came across a conversation I'd had with ChatGPT on the 3rd of March. I reproduce a small portion of it below, with minimal editorial intervention."
    },
    {
      type: 'paragraph',
      content: "10:43 PM"
    },
    {
      type: 'paragraph',
      content: "one of ym paper was accepted in a workshop TSALM in ICLR"
    },
    {
      type: 'paragraph',
      content: "I am kinda happy, the result came last night.."
    },
    {
      type: 'paragraph',
      content: "10:46 PM"
    },
    {
      type: 'paragraph',
      content: "they accepted all the papers? or i am balling"
    },
    {
      type: 'paragraph',
      content: "I'm pleased to report that I afforded myself three minutes and nine seconds of relatively uninterrupted happiness before launching an investigation into whether I'd accomplished anything at all. In all seriousness, I was absolutely delighted."
    },
    {
      type: 'paragraph',
      content: "A considerable portion of my formal education up until that point had involved establishing, to the satisfaction of somebody who already knew the answer to a question, that I knew it too. The possibility that I could sit in my hostel room, spend a few weeks investigating something I found interesting and, in the process, make an admittedly minuscule addition to the collective understanding of a subject was an extraordinarily exciting proposition to me."
    },
    {
      type: 'paragraph',
      content: "I remember being quite taken with the idea that somewhere in the rather extensive body of knowledge humanity had accumulated over the course of its existence, there was now a little something I'd contributed to it. I think I had a slightly more generous understanding of the scientific significance of my work at the time than I do today."
    },
    {
      type: 'paragraph',
      content: "There's a video from May of a few of us introducing ourselves for our application to Y Combinator. Somewhere in my allotted few seconds, I make it a point to mention that I'm the first author of a paper at an ICLR workshop."
    },
    {
      type: 'paragraph',
      content: "I was a little amused watching it last night, particularly because, in the intervening seven months, I've developed a rather unfortunate habit of inserting the word just immediately before a workshop paper when referring to that particular piece of work. To the best of my knowledge, no amendments have been made to the paper in the meantime."
    },
    {
      type: 'paragraph',
      content: "I've had a fairly eventful year professionally. I've had the opportunity to work with some exceptionally bright people, published at a few venues I would've been quite intimidated by at the beginning of the year and discovered a capacity for working on several manuscripts simultaneously that I was previously rather unaware of. I've also become reasonably well acquainted with the various ways in which an academic programme committee can express its regret."
    },
    {
      type: 'paragraph',
      content: "My first rejection came sometime in June, from a workshop I'd submitted a paper to. I remember being quite devastated by the development and spending some time being consoled by Rajeev sir."
    },
    {
      type: 'paragraph',
      content: "A little more recently, a paper I'd poured a rather unreasonable amount of myself into was rejected from the main track of AAAI. I was disappointed, of course, although nowhere near as upset as I'd been over the workshop rejection in June. I'd initially attributed this to having developed a reasonably thick skin over the course of the year."
    },
    {
      type: 'paragraph',
      content: "While I'd quite like to take some credit for my emotional development, I think there's a considerably simpler explanation for at least some of it."
    },
    {
      type: 'paragraph',
      content: "At the time of the first rejection, if you'd asked me how my research was coming along, the answer would've depended almost exclusively on how that particular paper was coming along. By the time the second rejection arrived, I had several perfectly satisfactory answers to that question."
    },
    {
      type: 'paragraph',
      content: "I wonder how much of my newfound ability to take rejection in my stride I'd retain if somebody were to consolidate all my ongoing research into a single manuscript and furnish one particularly disagreeable reviewer with the authority to determine what became of it. I'd prefer to leave this particular hypothesis untested."
    },
    {
      type: 'paragraph',
      content: "There's a screenshot of Goodhart's law in my gallery from February. I have absolutely no recollection of the circumstances under which I took it, although I can think of several occasions over the subsequent ten months on which it might've been worth revisiting."
    },
    {
      type: 'paragraph',
      content: "A week ago, while still in Banaras, I spent a considerable amount of time reconstructing my travel history for the year using photographs, flight itineraries, bus tickets, receipts and whatever else I could get my hands on, in an attempt to establish how many kilometres I'd travelled in 2026. I arrived at a figure of approximately 63,000 kilometres."
    },
    {
      type: 'paragraph',
      content: "I have, at various points this year, maintained reasonably detailed records of my body weight, the nutritional composition of my meals, the weights I've lifted, the number of hours I've slept, my academic performance and the acceptance rates of conferences I've submitted papers to."
    },
    {
      type: 'paragraph',
      content: "I made a little graphic documenting my research contributions for the year a few days ago. Upon completing it, I decided it would benefit considerably from the inclusion of the rankings of the respective publication venues."
    },
    {
      type: 'paragraph',
      content: "I have a fairly good understanding of what sort of person I am. I do occasionally wonder, though, about the rather peculiar relationship I seem to have developed with some of these numbers. Take the video of me on the shoulder press machine in January, for instance."
    },
    {
      type: 'paragraph',
      content: "I'm fairly certain that had I walked up to the gentleman in that video, informed him that by December he'd be comfortably pressing two and a half times the weight he was currently struggling with, and shown him a photograph of what he'd look like by then, he'd have been absolutely thrilled. I suspect he'd also have been a little disappointed to discover how recently I'd been thinking about getting to 40."
    },
    {
      type: 'paragraph',
      content: "What I find particularly interesting is that, having maintained sufficiently detailed records to establish a 150% improvement in my performance on that particular exercise, I'm at a complete loss as to how I'd go about answering a seemingly much simpler question."
    },
    {
      type: 'paragraph',
      content: "Which of the two of us had a better time at the gym?"
    },
    {
      type: 'paragraph',
      content: "On the 24th of August, upon returning from Germany, I had somewhere between four and six hours to spare in Delhi before my bus back to Jalandhar. I made my way to a Blue Tokai, deposited a fairly unreasonable assortment of luggage in the immediate vicinity of my table and ordered myself a cup of coffee. There's a photograph from that afternoon in my gallery."
    },
    {
      type: 'paragraph',
      content: "*Blue Tokai killing time while waiting for my bus @ Delhi*"
    },
    {
      type: 'paragraph',
      content: "I appear to have returned to the scene of the crime a little over two months later."
    },
    {
      type: 'paragraph',
      content: "*28th October. Killing some time Blue Tokai, CP.*"
    },
    {
      type: 'paragraph',
      content: "What a curious little expression, *killing time*. I suspect that had the gentleman responsible for the scheduling of buses between Delhi and Jalandhar called me on the afternoon of the 24th of August and offered to have my bus leave four hours earlier, I'd have been quite grateful to him for the intervention."
    },
    // {
    //   type: 'paragraph',
    //   content: "A little later in the year, I went out with somebody whose company I'd grown particularly fond of and ended up spending the better part of the day at a café. I would've been rather upset with anybody who'd volunteered to shorten the proceedings by four hours."
    // },
    // {
    //   type: 'paragraph',
    //   content: "I think one of the more delightful features of an invitation to go out for a cup of coffee is the extraordinary degree of ambiguity surrounding the duration of the proposed engagement. There's a fairly substantial difference between asking somebody if they'd like to grab a cup of coffee with you and asking them if they'd be willing to set aside the next six hours of their existence for your exclusive entertainment. And yet, on a sufficiently pleasant afternoon, you can quite conveniently accomplish the latter by proposing the former."
    // },
    // {
    //   type: 'paragraph',
    //   content: "I'd also like to briefly revisit an observation I made earlier about how much I enjoyed having only one person's preferences to take into consideration while travelling. For a considerable portion of my life, whenever I went somewhere, the responsibility of figuring out how we'd get there, what we'd do upon getting there, whether everybody had eaten and how we'd eventually get back rested with my parents. On several of my earlier trips in college, I enjoyed a fairly similar arrangement with a few of my seniors."
    // },
    // {
    //   type: 'paragraph',
    //   content: "I was quite pleased with myself when I eventually became capable of making these arrangements independently. On this particular occasion, however, I found myself periodically thinking about whether the other person was comfortable, whether she was enjoying herself, where we could go next, how we'd get back to campus and an assortment of other fairly inconsequential details concerning the remainder of our day."
    // },
    // {
    //   type: 'paragraph',
    //   content: "She was, incidentally, perfectly capable of figuring all of these things out herself. I was a little surprised by how much I enjoyed having a second person to take into consideration."
    // },
    // {
    //   type: 'paragraph',
    //   content: "While writing this blurb, I tried to recall if there was a particular occasion over the course of the year on which I first felt like a grown man. For reasons I'm having a slightly difficult time articulating, that afternoon was the first thing that came to mind."
    // },
    // {
    //   type: 'paragraph',
    //   content: "I was still some distance short of the bench press."
    // },
    { type: 'divider' },
    // {
    //   type: 'paragraph',
    //   content: "Another rather lovely consequence of growing fond of somebody is the gradual deterioration in the quality of information you consider sufficiently interesting to bring to their attention. In the initial stages of getting acquainted with someone, I generally like to have a reasonably good idea of what I intend to tell them before initiating a conversation. Something amusing happened earlier in the day, I came across something I thought they'd find interesting, or I have a question that they're particularly well-equipped to answer."
    // },
    // {
    //   type: 'paragraph',
    //   content: "Given sufficient familiarity, however, an afternoon nap appears to constitute a development of considerable mutual interest."
    // },
    // {
    //   type: 'paragraph',
    //   content: "*Sone jaa raha hoon.*"
    // },
    // {
    //   type: 'paragraph',
    //   content: "And, a couple of hours later, an update on the successful completion of the aforementioned endeavour."
    // },
    // {
    //   type: 'paragraph',
    //   content: "*Uth gaya.*"
    // },
    // {
    //   type: 'paragraph',
    //   content: "I think I could put together a fairly long list of people I'd be delighted to inform if I were to get a paper accepted at a particularly good conference tomorrow. The list of people I'd like to inform that I've just woken up from an afternoon nap is considerably shorter."
    // },
    // {
    //   type: 'paragraph',
    //   content: "I had a number of experiences for the first time this year. I went out with somebody I liked, spent an admittedly unreasonable number of hours talking to her, tried some drinks  for the first time and discovered the rather lovely feeling of sitting around having a drink with someone you're particularly happy to be sitting around with. I had the pleasure of doing so again with a few friends towards the end of the year. I was very, very happy on some of those evenings."
    // },
    // {
    //   type: 'paragraph',
    //   content: "A few things changed in December, and I found myself having a considerably harder time with some of them than I'd anticipated. There's a small inconvenience associated with having spent a substantial amount of time telling somebody about practically everything that happens to you. For a little while after you stop speaking to them, things continue to happen to you with remarkably little consideration for the change in circumstances."
    // },
    // {
    //   type: 'paragraph',
    //   content: "I did briefly contemplate leaving this particular portion of the year out of the blurb altogether. Although, having spent a considerable amount of time over the preceding few paragraphs questioning the wisdom of allowing the outcome of an experience to retrospectively determine how favourably I ought to regard it, I think I'd be exercising a rather unfortunate degree of intellectual dishonesty in doing so. Besides, I'm not particularly comfortable with the idea of affording December that much of a say in how I remember October and November."
    // },
    // {
    //   type: 'paragraph',
    //   content: "I had a wonderful time. I'd have quite liked another hour at that café."
    // },
    {
      type: 'paragraph',
      content: "I've just gone back and read the rather extensive set of notes I made last night while going through my gallery in preparation for writing this blurb. I reproduce below, in its entirety, my assessment of the month of September."
    },
    {
      type: 'quote',
      content: "I see nothing interesting in September, simple, movie night? Or something like that, that’s it. Mostly."
    },
    {
      type: 'paragraph',
      content: "A little way into my recollections of October, I appear to have remembered something."
    },
    {
      type: 'quote',
      content: "also in sept I guess I also got cisco offer when I was in gym omg. I was tweaking."
    },
    {
      type: 'paragraph',
      content: "I'd like to take this opportunity to assure anybody from Cisco who might happen to be reading this that, for the eighteen days separating my interview and the announcement of the results, I would've been able to tell you with a remarkable degree of conviction what the single most interesting development of September could possibly be."
    },
    { type: 'divider' },
    {
      type: 'paragraph',
      content: "The salon whose architectural drawings I came across at the beginning of this little exercise was inaugurated in August, shortly after I returned from Germany. I've been home for a few days now, and there's something quite pleasant about being able to get up, walk over to the place and look around at what became of a drawing on my phone."
    },
    {
      type: 'paragraph',
      content: "As for the gentleman who had fairly specific ideas about what I ought to have accomplished by the end of December, I'm afraid I've fallen a little short of his expectations in a couple of departments. I think he'd have been quite pleased with me otherwise."
    },
    {
      type: 'paragraph',
      content: "I'd also have a fairly difficult time explaining to him the sheer number of things that currently occupy my time, several of which he'd have had very little reason to believe he'd ever develop an interest in. I suspect he'd be particularly enthusiastic about some of the research I'm currently doing and rather less enthusiastic about how much a haircut costs me these days."
    },
    {
      type: 'paragraph',
      content: "I don't particularly miss being eighteen. In fact, I'm quite excited about the prospect of getting a little older."
    },
    {
      type: 'paragraph',
      content: "Although I do think I've been slightly uncharitable towards my eighteen-year-old self at the beginning of this blurb, particularly with regard to his rather indiscriminate use of his phone's camera. I was thinking about how much of this year I'd have been able to reconstruct had I lost my phone sometime last week."
    },
    {
      type: 'paragraph',
      content: "I could've put together a fairly comprehensive account of my academic and professional endeavours from my email inbox alone. Between flight itineraries, hotel reservations, bank statements and the occasional conference photographer, I suspect I'd have been able to reconstruct a reasonably detailed account of my travels too. With a little effort, I could probably have established what I had for dinner on a particular evening in April in Rio de Janeiro."
    },
    {
      type: 'paragraph',
      content: "It would've taken an extraordinary stroke of good fortune, however, to have found somebody else who'd thought it worthwhile to photograph my desk on the 13th of September."
    },
    {
      type: 'paragraph',
      content: "[There’s a photograph from that afternoon in my gallery.](https://archive.rishia.in/gallery/sep-2026/f00a6bf1) A pair of headphones, my laptop, a pen and an open notebook containing a few pages of handwritten equations. I'd captioned it *“CC lab, good day from what I remember.”*"
    },
    {
      type: 'image',
      content: 'https://artifacts.rishia.in/gallery-previews/v1/events/sep-2026/1794517802986_IMG_8309.jpg/1920.webp',
      aspectRatio: 4 / 3,
      alt: 'A desk with a closed laptop, a pair of black headphones and an open notebook of handwritten reinforcement learning equations.',
      caption: 'CC lab, 13 September 2026'
    },
    {
      type: 'paragraph',
      content: "I spent a little while last night trying to recall what had been particularly good about the 13th of September. I do remember, actually. It was a Sunday. I was sitting in the CC lab, learning reinforcement learning. It was raining a little outside."
    },
    {
      type: 'paragraph',
      content: "It was a very good day."
    },
    { type: 'divider' },
    {
      type: 'paragraph',
      content: "I should probably take this opportunity to write down a few things I'd like to accomplish in 2027, if only to afford next December's retrospective a little more academic integrity. I'm quite excited about the coming year. There are a couple of places I'm looking forward to visiting, several things I'm particularly interested in learning, a reasonably ambitious assortment of professional commitments and, of course, some unfinished business at the gym."
    },
    {
      type: 'paragraph',
      content: "Although, having gone through the photographs from this year, I've developed a rather peculiar enthusiasm for the things I have absolutely no reason to believe I'll be doing twelve months from now."
    },
    {
      type: 'paragraph',
      content: "Suppose, for instance, that on the 1st of January this year, I'd been afforded the opportunity to spend an evening with the gentleman currently writing this blurb. I think I'd have had a fairly exhaustive list of questions prepared for him. How did the papers fare? Did we manage to get a decent internship? How much do we weigh? How much can we bench?"
    },
    {
      type: 'paragraph',
      content: "I doubt it would've occurred to me to enquire about the efficiency of the public transportation system in Rio de Janeiro. And I suspect a considerable portion of the evening would've been occupied by his answers to questions I wouldn't have known to ask."
    },
    {
      type: 'paragraph',
      content: "I'll be twenty in October. I'm looking forward to finding out what the fellow's been up to."
    },
    {
      type: 'paragraph',
      content: "I do sincerely hope that, at some point during our acquaintance, he gives me sufficient cause to look at him in utter disbelief and ask,"
    },
    {
      type: 'paragraph',
      content: "*“Tu kabse ye sab karne lag gaya?”*"
    },
    {
      type: 'paragraph',
      content: "And I hope he has to ask me to be a little more specific."
    }
  ]
},
{
  id: 'i-miss-college',
  title: 'I Miss College. I Have Class Tomorrow.',
  subtitle: '',
  description: 'When exactly am I going to learn how to juggle three oranges?',
  slug: 'i-miss-college',
  cover: 'apricot',
  publishedDate: '2026-12-14',
  publishedTime: '04:05:00+05:30',
  tags: [],
  category: 'reflection',
  status: 'published',
  content: [
    {
      type: 'paragraph',
      content: 'Yesterday, I came across this tweet.'
    },
    {
      type: 'tweetImage',
      content: '/images/blurbs/i-miss-college/brandbird.jpg',
      aspectRatio: 2276 / 884,
      tweetUrl: 'https://x.com/adityx14/status/2132031904471998657',
      caption: 'Aditya Singh Yadav on X',
      alt: 'Aditya Singh Yadav on X: “College ke dino me awaragardi krna is the only real freedom modern humans will ever experience.”'
    },
    {
      type: 'paragraph',
      content: "For my friends who don't speak Hindi, the tweet roughly translates to “Wandering around aimlessly in college is the only real freedom modern humans will ever experience.”"
    },
    {
      type: 'paragraph',
      content: "I've had a few scattered thoughts around this for quite some time now, and I suppose this tweet gave me a good enough excuse to finally sit down, stitch them together and put them out here. I'm currently in my third year of undergraduate studies, which makes me spectacularly underqualified to comment on life after college. Nevertheless, I have a few thoughts."
    },
    {
      type: 'paragraph',
      content: "I find myself largely agreeing with the sentiment of this tweet, although, rather unfortunately, I don't think I've been particularly good at exercising this freedom myself. I've been trying to figure out what exactly it is about college that makes this particular kind of freedom so difficult to replicate at any other point in one's life."
    },
    {
      type: 'paragraph',
      content: "For a fairly privileged subset of people, myself included, college is perhaps the first time in our lives when we're afforded a considerable degree of autonomy over our existence, while a significant portion of the responsibility of sustaining that existence still lies with somebody else."
    },
    {
      type: 'paragraph',
      content: "You're old enough to decide what you want to do with your day, who you want to spend it with, where you want to go, what interests you want to pursue, and young enough for society to be fairly accommodating of the fact that you haven't quite figured out what you're doing with your life."
    },
    {
      type: 'paragraph',
      content: "Add to this the rather peculiar arrangement of having hundreds of people roughly your age, at roughly the same stage in their lives, living within walking distance of one another."
    },
    {
      type: 'paragraph',
      content: "I don't think I've sufficiently appreciated how convenient it is to be able to walk into a friend's room unannounced, occupy half of their bed, scroll through Twitter for an hour, occasionally exchange a few words, and leave. Neither of you had anything particularly interesting to tell the other person, nor was there anything you intended to do together. You just happened to be in the vicinity of somebody whose company you enjoyed."
    },
    {
      type: 'paragraph',
      content: "I wonder how often I'll have the luxury of doing that a decade from now."
    },
    {
      type: 'paragraph',
      content: "Although, to be fair, there's a fairly compelling argument to be made in favour of the freedom that comes with financial independence. I'd imagine that having a reasonably well-paying job, a place of my own and the ability to spend my money however I deem fit would afford me certain liberties that I don't enjoy today. There's also a considerable amount of uncertainty associated with this period of our lives that I wouldn't particularly mind getting rid of."
    },
    {
      type: 'paragraph',
      content: "For instance, let's say that a little over a decade from now, things have worked out reasonably well for me. I've finished my PhD, I'm employed as a professor at some university, I get paid a fairly decent sum of money every month to work on things that I find interesting, and I have a reasonable degree of certainty about what the next few years of my life are going to look like. Sounds like a fairly pleasant existence to me."
    },
    {
      type: 'paragraph',
      content: "What I find slightly amusing, however, is that whenever I picture this hypothetical existence of mine, I conveniently afford myself the financial resources and professional stability of a 35-year-old while retaining more or less the responsibilities of my undergraduate self. I might, by then, have a couple of kids whose education I need to finance, ageing parents to look after, a bunch of graduate students whose academic careers I'm partially responsible for, and an assortment of bills that I'm currently unaware even exist."
    },
    {
      type: 'paragraph',
      content: "I'd imagine that a considerable portion of the freedom afforded to me by the increased certainty in my life would be offset by the responsibilities I'd have accumulated in the process. And there's something rather beautiful about the fact that, at some point in my life, I might find myself working towards providing my children with the very same degree of carelessness that I currently have the privilege of enjoying."
    },
    {
      type: 'paragraph',
      content: "All of this, however, leaves me with a slightly more pressing question. When exactly am I going to learn how to juggle three oranges?"
    },
    {
      type: 'illustration',
      content: '/images/blurbs/i-miss-college/juggling-oranges.webp',
      aspectRatio: 1,
      alt: 'Two pencil-sketched hands juggling three bright oranges.'
    },
    {
      type: 'paragraph',
      content: "Now, I don't have any particularly strong feelings about juggling oranges. In fact, the possibility of learning how to juggle three oranges occurred to me approximately thirty seconds ago while I was trying to come up with an example for this paragraph. But let's assume, for the sake of this argument, that it's something I've been meaning to learn for quite some time."
    },
    {
      type: 'paragraph',
      content: "I think a lot of us operate under the rather comforting assumption that there will eventually come a point in our lives when we'll have accomplished enough of the things we're supposed to do to finally get around to doing all the other things we've been meaning to do."
    },
    {
      type: 'paragraph',
      content: "I have a fairly difficult time imagining what that particular day would look like. Am I going to wake up one fine morning, look at everything I've accomplished over the past couple of decades, conclude that I've done a satisfactory amount of work for the foreseeable future, and head downstairs to purchase three oranges?"
    },
    {
      type: 'paragraph',
      content: "I'd imagine that at practically any point in my life, irrespective of how much I've accomplished up until then, there will be an abundance of perfectly meaningful, intellectually stimulating and potentially consequential work available for me to do. And at practically every one of those points, postponing my rather ridiculous endeavour by another couple of months would be a fairly reasonable decision to make."
    },
    {
      type: 'paragraph',
      content: "I find it slightly unsettling that one could make a series of individually rational decisions over the course of several decades and, in the process, inadvertently postpone a considerable portion of the life one intended to live."
    },
    {
      type: 'paragraph',
      content: "Fortunately for me, barring any particularly unfortunate developments in the citrus industry, I should still be able to get my hands on three oranges a couple of decades from now. There are, however, certain things that I'm beginning to suspect have a considerably shorter shelf life."
    },
    {
      type: 'paragraph',
      content: "I recently came across a wonderful little blog post by Tim Urban titled [The Tail End](https://waitbutwhy.com/2015/12/the-tail-end.html), in which he proposes a slightly unconventional way of thinking about the amount of time we have left on this planet. He measures it in terms of the number of times we're likely to experience certain things again. I decided to do a little arithmetic of my own."
    },
    {
      type: 'paragraph',
      content: "Let's assume that over the course of my four years of college, I spend an average of three hours a day with a particular group of friends, for approximately 200 days a year. Between attending lectures together, having meals, going to the gym and engaging in various forms of intellectual and decidedly unintellectual discourse, I think this is a fairly conservative estimate. That amounts to roughly 2,400 hours."
    },
    {
      type: 'paragraph',
      content: "Now, let's be incredibly optimistic about the organisational capabilities of a group of six adults and assume that, upon graduating, we manage to take a four-day vacation together every single year for the next thirty years, spending approximately ten waking hours a day in each other's company. That amounts to 1,200 hours."
    },
    {
      type: 'paragraph',
      content: "Of the 34 years of friendship under consideration, approximately 67% of the time we'd spend in each other's physical company would be concentrated in the first four. What makes this calculation particularly unsettling is that I've almost certainly underestimated the former and grossly overestimated the latter."
    },
    {
      type: 'paragraph',
      content: "For some perspective, I parted ways with some of my closest friends from school after the tenth grade. On a particularly good year, I get to see them twice, for approximately three hours on each occasion. Even then, it's quite rare for all of us to be present. That's six hours a year. And these are people with whom I share a hometown, a geographical convenience I'm unlikely to enjoy with most of my friends from college."
    },
    {
      type: 'paragraph',
      content: "If I were to substitute this figure into my rather crude little calculation, the subsequent thirty years of friendship would amount to approximately 180 hours together, bringing the percentage of time concentrated in those initial four years to a rather uncomfortable 93%."
    },
    {
      type: 'paragraph',
      content: "**Four years out of thirty-four. Almost 93% of our time together.**"
    },
    {
      type: 'paragraph',
      content: "What's particularly interesting to me about this calculation is that the initial 2,400 hours require practically no conscious effort on my part to materialise. A considerable portion of them can be attributed to the fact that some of us happen to get hungry around the same time every afternoon."
    },
    {
      type: 'paragraph',
      content: "The subsequent 1,200 hours in my original, considerably more optimistic estimate would require a rather impressive degree of commitment from all six of us, a considerable amount of money, the cooperation of several employers and, presumably, an exceptionally functional WhatsApp group. And even if we were to somehow pull this off, I'm not entirely convinced that the two sets of hours are interchangeable."
    },
    {
      type: 'paragraph',
      content: "Suppose, for instance, that the six of us decide to trek up to Chandrashila sometime during our undergraduate years and, twenty years later, in a collective fit of nostalgia, decide to recreate the trip in its entirety. We manage to get everybody on board, stay at the same little accommodation in Chopta, wake up at the same ungodly hour in the morning, take the same route up through Tungnath and, assuming our knees are reasonably cooperative, make it to the summit in time to witness the sunrise."
    },
    {
      type: 'paragraph',
      content: "How much of the original experience have we actually managed to recreate?"
    },
    {
      type: 'paragraph',
      content: "There's a rather famous observation attributed to the Greek philosopher Heraclitus, commonly paraphrased as follows."
    },
    {
      type: 'quote',
      content: "No man ever steps in the same river twice, for it's not the same river and he's not the same man."
    },
    {
      type: 'image',
      content: '/images/blurbs/i-miss-college/gramphu-river.webp',
      aspectRatio: 4 / 3,
      cropPosition: '50% 56%',
      alt: 'A turquoise river winds past a large boulder between misty, snow-dusted slopes.',
      caption: 'A river I photographed in Gramphu.'
    },
    {
      type: 'paragraph',
      content: "You could step into a river, step out of it and almost immediately step back in, and the water that was flowing past your feet a couple of seconds ago would have already made its way a little further downstream."
    },
    {
      type: 'paragraph',
      content: "What I find considerably more interesting about this analogy, however, is that even if you were to somehow restore every single molecule of water in that river to its original position, you'd still have a fairly difficult time recreating the experience. You now possess the memory of having stepped into that river once."
    },
    {
      type: 'paragraph',
      content: "Which brings me to a question I've occasionally found myself thinking about in entirely unrelated contexts. Are things generally more enjoyable the first time around or the second?"
    },
    {
      type: 'paragraph',
      content: "Take music, for instance. I remember listening to J. Cole's *The Fall-Off* for the first time earlier this year and having an absolutely wonderful time doing so. There's a very particular kind of pleasure associated with having absolutely no idea what an artist intends to do with the remaining three minutes of a song and being pleasantly surprised by what eventually follows."
    },
    {
      type: 'paragraph',
      content: "Having subsequently listened to the album an arguably unreasonable number of times, however, I've come to appreciate a considerable number of little nuances in Cole's writing, delivery and the production of the album that had completely escaped my attention on my first listen."
    },
    {
      type: 'paragraph',
      content: "A considerable portion of the pleasure I now derive from listening to certain tracks on the album comes from knowing *exactly* what's about to happen. I find myself reaching for the volume button a good fifteen seconds before a particular verse, an instrumental passage or a beat switch that I'm particularly fond of. I obviously couldn't have done that the first time around."
    },
    {
      type: 'paragraph',
      content: "Rather amusingly, as I write this, I'm yet to listen to the new music Cole put out on the tenth anniversary of *4 Your Eyez Only*, despite having been ridiculously excited about it ever since the announcement."
    },
    {
      type: 'paragraph',
      content: "I've had several opportunities to listen to it over the past couple of days. I could've quite conveniently put it on while working, walking to the gym or doing any of the dozen other things I ordinarily do while listening to music. I just haven't felt particularly inclined to share my attention with anything else for the duration of my first listen."
    },
    {
      type: 'paragraph',
      content: "I have, presumably, the rest of my life to listen to these songs as many times as I please. I have precisely one opportunity to listen to them for the first time."
    },
    {
      type: 'paragraph',
      content: "I'm aware of the rather delightful irony of having spent the better part of this essay arguing against the postponement of experiences, only to find myself deliberately postponing one for essentially the same reason."
    },
    {
      type: 'paragraph',
      content: "And then there's the rather curious phenomenon of developing an extraordinary amount of affection for an otherwise fairly mediocre piece of music simply because it happened to be playing rather frequently during a particularly pleasant period of your life. I suspect that, given enough time, it becomes increasingly difficult to distinguish how much of your affection for a particular song can be attributed to the music itself and how much of it can be attributed to everything else you've inadvertently attached to it over the years."
    },
    {
      type: 'paragraph',
      content: "Coming back to our hypothetical trek to Chandrashila, it's entirely conceivable that the six of us have a significantly better time in our forties than we did in our twenties. Although I suspect that a considerable portion of the pleasure we'd derive from standing at the summit, looking out at the Himalayas in our forties, would come from the knowledge that twenty years ago, six considerably younger versions of ourselves had stood at that very spot."
    },
    {
      type: 'paragraph',
      content: "Which is a rather unfortunate little detail if, in your twenties, you'd decided to postpone the trip until your forties."
    },
    { type: 'divider' },
    {
      type: 'paragraph',
      content: "There's another aspect of this whole business of recreating experiences that I find particularly fascinating. I could, for instance, return to my hostel room fifteen years from now. Suppose that, for the sake of this rather elaborate thought experiment, absolutely nothing about the place has changed. The furniture is exactly where I left it, the walls are the same colour, the same people occupy the adjacent rooms, and we're sitting around having pretty much the same conversations we used to have as undergraduates."
    },
    {
      type: 'paragraph',
      content: "There would still be one fairly fundamental difference between the two evenings. On the first occasion, I was having a fairly ordinary Tuesday evening. On the second, I'd have travelled several hundred kilometres to relive it."
    },
    {
      type: 'image',
      content: '/images/blurbs/i-miss-college/campus-evening.webp',
      aspectRatio: 4 / 3,
      alt: 'Students walk across the NIT Jalandhar campus beneath blue clouds lit gold by the setting sun.',
      caption: 'A fairly ordinary Tuesday.'
    },
    {
      type: 'paragraph',
      content: "I wonder how much of the appeal of that particular Tuesday evening can be attributed to the fact that, at the time, I was under the impression that I had an almost inexhaustible supply of similar Tuesday evenings at my disposal."
    },
    {
      type: 'paragraph',
      content: "In fact, I think one of the things I'll miss most about college is the extraordinary ease with which I can decline an invitation to do something with my friends."
    },
    {
      type: 'paragraph',
      content: "*“Aaj rehne de yaar, kal chalte hain.”*"
    },
    {
      type: 'paragraph',
      content: "And there's a reasonably good chance that tomorrow, at approximately the same time, the same set of people will be available and equally enthusiastic about doing whatever it was that we intended to do today. I hadn't quite considered the luxury of being able to take someone else's availability for granted until I started writing this."
    },
    {
      type: 'paragraph',
      content: "I recently learnt that there's a term for the rather peculiar feeling of missing something while you're still experiencing it. It's called *anticipatory nostalgia*. I'm fairly certain I've been experiencing some degree of it for a while now."
    },
    {
      type: 'paragraph',
      content: "Every once in a while, I'll find myself in the middle of a particularly ordinary evening and, for whatever reason, become acutely aware of the fact that a decade from now, I'd probably be willing to part with a fairly unreasonable sum of money to be able to spend another evening exactly like this one. And almost immediately, I find myself in a rather strange predicament."
    },
    {
      type: 'paragraph',
      content: "What exactly am I supposed to do with this information? Am I supposed to pay a little more attention to the conversation? Take a few photographs? Stay out for another hour? Make a conscious effort to commit some of the more mundane details of the evening to memory?"
    },
    {
      type: 'paragraph',
      content: "At what point does my preoccupation with how fondly I'll remember a particular moment in the future begin to interfere with my ability to enjoy it in the present?"
    },
    {
      type: 'paragraph',
      content: "There's something particularly ridiculous about the possibility of spending your undergraduate years worrying about whether you're making sufficiently good memories to look back upon for the rest of your life. I've somehow managed to turn *awaaragardi* into yet another thing I'm concerned about underperforming at."
    },
    {
      type: 'paragraph',
      content: "Having said all of this, I do sincerely hope that the gentleman who wrote that tweet is wrong. Unfortunately for me, the gentleman in question happens to be a senior of mine who's already graduated, which gives him the rather unfair advantage of having actually experienced life after college. I'd be a little disappointed to discover that I'd exhausted my lifetime's supply of freedom by the time I turned twenty-two."
    },
    {
      type: 'paragraph',
      content: "It also occurs to me that I've been rather unfair to the hypothetical 35-year-old version of myself throughout the course of this blurb. I've gone to considerable lengths to furnish his existence with financial obligations, professional commitments and dependents of various ages, and have somehow neglected to give the poor fellow a single friend."
    },
    {
      type: 'paragraph',
      content: "For all I know, he occasionally walks into a colleague's office with absolutely no business being there, pulls up a chair and proceeds to waste the next couple of hours of both their lives discussing something of remarkably little consequence. He might even be considerably better at *awaaragardi* than I am. I'd quite like that."
    },
    {
      type: 'paragraph',
      content: "I'm not entirely sure what to do with most of the observations I've made over the course of this blurb. I remain rather fond of my ambitions, genuinely enjoy a considerable portion of the work that occupies my time, and will, in all likelihood, continue to postpone several things I'd like to do until some imaginary point in the future when I have my life sufficiently figured out."
    },
    {
      type: 'paragraph',
      content: "Perhaps I'd just like to get a little more comfortable with the idea of occasionally leaving perfectly meaningful work unfinished."
    },
    {
      type: 'paragraph',
      content: "There's also something mildly amusing about having spent the better part of an evening sitting alone in my room, writing a few thousand words about the importance of occasionally doing absolutely nothing with my friends."
    },
    {
      type: 'paragraph',
      content: "Anyway, I think I'll go downstairs for some chai."
    },
    {
      type: 'paragraph',
      content: "I have class tomorrow."
    },
    {
      type: 'paragraph',
      content: "*P.S. I don't actually have class tomorrow. I just really liked the title.*"
    }
  ]
},
{
  id: 'fern',
  projectId: 'fern',
  eventId: 'timeline-30 May 2025',
  title: 'Building Fern',
  subtitle: 'The complete journey of developing a modern web graphics library',
  description: 'How Fern, a zero-dependency graphics and UI library in C and C++, grew from early pixel buffers into a Flutter-like layout engine that runs on WebAssembly.',
  slug: 'fern',
  cover: 'mint',
  publishedDate: '2025-07-23',
//   readTime: 12,
  tags: ['C++', 'Wasm', 'Graphics', 'UI', 'Layout Engine'],
  category: 'project',
  status: 'published',
  content: [
    {
      type: 'heading',
      content: 'Chapter 1',
      level: 2
    },
    {
      type: 'paragraph',
      content: 'So it all started with a simple idea, to make a graphing library that was flexible and easy to use, which can make simple shapes on a canvas, and export it to image. I got into some work, made a simple implementation by spinning up a simple C project, and made some example scenes out of it. Here is one of them.'
    },
    {
      type: 'image',
      content: BLOB_PATTERNS.BASE + "/fern/fern-initial.png",
      alt: 'Initial sketches and wireframes for Fern'
    },
    {
      type: 'paragraph',
      content: 'Initially you could just export the image to PPM format, which is a simple image format. This is the first tweet I made about it:'
    },
    {
      type: 'tweetImage',
      content: BLOB_PATTERNS.BASE + '/fern/tweets/t1.png',
      alt: 'Tweet by @rishi2220 about Fern',
      tweetUrl: 'https://twitter.com/rishi2220/status/1234567890123456789'
    },
    {
      type: 'paragraph',
      content: 'The response was better than expected. 12 people starred the project on GitHub. I wanted to develop it further, so I started working on it. I made a simple canvas renderer, which could render basic shapes like lines, circles, rectangles, and text. After basic bitmap-based rasterization made the project look complete, I was genuinely excited. This was the first image I created after adding features like gradients and text rendering.'
    },
    {
      type: 'image',
      content: BLOB_PATTERNS.BASE + '/fern/cyberpunk.png',
      alt: 'First render of Fern with basic shapes and text'
    },
    {
      type: 'paragraph',
      content: 'After that I thought about taking the same concept and rendering it on the web using Wasm. It worked, and I found some amazing use cases. It felt like I was making an interactive website but using my own written library. The syntax was inspired by Flutter, and I made it that way on purpose.'
    },
    {
      type: 'tweetImage',
      content: BLOB_PATTERNS.BASE + '/fern/tweets/t2.png',
      alt: 'Tweet by @rishi2220 about Fern',
      tweetUrl: 'https://x.com/Rishi2220/status/1921201566410846390'
    },
    {
      type: 'paragraph',
      content: 'Eventually I made a life simulator using Fern. It was kind of amazing to see it come together. Zero dependency, interactive, and built using raw C compiled to Wasm. The name "Fern" is also inspired from Flutter. Here is the link to that life simulator:'
    },
    {
      type: 'linkEmbed',
      title: 'Fern Life Simulator',
      content: 'https://fern-life.web.app'
    },
    {
      type: 'paragraph',
      content: 'It was time to make it public. Yes, it wasn’t polished, but it worked. There was already a lot of proof of work. I quickly built a CLI, a documentation site, and a landing page. Here’s the page you might have seen if you know Fern:'
    },
    {
      type: 'linkEmbed',
      title: 'FernKit',
      content: 'https://fernkit.in'
    },
    {
      type: 'heading',
      content: 'Chapter 2',
      level: 2
    },
    {
      type: 'paragraph',
      content: 'I concluded the project for a while, but it always felt like there was more. During a random discussion, someone told me, “Till then, you’ll make a whole DSL.” And it hit me. I already had one — it just wasn’t well structured. So I decided to take it seriously. I started porting it to C++ to make it more robust and scalable. Proper widget systems, layout managers, just like how Flutter does it. And this was the starting point.'
    },
    {
      type: 'paragraph',
      content: 'Here’s a small gist of the syntax if you haven’t seen it yet.'
    },
    {
      type: 'code',
      content: `void draw() {
    Draw::fill(Colors::DarkGray);
    TextWidget(Point(50, 50), "Button Demo", 3, Colors::White);
    std::string counterText = "Count: " + std::to_string(clickCount);
    TextWidget(Point(50, 400), counterText.c_str(), 2, Colors::White);
}

int main() {
    Fern::initialize(pixels, 800, 600);
    setupUI();
    Fern::setDrawCallback(draw);
    Fern::startRenderLoop();
    return 0;
}`,
      language: 'cpp'
    },
    {
      type: 'paragraph',
      content: 'I then wrote an actual layout engine. Before this, you had to manually place everything with coordinates, which meant no responsive design. With Row, Column, Expanded, Spacer — just like Flutter — Fern could now lay out widgets properly. This was the first working layout:'
    },
    {
      type: 'image',
      content: BLOB_PATTERNS.BASE + '/fern/layout.png',
      alt: 'Layouts in Fern'
    },
    {
      type: 'paragraph',
      content: 'I kept going. Can we make this cross-platform? Maybe web is not enough. What about desktop? So I made renderers for both Wasm and native Linux. And now it ran on Linux too. Then I got tired of the blocky bitmap fonts. I wanted real text — like proper font rendering. So I learned about font rasterization, built a tool, wrote a blog, plugged it into Fern, and suddenly we had native TTF support. Not perfect, but it worked.'
    },
    {
      type: 'image',
      content: BLOB_PATTERNS.BASE + '/fern/hello.png',
      alt: 'First TTF rasterized text in Fern'
    },
    {
      type: 'paragraph',
      content: 'This project taught me how design decisions directly impact developer experience. It also showed me the value of early feedback and quick iterations. But more importantly, it made me realize how deep and powerful even the simplest graphics systems can be when built from scratch.'
    },
    {
      type: 'heading',
      content: 'What Now?',
      level: 2
    },
    {
      type: 'paragraph',
      content: 'Fern is not finished. In fact, I am still building it. Right now progress is slow. A lot of other things are taking time. But the goal is clear. Polish the CLI, refine the C++ API, make the docs better, and officially launch the whole project.'
    },
    {
      type: 'paragraph',
      content: 'If you have seen Fern before, know this. I am not done. The vision is still alive, and something better is coming soon.'
    },
  ]
},

{
  id: "rio-iclr-2026",
  eventId: "timeline-23 Apr 2026",
  title: "My ICLR 2026 and Brazil Experience in Rio de Janeiro",
  subtitle: "A long route to Rio, a paper presentation at ICLR, and the practical lessons that came with figuring out Brazil in real time.",
  description: "A personal blurb about presenting at ICLR 2026 in Rio de Janeiro, learning the city through transport mistakes, conference conversations, hostel people, and a few hard-won travel lessons.",
  slug: "iclr-2026-rio-de-janeiro",
  cover: "sky",
  publishedDate: "2026-05-16",
  tags: [
    "ICLR",
    "Rio de Janeiro",
    "Brazil",
    "Conference",
    "Travel",
    "Research"
  ],
  category: "experience",
  status: "published",
  coverImage: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3826.jpeg",
  socialImage: "/og/rio-iclr-2026.jpg",
  content: [
    {
      type: "paragraph",
      content: "The visa and pre-travel paperwork part is important, but it is also boring to write in detail right now. I might add that separately later. This post starts from the actual journey."
    },
    {
      type: "heading",
      level: 2,
      content: "Delhi Airport T3 and the Journey Out"
    },
    {
      type: "paragraph",
      content: "I started from NIT Jalandhar on April 22 at 11.50 in the morning. I took the Indo Canadian bus towards Delhi ISBT Kashmere Gate. This was already my third Delhi trip that month, and of course I managed to forget my printed poster at home."
    },
    {
      type: "paragraph",
      content: "Somewhere near Pipli, Haryana, I called someone and asked them to print a new poster. He got it printed, came near the bus stand, and handed it to me while I was still on the way. That was the first stressful moment of the trip, and it happened before I even reached Delhi."
    },
    {
      type: "paragraph",
      content: "I reached Kashmere Gate and had a heavy dinner because I knew the flights ahead were going to be long."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3704.jpeg",
      alt: "Dinner at Kashmere Gate before heading to Delhi Airport T3."
    },
    {
      type: "paragraph",
      content: "After that I printed a few extra documents through Blinkit, just to be safe, and went to New Delhi metro station. From there I took the Airport Express line to Terminal 3."
    },
    {
      type: "paragraph",
      content: "I reached the airport early, which was the right decision. The process was smooth. Immigration at Delhi asked only basic questions, and nothing felt difficult. I was flying with ITA Airways, and overall my experience with them was good, including the boarding process."
    },
    {
      type: "paragraph",
      content: "One thing I did not expect was getting boarding passes for all three flights from ITA itself. My final domestic flight inside Brazil was operated by GOL, but ITA still issued all the boarding passes at Delhi."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3709.jpeg",
      alt: "Boarding passes for the Delhi-Rome-São Paulo-Rio route."
    },
    {
      type: "paragraph",
      content: "At the airport I met several people who were also going to Brazil for ICLR. Nishant, Abhinav, Shubham, and a few others were on similar routes. Nishant was working part-time at IISc and had a poster presentation. Abhinav was with Microsoft Research and had an offer from CMU. Shubham was a final-year PhD student at IISc Bangalore."
    },
    {
      type: "paragraph",
      content: "Most of the airport conversation was basic introductions, but it immediately made the trip feel less lonely. Abhinav and Nishant were with me until the first flight."
    },
    {
      type: "paragraph",
      content: "The first flight was to Rome. The flight was slightly delayed, but the seats and food were better than I expected. It was around eight hours long, and we got one meal and one snack. I could spot many Indians on the flight, and some were clearly going to the same conference."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3751.jpeg",
      alt: "Meal on the first long flight."
    },
    {
      type: "paragraph",
      content: "The second flight was from Rome to São Paulo. This one was around eleven hours. ITA's food policy said that flights longer than eleven hours get two main meals and one snack, and that matched what we got. Long flights are still tiring, but having food timing predictable helps."
    },
    {
      type: "paragraph",
      content: "After São Paulo, we shifted terminals, cleared immigration, and moved to the domestic GOL flight to Rio. Brazilian immigration was surprisingly quick for me. The turnaround time was maybe three minutes. The layovers were short but manageable."
    },
    {
      type: "paragraph",
      content: "The GOL flight was only about an hour, but I was surprised to see that even this short domestic flight had snacks and onboard Wi-Fi. The plane also looked cartoonish in a good way."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3759.jpeg",
      alt: "GOL aircraft for the final domestic flight to Rio."
    },
    {
      type: "heading",
      level: 2,
      content: "Touchdown in Brazil"
    },
    {
      type: "paragraph",
      content: "Inside the airport, while collecting baggage, I met more people connected to the conference. There were some Sri Lankan attendees, someone from the Apple booth, a Chinese student from Western University, and Rajeev sir from IISER Bhopal. Rajeev sir was a final-year PhD student and one of the sweetest, most helpful people I met during the trip."
    },
    {
      type: "paragraph",
      content: "Then came the first practical problem, which was money and Uber."
    },
    {
      type: "paragraph",
      content: "I could not find a convenient place to exchange cash at the airport. I booked an Uber to Ipanema Beach House, but the driver needed either cash or direct payment through the Uber app. To pay through the app, I needed to add my card. To add my card, I needed an OTP. And my Vodafone international messaging was not active yet. It took around three to four hours for that to start working."
    },
    {
      type: "paragraph",
      content: "This is one of the first lessons I would give anyone traveling internationally from India. Turn on international roaming and SMS before leaving, or set up a working eSIM or alternate number and card payment method in advance. UPI is useless once you step out unless the other person is Indian. Abhinav booked a cab for me, and I paid him later through UPI. The ride cost me around INR 1.5K, and that was the moment I realized Rio transport could get expensive very quickly if I kept using Uber."
    },
    {
      type: "paragraph",
      content: "I reached Ipanema Beach House. The place was fine and had a hostel vibe. In my dorm there was one French guy and two women from England. I did not interact with anyone much that night. I went to the washroom, realized there were no jet sprays and that everyone used toilet paper, and then slept."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3809.jpeg",
      alt: "Ipanema Beach House, my hostel in Rio."
    },
    {
      type: "paragraph",
      content: "I woke up early the next morning, around 6."
    },
    {
      type: "paragraph",
      content: "One of my biggest first impressions was the language barrier. Almost nobody I spoke to in Brazil knew comfortable English, including many airport and transport staff. My hostel receptionist knew English, which helped a lot, but outside that I had to rely heavily on translation apps. This is not a complaint, just something to prepare for. If you are going to Rio from India, do not assume English will work everywhere."
    },
    {
      type: "paragraph",
      content: "At breakfast I saw the menu and had to decode basic food words. Chicken is `frango`, egg is `ovo`, cheese is `queijo`. I ate a cheese toast with two slices of bread and cheese inside. It cost around R$12. Tea was basically a tea bag with hot water and cost R$10."
    },
    {
      type: "paragraph",
      content: "For someone with Indian food habits, especially if you avoid beef or pork, food takes planning in Rio. You can find chicken and eggs, but you have to look carefully. Ham, pork, and beef are common. Vegetarian options exist, but they are not always obvious or filling."
    },
    {
      type: "heading",
      level: 2,
      content: "First Day at ICLR"
    },
    {
      type: "paragraph",
      content: "From Ipanema I took an Uber to the conference venue. It cost close to INR 1K, which again made it clear that I needed a cheaper commute option. Still, the ride itself was beautiful. Rio has mountains, beaches, tunnels, wide roads, and sudden sea views in the middle of normal city travel. I reached the venue about twenty minutes late, but the view on the way made the first morning memorable."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3826.jpeg",
      alt: "First photo at the ICLR board in Riocentro."
    },
    {
      type: "paragraph",
      content: "Riocentro was huge and well suited for a conference at ICLR scale. ICLR 2026 had grown massively. The official ICLR review-process post says the conference received 19,525 valid, format-compliant submissions, and 5,355 papers were accepted, an acceptance rate of 27.4%. Knowing that number while standing there made the place feel even bigger."
    },
    {
      type: "carousel",
      aspectRatio: 1.333333,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3843.jpeg",
          alt: "Riocentro exterior and conference area."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3839.jpeg",
          alt: "Another view around Riocentro."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3831.jpeg",
          alt: "Conference venue walkway."
        }
      ]
    },
    {
      type: "paragraph",
      content: "I went to the registration desk and got my ID card. It felt surreal to see my college name written alongside ICLR. It is one thing to know you have a paper accepted. It is another thing to stand at the venue, wear the badge, and see your institution represented there."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3848.jpeg",
      alt: "ICLR badge and proceedings."
    },
    {
      type: "paragraph",
      content: "After registration, I went towards an oral session. Outside the amphitheatre there was someone distributing free T-shirts from a company called Liner. When I reached, I was told it was the last one. He told me to come again the next day, but I never found that distribution again."
    },
    {
      type: "carousel",
      aspectRatio: 0.937778,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3853.jpeg",
          alt: "Near the amphitheatre."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3850.jpeg",
          alt: "Inside or near one of the main session areas."
        }
      ]
    },
    {
      type: "paragraph",
      content: "I also tried a local Brazilian drink called Guaraná. It cost me around R$12. Coming from India, I also noticed that there was no MRP-style printed-price culture in the same way I am used to. The same item can be sold at different prices depending on the seller and place."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3859.jpeg",
      alt: "Guaraná, a Brazilian soft drink I tried at the venue."
    },
    {
      type: "paragraph",
      content: "Lunch at ICLR was paid, which is understandable for a conference with thousands of people. There were free snacks, but many were non-vegetarian and often included pork or ham. Some had egg, which I could eat. I eventually bought a burrito from outside for around R$32. It was dry but edible. This matched a broader pattern I felt in Rio, where food was manageable but not effortless for my preferences."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3977.jpeg",
      alt: "Food from the conference day."
    },
    {
      type: "paragraph",
      content: "Then I went to Pavilion 4, which was full of company booths. Almost every company you would expect at a major ML conference seemed to be there. The first booth I noticed was Jane Street."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/IMG_3860.jpeg",
      alt: "Jane Street booth at ICLR."
    },
    {
      type: "paragraph",
      content: "I spoke to or met people from many places, including Microsoft, Nebius, CUHK, Google DeepMind, Amazon, MBZUAI, Salesforce, Handshake AI, Vetto AI, Appen, Western, Nubank, Translated, Baseten, Eqvilent, Susquehanna, Prolific, MATS Research, Rise Data Labs, and more. Some conversations were very short, some were useful, and some were just about understanding what people were building."
    },
    {
      type: "paragraph",
      content: "I wrote NITJ on a board there. It felt good to leave a tiny mark from my college. I also saw an affiliation/statistics visualization where China and the US dominated the accepted-paper landscape. A community analysis going around after ICLR put mainland China around 43.7% and the US around 31.9% of accepted-paper affiliations. I would not treat those exact affiliation numbers as official conference statistics, but the broad point was obvious. India was a very small presence compared with the biggest research ecosystems. Standing there as someone from NIT Jalandhar made that hit differently."
    },
    {
      type: "carousel",
      aspectRatio: 0.750000,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/nitj.jpeg",
          alt: "NITJ written on the conference board."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/stat.jpeg",
          alt: "Affiliation/statistics visualization I saw around the conference context."
        }
      ]
    },
    {
      type: "heading",
      level: 2,
      content: "Learning Rio's Bus System the Hard Way"
    },
    {
      type: "paragraph",
      content: "After the first conference day, I had to figure out how to go back to Ipanema. Uber would again cost around R$50, which was not sustainable. I accidentally saw a bus passing by and remembered reading a tweet that Rio's bus system was efficient."
    },
    {
      type: "paragraph",
      content: "I asked a bus driver for help. Of course, this happened through a translation app. He told me to take bus 881 from Riocentro to Alvorada, and then 553 or 554 towards Ipanema. I also asked whether they accepted cash because I had read about the Jaé card, Rio's public-transport ticketing system."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/translation.jpeg",
      alt: "Translation app conversation while figuring out the bus route."
    },
    {
      type: "paragraph",
      content: "I boarded the bus and immediately became confused. The bus had a gate and turnstile system where you pay the driver or tap a card, and only then the gate opens. The problem was that the only cash I had was a R$50 note, given to me by Rajeev sir earlier."
    },
    {
      type: "paragraph",
      content: "The fare was R$5, whether you went one stop or all the way to the end. The driver did not have change for R$50. I offered the note anyway, and he basically told me not to worry and keep standing. He understood that I was a foreigner and a little helpless. He dropped me at Alvorada, where bus 554 was already waiting."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/bus_standing.jpeg",
      alt: "Standing in the bus while figuring out the system."
    },
    {
      type: "paragraph",
      content: "I boarded 554 and explained the same issue to the next driver. He also let me stand and dropped me without making a fuss. I got down a little before Ipanema because I was following a rough estimate on Google Maps and was not sure how close the bus would go. At that time, I did not know about the best local tracking options."
    },
    {
      type: "paragraph",
      content: "Later I learned that Moovit is useful in Rio for bus planning. Even then, you have to be alert. Buses may not stop automatically at every sign. In my experience, you need to wave early and clearly, sometimes from quite far away."
    },
    {
      type: "paragraph",
      content: "After getting down, I clicked some photos and then took an Uber Moto to the hostel."
    },
    {
      type: "carousel",
      aspectRatio: 0.750000,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/uber_stop1.jpeg",
          alt: "A stop on the way back from the bus route."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/uber_stop2.jpeg",
          alt: "Rio street view after getting down from the bus."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/uber_stop3.jpeg",
          alt: "Another view from that evening."
        }
      ]
    },
    {
      type: "paragraph",
      content: "At night I went to McDonald's because it felt like the safest food option. I also asked the hostel reception about cash exchange and found out there were metro stations after every few blocks in that part of the city. That was useful to know, but the ATM I tried only accepted Brazilian cards, so it did not solve my cash problem."
    },
    {
      type: "paragraph",
      content: "Finally, I visited Ipanema beach for the first time. It was almost closed, with very few people around, and it was already dark because sunset in Rio around that time was close to 5.30 PM. The beach still felt good, but Rio after sunset also felt like a place where you should stay aware."
    },
    {
      type: "carousel",
      aspectRatio: 0.750000,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/mcd.jpeg",
          alt: "McDonald's in Rio, one of the safest food choices for me at first."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/bus.jpeg",
          alt: "Bus view from the Rio commute."
        }
      ]
    },
    {
      type: "paragraph",
      content: "There was also a cat at the hostel. That was the end of day one."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/cat.jpeg",
      alt: "Hostel cat."
    },
    {
      type: "heading",
      level: 2,
      content: "More Conference Days, More Transport Lessons"
    },
    {
      type: "paragraph",
      content: "The next morning I again had cheese bread and scrambled eggs, and decided to try the bus properly. I figured out that Moovit could track buses better than my rough guessing."
    },
    {
      type: "paragraph",
      content: "I waited for the bus. The turnaround time was usually around twenty minutes. After missing one bus, I realized I had to signal clearly. Buses do not always stop just because someone is standing near a bus stop."
    },
    {
      type: "carousel",
      aspectRatio: 1.333333,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/bus_stop1.jpeg",
          alt: "Morning bus stop near Ipanema."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/bus_stop2.jpeg",
          alt: "Another view near the bus stop."
        }
      ]
    },
    {
      type: "paragraph",
      content: "I finally took a bus, but I boarded the correct number in the wrong direction. That was frustrating, and I eventually gave up and booked an Uber Moto."
    },
    {
      type: "paragraph",
      content: "Uber Moto in Rio was fast. The bikes were generally much more powerful than typical Indian commuter bikes. Because the roads were wider and traffic was more organized in many areas, the bikes could move quickly and lead the traffic. It saved money compared with Uber cars, but it is not something I would recommend casually to everyone unless you are comfortable with fast two-wheeler rides."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/bike_after.jpeg",
      alt: "View from the Uber Moto ride."
    },
    {
      type: "paragraph",
      content: "Back at the conference, I saw a map where I had left another small mark from the city and college side."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/map.jpeg",
      alt: "Conference map / booth activity."
    },
    {
      type: "paragraph",
      content: "I attended some amazing oral sessions, including GEPA, and also an invited talk by Katie Bouman. Her talk was extremely clear and easy to understand. Seeing someone whose work I had known from far away speak live at ICLR was one of those moments that made the conference feel real."
    },
    {
      type: "carousel",
      aspectRatio: 0.750000,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/katie.jpeg",
          alt: "Photo with Katie Bouman."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/audi.jpeg",
          alt: "Large auditorium/session area."
        }
      ]
    },
    {
      type: "paragraph",
      content: "Across these days I met a lot of interesting people and saw many posters. Some names I remember are Nay from SMU, Hari from TUM, Sedigheh from Perplexity, Saket from Brown, Ada from the Max Planck Institute, and many others. I also attended the Test of Time awards and had a long discussion with Rajeev sir before going back."
    },
    {
      type: "paragraph",
      content: "Dinner again ended up being McDonald's. This became a pattern because predictable food is valuable when you are tired, hungry, and still figuring out a new city."
    },
    {
      type: "paragraph",
      content: "The next day I boarded the bus correctly in the morning and reached the venue. Rajeev sir had his poster presentation that day, so I helped him set up his poster. I attended more sessions, met more people, solved some Jane Street puzzles, and went to a mentorship session with Prof. Evan and Prof. Yuntian. Both were excellent."
    },
    {
      type: "paragraph",
      content: "The return journey that day was again messy. Bus 881 was not available when I needed it, and only the connecting buses 553/554 seemed to be running. I waited for around thirty minutes, then took an Uber to Alvorada. From there I boarded bus 553, but again it was going in the wrong direction."
    },
    {
      type: "paragraph",
      content: "On that bus, a woman started talking to me. She said she was doing a PhD, liked Indians, and knew how to make Indian food. We had a good conversation, but she eventually made me realize I was on the correct bus number in the wrong direction. She told me not to panic and even suggested going for coffee. She seemed genuine, but I did not want to take unnecessary risks in a city I barely understood. I got off, took the correct bus, and went home."
    },
    {
      type: "paragraph",
      content: "This is one of the strange things about travel. The most confusing moments also become the most memorable ones."
    },
    {
      type: "heading",
      level: 2,
      content: "The Day Before My Presentation"
    },
    {
      type: "paragraph",
      content: "My paper presentation was the next day, so I wanted a proper meal before preparing. I asked the hostel reception what Brazilian people usually eat for a normal full meal. They pointed me to a cheap local restaurant where I could get a plate of food."
    },
    {
      type: "paragraph",
      content: "For my dietary constraints, the options were limited. Most things were pork or beef, but I found two chicken options. I ordered fried chicken, green rice, and potato wedges. It was good, but it cost around R$50, which is close to INR 1,000 for one meal. Rio is not cheap if you are converting everything to rupees."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/meal.jpeg",
      alt: "Fried chicken, green rice, and potato wedges."
    },
    {
      type: "paragraph",
      content: "After that I relaxed and prepared for the presentation."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/prep.jpeg",
      alt: "Preparing for the poster presentation."
    },
    {
      type: "heading",
      level: 2,
      content: "Presentation Day"
    },
    {
      type: "paragraph",
      content: "The next day I got ready in formals and again boarded the bus. By then the bus had become part of the story."
    },
    {
      type: "image",
      content: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/me_in_bus.jpeg",
      alt: "Presentation day, still using the bus."
    },
    {
      type: "paragraph",
      content: "There were no big company pavilions that day. It was mostly workshops in smaller rooms. Mine was in room 205."
    },
    {
      type: "paragraph",
      content: "I went to my room, attended a talk, and initially worried because there did not seem to be space for my poster. Eventually, after the session, I got a really good spot, almost like a spotlight position."
    },
    {
      type: "carousel",
      aspectRatio: 0.750000,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/poster1.jpeg",
          alt: "Standing with the poster."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/poster2.jpeg",
          alt: "Poster presentation setup."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/poster3.jpeg",
          alt: "Another photo from the poster session."
        }
      ]
    },
    {
      type: "paragraph",
      content: "I met more amazing people that day, including Anatas, Poojita, and Jimmy. Poojita was from Chandigarh, and we had a really nice interaction. Rajeev sir and I got food, clicked some photos around the venue, and then went back."
    },
    {
      type: "carousel",
      aspectRatio: 1.333333,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/img_after_conf1.jpeg",
          alt: "After the conference session."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/img_after_conf2.jpeg",
          alt: "Photos around the venue after the session."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/img_after_conf3.jpeg",
          alt: "Riocentro / conference memories."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/img_after_conf4.jpeg",
          alt: "Last photos around the venue."
        }
      ]
    },
    {
      type: "heading",
      level: 2,
      content: "Ipanema, BRT, and the Jaé Card"
    },
    {
      type: "paragraph",
      content: "That evening we planned to see the sunset at Ipanema. To save money, we tried taking public transport. The route in Moovit suggested taking a BRT bus first and then a normal 553 bus."
    },
    {
      type: "paragraph",
      content: "BRT in Rio felt like a tram system on the road. It has dedicated lanes and stations, and it is much more structured than a normal bus stop. The problem was payment. Unlike the normal buses I had used, the BRT did not allow cash. We needed a Jaé card."
    },
    {
      type: "paragraph",
      content: "Useful update. While editing this in May 2026, I found Rio City Hall guidance saying that VLT and BRT already operate without cash payments, and that municipal buses were scheduled to stop accepting cash from May 30, 2026. During my late-April trip, cash still worked on the normal buses I used, but not on BRT. Check the latest rules before relying on cash."
    },
    {
      type: "paragraph",
      content: "We struggled with the machine for a while. Eventually we figured out that we had to select credit card instead of debit card. Then we needed to load money into the card. A lady there helped us a lot. She credited R$20 for us, and we paid her in cash."
    },
    {
      type: "paragraph",
      content: "The bus route took longer than expected, and by the time we reached Ipanema, we had missed the sunset. We reached around 6.30 PM. We still went to the beach and spent around thirty minutes there, but by then the main concern was how Rajeev sir would get back safely because he had a long way to go."
    },
    {
      type: "paragraph",
      content: "The problem was that we had almost no cash and no useful balance left on the Jaé card. We had only a R$50 note, and getting change in Rio was often difficult. I ran back in the opposite direction to get cash from my wallet. There was confusion, delay, and a missed bus. Eventually he got a bus and reached around 10.30 PM."
    },
    {
      type: "paragraph",
      content: "Bad decision-making from our side. Rio becomes a very different city after sunset, and sunset was around 5.30 PM. Future travelers should not plan public-transport experiments late in the evening unless they already understand the route, payment method, and last-mile safety."
    },
    {
      type: "heading",
      level: 2,
      content: "Christ the Redeemer"
    },
    {
      type: "paragraph",
      content: "The next day was for sightseeing. We planned Christ the Redeemer and Sugarloaf Mountain."
    },
    {
      type: "paragraph",
      content: "I woke up early, but Rajeev sir had to come from far away. Another friend, Abhipasa, also joined. We had already booked tickets for the Corcovado train through the official Trem do Corcovado route. The train starts from Cosme Velho and goes up through Tijuca National Park towards Christ the Redeemer."
    },
    {
      type: "paragraph",
      content: "From online research, morning seemed like the best time to visit because the weather can change quickly and crowds increase later. We booked a morning slot and thought that the exact time meant the train would leave exactly then and we had to catch that specific train. In practice, at least for us, it was more flexible. We stood in line and boarded when the train came, around 10.20 AM."
    },
    {
      type: "paragraph",
      content: "I would still tell future visitors not to depend on that flexibility. Check the latest official rules and reach early. Tourist attractions in Rio can get crowded, and ticket-slot rules may be enforced differently depending on the day."
    },
    {
      type: "paragraph",
      content: "The train ride itself was short, maybe fifteen to twenty minutes, but beautiful. When we reached the top, Christ the Redeemer was impressive, but the view was the real highlight. From there you can see Rio's beaches, mountains, city blocks, water, and the strange way the city fits between all of them."
    },
    {
      type: "carousel",
      aspectRatio: 0.750000,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/christ1.jpeg",
          alt: "Christ the Redeemer visit."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/christ2.jpeg",
          alt: "View from Corcovado."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/christ3.jpeg",
          alt: "At Christ the Redeemer."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/christ4.jpeg",
          alt: "Rio from the top."
        }
      ]
    },
    {
      type: "paragraph",
      content: "We came back down around 11.30. At the bottom we had a cheese sandwich, which was one of the only vegetarian-ish options we could find there."
    },
    {
      type: "heading",
      level: 2,
      content: "Sugarloaf Mountain"
    },
    {
      type: "paragraph",
      content: "After Christ the Redeemer, we went to Sugarloaf Mountain. We had heard that 3-4 PM was a good time to go because you can see daylight, clouds, and then sunset. We booked the ticket there. It cost R$205 each, which was expensive but ended up being worth it."
    },
    {
      type: "paragraph",
      content: "The official Sugarloaf cable car route starts at Praia Vermelha, goes up to Morro da Urca, and then continues by a second cable car to Pão de Açúcar, the actual Sugarloaf Mountain. The ticket lets you do both cable-car legs."
    },
    {
      type: "paragraph",
      content: "We also had some corn there before going up."
    },
    {
      type: "paragraph",
      content: "There are two mountain levels. First you go to Morro da Urca, the middle mountain. Then you take another cable car to Sugarloaf. There was no strict feeling that you had to take a specific cable car at a specific time. You could move with the flow."
    },
    {
      type: "paragraph",
      content: "The top mountain was cloudy when we reached. It felt like standing inside a cloud. The views kept appearing and disappearing, which made it even more scenic. Later we came back to the middle mountain around 5 PM to see the sunset."
    },
    {
      type: "paragraph",
      content: "That sunset was one of the best I have ever seen. The light, the water, the mountains, and the city all came together. It was easily one of the strongest memories of the trip."
    },
    {
      type: "carousel",
      aspectRatio: 0.750000,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/sugarloaf1.jpeg",
          alt: "Sugarloaf cable car / mountain view."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/sugarloaf2.jpeg",
          alt: "At Sugarloaf."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/sugarloaf3.jpeg",
          alt: "Clouds and views from Sugarloaf."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/sugarloaf4.jpeg",
          alt: "View from the top."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/sugarloaf5.jpeg",
          alt: "Sugarloaf evening view."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/sugarloaf6.jpeg",
          alt: "Waiting for sunset."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/sugarloaf7.jpeg",
          alt: "Sunset from Sugarloaf."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/sugarloaf8.jpeg",
          alt: "Rio at sunset."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/sugarloaf9.jpeg",
          alt: "More sunset views."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/sugarloaf10.jpeg",
          alt: "Cable car / mountain memory."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/sugarloaf11.jpeg",
          alt: "Final Sugarloaf photo from the day."
        }
      ]
    },
    {
      type: "heading",
      level: 2,
      content: "Hostel People and Botanical Garden"
    },
    {
      type: "paragraph",
      content: "That night I came back to the hostel and met new people. I played Uno with Dirk, Sophia, and Henri. We stayed up late, discussed cultures, and had a lot of fun."
    },
    {
      type: "paragraph",
      content: "The next day I went to the Botanical Garden with them. More people joined too, including Rohit and Robert. The ticket was around R$80. The garden was fine, but the best part was still the people."
    },
    {
      type: "paragraph",
      content: "At night I met Connor, Summer, Nicholas, and a few others. Everyone was interesting in a different way. One thing that felt very new to me was how common gap years were for Europeans. Nicholas was from Germany, around twenty, and was on a two-year gap after high school. Sophia was working as a bartender to earn enough money to travel. Two women from England I met were also doing gap-year travel. Coming from India, this felt like a completely different life path."
    },
    {
      type: "paragraph",
      content: "I also heard a phone-snatching story from Nicholas. He was waiting for an Uber in Ilha Grande around 9 PM, opened his phone to check the remaining time, someone pushed him and stole it, and the Uber never came. Maybe the Uber was unrelated, maybe not, but the lesson was clear. Rio and nearby tourist routes are beautiful, but you cannot be careless with your phone, especially at night."
    },
    {
      type: "carousel",
      aspectRatio: 1.333333,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/bot1.jpeg",
          alt: "Botanical Garden visit."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/bot2.jpeg",
          alt: "Inside the garden."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/bot3.jpeg",
          alt: "Garden walkway / greenery."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/bot4.jpeg",
          alt: "More Botanical Garden photos."
        }
      ]
    },
    {
      type: "heading",
      level: 2,
      content: "Leaving Rio"
    },
    {
      type: "paragraph",
      content: "The next morning I woke up, packed, and left the hostel around 11. Before leaving, I did one last round near Ipanema and bought a few souvenirs."
    },
    {
      type: "paragraph",
      content: "The return journey was again long, with all window seats, all long flights, and almost thirty hours of travel. Rajeev sir and I did not have the same first flight, but we connected later."
    },
    {
      type: "paragraph",
      content: "Reaching Delhi airport felt like a fresh breeze. I had breakfast at Haldiram's and then took a cab to Kashmere Gate, barely catching the bus back to NIT Jalandhar."
    },
    {
      type: "carousel",
      aspectRatio: 1.333333,
      images: [
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/final1.jpeg",
          alt: "Leaving Rio / return journey."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/final2.jpeg",
          alt: "Flight back home."
        },
        {
          src: "https://artifacts.rishia.in/blurbs/iclr-2026-rio-de-janeiro/final3.jpeg",
          alt: "Back in India."
        }
      ]
    },
    {
      type: "heading",
      level: 2,
      content: "Things I Wish I Knew Before Going"
    },
    {
      type: "paragraph",
      content: "These are not universal truths, just things that would have helped me."
    },
    {
      type: "list",
      items: [
        "Turn on international roaming and SMS before leaving India. Card OTPs matter. Without them, even Uber can become difficult.",
        "Carry some small cash in local currency if possible. Big notes are hard to break, and small transport payments become awkward.",
        "Do not depend only on Uber. Rio is large, and repeated Uber rides from Ipanema to Riocentro become expensive.",
        "Learn the public-transport payment system early. Rio uses Jaé for municipal transport, and BRT/VLT style systems may not accept cash. Normal bus payment rules were changing while I was there, so check the latest official guidance before your trip.",
        "Use Moovit or a similar app for buses, but still verify direction manually. The same bus number in the wrong direction can waste a lot of time.",
        "Wave at buses clearly. In my experience, they do not always stop automatically.",
        "Learn basic Portuguese food words. `frango` is chicken, `ovo` is egg, `queijo` is cheese, `porco` is pork, `presunto` is ham, and `carne` often means meat or beef depending on context.",
        "If you avoid beef or pork, plan meals ahead. Chicken and egg options exist, but you may need to search.",
        "Rio gets dark early around April. Treat sunset as a real planning boundary.",
        "Keep your phone secure in public, especially while waiting for rides or standing near roads at night.",
        "For tourist places, book official tickets when possible. Christ the Redeemer and Sugarloaf are worth planning properly.",
        "Conference travel is not only about talks and posters. The people you meet in airports, buses, hostels, and food lines become part of the experience."
      ]
    },
    {
      type: "heading",
      level: 2,
      content: "Useful Links"
    },
    {
      type: "linkEmbed",
      title: "ICLR 2026 official site",
      content: "https://iclr.cc/",
      description: "conference information, venue, schedule, and official pages."
    },
    {
      type: "linkEmbed",
      title: "ICLR 2026 review-process statistics",
      content: "https://blog.iclr.cc/2026/03/31/a-retrospective-on-the-iclr-2026-review-process/",
      description: "official submission and acceptance numbers."
    },
    {
      type: "linkEmbed",
      title: "Rio City Hall transport updates",
      content: "https://en.prefeitura.rio/noticias/prefeitura-do-rio-detalha-mudancas-no-pagamento-dos-onibus-e-na-integracao-do-bilhete-unico-carioca/",
      description: "useful for checking Jaé and bus payment changes."
    },
    {
      type: "linkEmbed",
      title: "Trem do Corcovado official site",
      content: "https://www.tremdocorcovado.rio/",
      description: "official train route for Christ the Redeemer."
    },
    {
      type: "linkEmbed",
      title: "Sugarloaf / Bondinho official ticket page",
      content: "https://bondinho.com.br/en/ingresso-bondinho",
      description: "official cable car ticket and route information."
    },
    {
      type: "linkEmbed",
      title: "ICLR 2026 affiliation analysis project",
      content: "https://github.com/DmytroLopushanskyy/iclr2026-affiliations",
      description: "community analysis of accepted-paper affiliations; useful context, but not official ICLR statistics."
    },
    {
      type: "heading",
      level: 2,
      content: "Final Thought"
    },
    {
      type: "paragraph",
      content: "This trip was chaotic, expensive in unexpected places, confusing because of language and transport, and tiring because of the long flights. But it was also one of the most valuable experiences I have had."
    },
    {
      type: "paragraph",
      content: "I went from forgetting my poster in India to presenting at ICLR in Brazil. I learned how to move around Rio by making mistakes. I met researchers, students, booth people, travelers, and strangers who helped me when they did not have to. I saw Christ the Redeemer, watched the sunset from Sugarloaf, and wrote NITJ on a board at one of the biggest ML conferences in the world."
    },
    {
      type: "paragraph",
      content: "That combination is hard to summarize cleanly. Maybe that is why the raw notes were messy in the first place."
    }
  ]
},
{
  id: 'cisco-interview',
  title: 'My interview experience with Cisco',
  subtitle: 'Campus hiring in September 2026, from the OA to the final HR round.',
  description: 'A personal account of Cisco campus hiring in September 2026, from the OA through the technical, managerial, and HR rounds.',
  slug: 'cisco-interview',
  cover: 'blue',
  publishedDate: '2026-09-29',
  tags: ['Cisco', 'Interview', 'Campus hiring'],
  category: 'experience',
  status: 'published',
  socialImage: 'https://artifacts.rishia.in/blurbs/cisco-interview/cisco-attrition.png',
  content: [
    {
      type: 'paragraph',
      content: 'This is my experience with Cisco\'s campus hiring in September 2026, from the OA to the final HR round. I got in, and I am really grateful.'
    },
    {
      type: 'heading',
      level: 2,
      content: 'The OA'
    },
    {
      type: 'paragraph',
      content: 'First round was the OA. It was tough, with 20 or so MCQs, 2 coding problems, and some subjective problems. I somehow cleared it.'
    },
    {
      type: 'paragraph',
      content: 'I don\'t know the exact number, but I\'d guess tens of thousands of people gave this OA, maybe more, and only 75 and 87 were shortlisted for the two interview lots. The lots were on 8 and 11 September. Mine was on the 8th. 3 interviews were scheduled. The 1st was Technical, then a managerial one, and finally the HR/ETR round.'
    },
    {
      type: 'heading',
      level: 2,
      content: 'What was new this year'
    },
    {
      type: 'paragraph',
      content: 'This year there was an addition to the standard Cisco hiring process. We were emailed 2 problem statements to choose from. They were simple, and we were asked to use AI tools and agents to make it, and document our prompts and the decisions we took while using AI.'
    },
    {
      type: 'paragraph',
      content: 'I picked the College Event Certificate Eligibility Board, where you build a small app that adds up participants\' activity points by category and shows who is eligible for a certificate. The second problem was almost the same, just a different scenario.'
    },
    {
      type: 'paragraph',
      content: 'In the assignment brief, they also mentioned that they might ask us to make edits on the spot using AI, to see how we use AI. In my case, they never asked.'
    },
    {
      type: 'paragraph',
      content: 'We were also asked to make an inclusive resume. They gave us a template and asked us to remove name, college, CGPA, languages we spoke, or any other personal identifier. After submitting that, we were asked to join a Webex space.'
    },
    {
      type: 'paragraph',
      content: 'Here is the resume I submitted:'
    },
    {
      type: 'linkEmbed',
      title: 'Inclusive resume',
      content: 'https://artifacts.rishia.in/blurbs/cisco-interview/CC7141.pdf',
      description: 'The resume submitted for the Cisco process.'
    },
    {
      type: 'heading',
      level: 2,
      content: 'How I prepared'
    },
    {
      type: 'paragraph',
      content: 'I had 3 days. I brushed up some OOPs, CN and OS concepts, and then made my resume properly, with no overstatements. Finally, I revised some DSA PYQs. That\'s it.'
    },
    {
      type: 'paragraph',
      content: 'I obviously prepped much more for the AI assignment, as it was required, and I thought the interview would focus a lot on it. In the actual interview, they asked just 1-2 questions and went through it for about 5 mins at the end.'
    },
    {
      type: 'heading',
      level: 2,
      content: 'Technical round'
    },
    {
      type: 'paragraph',
      content: 'Mine was at 9:30 in the morning. The interviewer was a guy with 6-7 years of experience at Cisco.'
    },
    {
      type: 'paragraph',
      content: 'We started with an introduction. I thought he would go to my publications or experiences, which covered like 60% of the resume, but he went for the projects I mentioned. I had just mentioned one. He kept asking about the details and some scenarios, and he was genuinely interested and curious. We discussed this for 15-20 mins. Then he asked about the courses in my curriculum, if AI was part of it, which courses I was most intrigued by, and if I liked CN or how I was in CN.'
    },
    {
      type: 'paragraph',
      content: 'Next he asked some DSA problems. I was expecting harder, but they were very standard problems and common Cisco PYQs. He asked me the approach for Longest Common Subsequence (2D DP), and the code to reverse a linked list (??). Then he started asking OS, specifically page faults, virtual memory, MMU, segmentation, paging, and some very standard concepts.'
    },
    {
      type: 'paragraph',
      content: 'Then, at the end, he asked me to open the assignment we had made. He was already impressed by the architecture, and asked some normal questions like why this font on the website, lmao. Good for me, I knew all the nuances of what I built.'
    },
    {
      type: 'paragraph',
      content: 'After the interview, I asked him which team he works on and what exactly the team does.'
    },
    {
      type: 'paragraph',
      content: 'That\'s it. It was 50 mins, and it went really really well. Not at a single point did I feel it was going south.'
    },
    {
      type: 'paragraph',
      content: 'Then some people were dropped from the Webex space and listed as rejected on the spot (like 10-15), and meanwhile I got another interview call.'
    },
    {
      type: 'heading',
      level: 2,
      content: 'Second round'
    },
    {
      type: 'paragraph',
      content: 'The person was older, with 20+ years of experience at Cisco. We started with how the previous interview went.'
    },
    {
      type: 'paragraph',
      content: 'This interview was very random and resume based. I wouldn\'t say it was purely managerial, but it had a hint of it. It was mostly general or resume-linked technical questions, mostly open ended. They were trying to see why certain decisions were taken, whether projects were collaborative, and so on. I figured I had better diplomatic skills than I thought 😛. It went for some 45 minutes, less nuanced, but technical only.'
    },
    {
      type: 'paragraph',
      content: 'I asked him for a review of how the interview went. He said it was great and I had passed all the parameters he had on his paper, and that he would connect me with HR soon.'
    },
    {
      type: 'heading',
      level: 2,
      content: 'HR round'
    },
    {
      type: 'paragraph',
      content: 'Finally another bunch of people were rejected, so from 75 starting people we went down to 38 who attended the final HR call. I was expecting a standard long HR interview with scenarios, company values and what not, but it was quick, just 10 mins. They confirmed my college, asked if I was willing to relocate, how the interviews and OA were, and some basic questions. That\'s it.'
    },
    {
      type: 'heading',
      level: 2,
      content: 'Results'
    },
    {
      type: 'paragraph',
      content: 'I got the results on the 26th, and I got in. I am really grateful.'
    },
    {
      type: 'paragraph',
      content: 'From some sources I figured that in the 11th drive, people went down from 87 to 50.'
    },
    {
      type: 'paragraph',
      content: 'Assuming the number of people hired would finally be 70% or so, they might have hired 55-60 people. I\'m basing this on my college. 3 people interviewed, 2 went till the HR round, and 1 was dropped in technical. It\'s a small sample space, but 70% seems a fair number to consider.'
    },
    {
      type: 'image',
      content: 'https://artifacts.rishia.in/blurbs/cisco-interview/cisco-attrition.png',
      alt: 'Cisco hiring: candidates remaining per drive'
    },
    {
      type: 'paragraph',
      content: 'Thanks to y\'all for helping along. [@chahatkesh](https://twitter.com/chahatkesh), [@cneuralnetwork](https://twitter.com/cneuralnetwork), and [@offsidetwt](https://twitter.com/offsidetwt).'
    }
  ]
},
{
  "id": "my-ijcai-ecai-2026-and-germany-experience-in-bremen",
  "title": "My IJCAI–ECAI 2026 and Germany Experience in Bremen",
  "subtitle": "Two research presentations, a last-minute proxy talk, two awards, a lot of people, and a week of figuring out Bremen in between all of it.",
  "description": "Two research presentations, a last-minute proxy talk, two awards, a lot of people, and a week of figuring out Bremen in between all of it.",
  "slug": "my-ijcai-ecai-2026-and-germany-experience-in-bremen",
  "cover": "clay",
  "publishedDate": "2026-10-03",
  "tags": [],
  "category": "experience",
  "status": "published",
  "content": [
    {
      "type": "paragraph",
      "content": "IJCAI–ECAI 2026 was very different from my [ICLR 2026 trip to Rio de Janeiro](https://rishia.in/blurb/iclr-2026-rio-de-janeiro) a few months earlier."
    },
    {
      "type": "paragraph",
      "content": "At ICLR, I was presenting one workshop paper, it was my first major international research conference, and a lot of the experience was simply figuring out how international conference travel worked. I had forgotten my printed poster before even reaching Delhi last time, had to get another one printed while my bus was on the way, and then spent half the trip figuring out buses, cash, Portuguese, and food in Rio."
    },
    {
      "type": "paragraph",
      "content": "This time I was slightly more prepared. For one thing, I remembered the posters 😂"
    },
    {
      "type": "paragraph",
      "content": "More importantly, I was going to Bremen with two different pieces of work to present. ICFD-31k, our work on real-time conversational fraud detection, had been accepted to the AI for Social Good Special Track at IJCAI–ECAI 2026 and was part of the main conference proceedings. My other work, ScopeBench-PR, on whether LLM reviewers actually respect the stated scope of a research paper, had been accepted to GlobalSouthAI @ IJCAI–ECAI 2026."
    },
    {
      "type": "paragraph",
      "content": "I had also received an IJCAI–AIJ grant, which made attending significantly easier, and I am really thankful to the Grants Chair for selecting me."
    },
    {
      "type": "paragraph",
      "content": "Another thing I did differently was emailing almost everyone before the conference, because I had access to all the authors and affiliations listed on 2026.ijcai.org. A surprising number of people replied."
    },
    {
      "type": "paragraph",
      "content": "Some conversations never happened because conference schedules are chaotic, but several people I met in Bremen were people I had already spoken to through those emails. That made the conference feel very different from arriving completely cold."
    },
    {
      "type": "paragraph",
      "content": "Officially, IJCAI–ECAI 2026 ran from August 15 to 21 in Bremen. Workshops and tutorials were from August 15–17, and the main technical conference ran from August 18–21."
    },
    {
      "type": "heading",
      "content": "Jalandhar to Delhi, Again",
      "level": 3
    },
    {
      "type": "paragraph",
      "content": "I started from Jalandhar and took the bus towards Delhi. Now this route is too familiar, it's like every month on average now."
    },
    {
      "type": "paragraph",
      "content": "My flight was with Turkish Airlines. The outbound itinerary was Delhi to Istanbul to Bremen."
    },
    {
      "type": "paragraph",
      "content": "There is a strange point during these trips where the conference still feels abstract. You have spent months working on the paper, then months waiting for reviews, camera-ready deadlines, registration, figuring out funding, visas, reimbursements, hotels, and flights. You know intellectually that you are going to IJCAI, but until you are sitting at the airport with a poster tube beside you, it does not completely register."
    },
    {
      "type": "paragraph",
      "content": "I boarded the Turkish Airlines flight to Istanbul. The first leg was fairly straightforward. After landing at Istanbul Airport, I had roughly five hours of transit before the Bremen flight. (The food on Turkish was way better than what I had on ITA Airways to Rio)\n\nIstanbul Airport is enormous. Five hours sounds like a lot when you see it on an itinerary, but once you walk around, find the gate, get something to drink, and sit for a while, it disappears surprisingly quickly.\n\nI tried a few Turkish drinks and spent the rest of the time waiting near the departure area."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790896181897_WhatsApp_Image_2026-10-02_at_04.38.34.jpeg",
      "alt": "Turkish lemonade"
    },
    {
      "type": "paragraph",
      "content": "While waiting for the Bremen flight, I started talking to a guy who was also travelling to Bremen. His name was João, and he was Brazilian, from São Paulo. That immediately gave us something to talk about because my previous international trip had been to Brazil for ICLR. I had spent a week in Rio, and passed through São Paulo Airport."
    },
    {
      "type": "paragraph",
      "content": "So suddenly, in Istanbul Airport, I was discussing Brazil with a Brazilian guy while both of us were going to Germany. He was also travelling for a conference, although not IJCAI. His event was connected to Constructor University Bremen."
    },
    {
      "type": "paragraph",
      "content": "There were also a few Pakistani guys around us who were travelling to the same university/event, so by the time we boarded, there was already a small group of people heading towards Bremen.\n\nJoão turned out to be a full-time engineer at Amazon. His plan was much more ambitious than mine. Instead of simply attending the conference and flying back, he wanted to travel around Germany afterwards. For that, he had rented a car. It was a BMW Series 4."
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790896820973_WhatsApp_Image_2026-10-02_at_04.46.50.jpeg",
          "alt": "Rental BMW"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790896873277_WhatsApp_Image_2026-10-02_at_04.50.50.jpeg",
          "alt": "Parking assist"
        }
      ],
      "caption": "João’s BMW"
    },
    {
      "type": "paragraph",
      "content": "After landing in Bremen, we realised that our hotels were only around 200 metres apart. So naturally, he dropped me off.\nBy around 8 PM, I had reached MEININGER Bremen Hauptbahnhof, where I was staying. The hotel was almost beside Bremen Central Station, which turned out to be one of the most convenient possible locations for this conference.\n\nThe main conference venue was near the station, the Opening Reception was beside it, trams were everywhere, and getting to the University of Bremen was simple."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897010038_WhatsApp_Image_2026-10-02_at_04.52.57.jpeg",
      "alt": "Bremen Hauptbahnhof"
    },
    {
      "type": "paragraph",
      "content": "There was someone I already planned to meet that evening: Sohel from IIIT Delhi. He was a PhD student, and we had spoken before coming to Bremen. I met him soon after checking in.\n\nHe suggested there were some döner places, and compared with many other European food options, döner was probably one of the easiest ways to get a proper meal without spending a ridiculous amount.\n\nJoão came back with the car, and we decided to explore Bremen a little. Neither of us really knew the city yet, so the plan was basically Google Maps and improvisation. We drove towards the city centre and then walked around the old part of Bremen near the River Weser.\n\nThere seemed to be some kind of festival or public event happening that night. There were people around, lights, activity near the river, and considerably more life than I expected from Bremen based on what I had imagined before travelling there.\nBremen is not a huge city. It also does not feel overwhelming in the way Rio did. The city centre was extremely walkable, and a lot of the important places were fairly close to one another."
    },
    {
      "type": "carousel",
      "aspectRatio": 1.333333,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897411345_WhatsApp_Image_2026-10-02_at_04.59.05_1_.jpeg",
          "alt": "Weser after dark"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897412622_WhatsApp_Image_2026-10-02_at_04.59.05_2_.jpeg",
          "alt": "Blue-lit facade"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897413496_WhatsApp_Image_2026-10-02_at_04.59.05_3_.jpeg",
          "alt": "Shield-bearing statue"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897414586_WhatsApp_Image_2026-10-02_at_04.59.05_4_.jpeg",
          "alt": "Thumbs-up snapshot"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897415589_WhatsApp_Image_2026-10-02_at_04.59.05_5_.jpeg",
          "alt": "Town Musicians bronze"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897416469_WhatsApp_Image_2026-10-02_at_04.59.05.jpeg",
          "alt": "Weser bridge lights"
        }
      ],
      "caption": "Bremen after dark"
    },
    {
      "type": "heading",
      "content": "August 16, A Free Day and a Presentation I Suddenly Had to Make",
      "level": 3
    },
    {
      "type": "paragraph",
      "content": "The next day was August 16. This was still part of the workshop/tutorial period. The main IJCAI technical conference had not started yet; workshops and tutorials were being held at the University of Bremen from August 15–17.\n\nFor me, the day was mostly free. There were workshops happening, but none that I was particularly interested in attending for the full day. I had another problem anyway.\n\nMy ScopeBench-PR presentation at GlobalSouthAI was supposed to be the next morning. Originally, I had been expecting something closer to a poster presentation. Then we were told that the accepted works would instead be presented as short lightning talks. So now I needed actual slides and a proper short presentation, and now, like this, I'm stuck to making a PPT now, in Germany, wow.\n\nThe GlobalSouthAI event was only half a day, and the programme included lightning talks, invited talks, a 3-Minute Presentation competition, and awards. It was scheduled for the morning of August 17.\n\nI did not want to spend the entire day inside the hotel, though. Sohel and I took a few hours out and went exploring. We walked around Bremen for something like four hours."
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897912095_WhatsApp_Image_2026-10-02_at_05.07.00_1_.jpeg",
          "alt": "Bronze piglets"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897913448_WhatsApp_Image_2026-10-02_at_05.07.00_2_.jpeg",
          "alt": "Old town facades"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897914645_WhatsApp_Image_2026-10-02_at_05.07.00_3_.jpeg",
          "alt": "Cathedral square"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897915747_WhatsApp_Image_2026-10-02_at_05.07.00_4_.jpeg",
          "alt": "Market square"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897916783_WhatsApp_Image_2026-10-02_at_05.07.00_5_.jpeg",
          "alt": "Brick-wall sculpture"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897917838_WhatsApp_Image_2026-10-02_at_05.07.00_6_.jpeg",
          "alt": "Tiny blue car"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897919098_WhatsApp_Image_2026-10-02_at_05.07.00_7_.jpeg",
          "alt": "Weser waterfront"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897920435_WhatsApp_Image_2026-10-02_at_05.07.00_8_.jpeg",
          "alt": "Sunset stroll"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790897921207_WhatsApp_Image_2026-10-02_at_05.07.00.jpeg",
          "alt": "Old windmill"
        }
      ],
      "caption": "Bremen on foot"
    },
    {
      "type": "paragraph",
      "content": "So after this, rest of the evening went back into checking the slides and making sure I could explain the work without getting stuck.\n\nThe trip had officially started."
    },
    {
      "type": "heading",
      "content": "August 17, GlobalSouthAI",
      "level": 3
    },
    {
      "type": "paragraph",
      "content": "August 17 was the first day on which I actually had to present something.\n\nGlobalSouthAI @ IJCAI–ECAI 2026 was held from 9:00 AM to 12:30 PM at the SFG-Welcome Center Meeting Room in Bremen. Tram 6 went towards the university, took that.\n\nI reached the venue with only around five minutes to spare. Efficient, technically. Recommended, probably not.\n\nFinding the room itself also took some effort. University campuses in EU are not simple."
    },
    {
      "type": "carousel",
      "aspectRatio": 1.333333,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790899003936_WhatsApp_Image_2026-10-02_at_05.26.09.jpeg",
          "alt": "Bremen campus"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790899005431_WhatsApp_Image_2026-10-02_at_05.26.10.jpeg",
          "alt": "Sponsor backdrop"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790899137637_WhatsApp_Image_2026-10-02_at_05.28.17_1_.jpeg",
          "alt": "Workshop room"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790899138592_WhatsApp_Image_2026-10-02_at_05.28.17.jpeg",
          "alt": "Conference badge"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790899139425_WhatsApp_Image_2026-10-02_at_05.28.18.jpeg",
          "alt": "SFG entrance"
        }
      ],
      "caption": "Finding the room"
    },
    {
      "type": "paragraph",
      "content": "There were talks, presentations, and people from a number of different places.\n\nMy talk was on: Do LLM Reviewers Respect Scope? ScopeBench-PR: A Benchmark for Scope Fairness in Peer Review"
    },
    {
      "type": "carousel",
      "aspectRatio": 0.752344,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790899179710_WhatsApp_Image_2026-10-02_at_05.28.18_1_.jpeg",
          "alt": "ScopeBench-PR talk"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790899180586_WhatsApp_Image_2026-10-02_at_05.28.18_2_.jpeg",
          "alt": "Workshop audience"
        }
      ],
      "caption": "ScopeBench-PR session"
    },
    {
      "type": "paragraph",
      "content": "The presentation went well.\n\nAfter that, I started meeting people I had already been talking to through email, organizers and speakers; some of them were Prof. Mariana Macedo, Yutong Zhou, Saurabh Deshpande, Nima Thing, and Donald Aadithiyan.\n\nAside from the workshop, people I met were Rishabh Jakhar, Yash Saxena, Tirthajit Baruah, Srinivas Rana, Adrien Sardi, Prajvi Saxena, and Priyanshu Vij.\n\nRishabh was doing his PhD at Maastricht University in the Netherlands. Priyanshu was working at BlackRock while also doing independent research. We started talking, and over the next few days, Rishabh and Priyanshu became two of the people I spent the most time with at the conference."
    },
    {
      "type": "paragraph",
      "content": "Another part of GlobalSouthAI was the 3-Minute Presentation competition, or 3MT. The format is intentionally restrictive. You have only three minutes, essentially one static slide, and you need to explain the entire idea clearly enough that someone who has not spent months on the project can still understand why it matters.\nI ended up receiving Best Paper Presentation for ScopeBench-PR, and then I was also announced as the runner-up in the 3MT competition."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790899520928_WhatsApp_Image_2026-10-02_at_05.28.18_3_.jpeg",
      "alt": "GlobalSouthAI crew"
    },
    {
      "type": "paragraph",
      "content": "Then I also met Sukriti Tiwari (Master's in MU, Pune) and Dr. Nidhi Goyal, who were from India and were also around attending another workshop."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790899605643_WhatsApp_Image_2026-08-26_at_18.46.31.jpeg",
      "alt": "Workshop encounters"
    },
    {
      "type": "paragraph",
      "content": "After GlobalSouthAI, I attended some tutorials and spent more time around the University of Bremen."
    },
    {
      "type": "paragraph",
      "content": "That evening was the official IJCAI–ECAI Opening Reception and the venue was the Übersee-Museum Bremen, directly beside Bremen Central Station.\n\nThe museum was an interesting place for a conference reception."
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790975355116_WhatsApp_Image_2026-10-03_at_02.38.11.jpeg",
          "alt": "Museum entrance"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790975350217_WhatsApp_Image_2026-10-03_at_02.38.11_1_.jpeg",
          "alt": "Hanging jerseys"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790975352045_WhatsApp_Image_2026-10-03_at_02.38.11_2_.jpeg",
          "alt": "Sharks overhead"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790975353080_WhatsApp_Image_2026-10-03_at_02.38.11_3_.jpeg",
          "alt": "Reception crowd"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790975354092_WhatsApp_Image_2026-10-03_at_02.38.11_4_.jpeg",
          "alt": "Carved figures"
        }
      ],
      "caption": "Museum reception"
    },
    {
      "type": "heading",
      "content": "August 18, Start of the Main Conference",
      "level": 3
    },
    {
      "type": "paragraph",
      "content": "The main IJCAI–ECAI technical programme began on August 18. The venue shifted from the University of Bremen to the Congress Centrum Bremen, or CCB, beside the MESSE BREMEN complex again really close to Central Station."
    },
    {
      "type": "carousel",
      "aspectRatio": 1.333333,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790975663030_WhatsApp_Image_2026-10-03_at_02.43.04.jpeg",
          "alt": "ÖVB Arena"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790975659745_WhatsApp_Image_2026-10-03_at_02.43.04_1_.jpeg",
          "alt": "Conference talk"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790975661162_WhatsApp_Image_2026-10-03_at_02.43.04_2_.jpeg",
          "alt": "Messe grounds"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790975662081_WhatsApp_Image_2026-10-03_at_02.43.04_3_.jpeg",
          "alt": "Venue map"
        }
      ],
      "caption": "Main conference"
    },
    {
      "type": "paragraph",
      "content": "The conference opened that morning, followed by the first major talks and technical sessions.\n\nI attended parts of the opening programme, moved around between sessions, and spent a lot of time simply talking to people.\n\nI also met Prof. Ulas Bagci that day. He leads the Machine and Hybrid Intelligence Lab at Northwestern University. Me, him, and General Editor at Patterns Journal spent a good time talking. At some point during the conversation, he told me that one of his group's IJCAI papers needed someone to present it the following day. He asked me to present it.\n\nSo now, while still attending IJCAI, I suddenly had another presentation to prepare.\n\nAfter IJCAI, we stayed in contact, and I eventually started working with the Machine and Hybrid Intelligence Lab as a visiting scholar."
    },
    {
      "type": "linkEmbed",
      "title": "Rishi Ahuja, Machine and Hybrid Intelligence Lab",
      "content": "https://bagcilab.com/people/rishi-ahuja/",
      "description": "My page at Prof. Ulas Bagci's lab at Northwestern.",
      "domain": "bagcilab.com"
    },
    {
      "type": "paragraph",
      "content": "There was also a Diversity & Inclusion Lunch scheduled that day. I had booked it and planned to attend. The official venue was actually a very impressive, the Upper Town Hall inside Bremen Town Hall, at Am Markt 21, but spoilers, I was not able to find it.\n\nI went towards the city centre with other attendees. There were basically no useful boards directing us to the actual room. At first I assumed I was simply missing something obvious. Then I realised other people were also lost. Eventually there was a group of maybe ten or twenty conference attendees walking around trying to figure out where exactly the lunch was. Some of them were people studying in Bremen and even they could not figure it out.\n\nEventually we gave up and went back to the conference.\n\nWhat makes it slightly funnier in retrospect is that the event was apparently happening inside the historic Upper Town Hall while a group of registered IJCAI attendees was wandering around Bremen's city centre, unable to enter it :')"
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790976313851_WhatsApp_Image_2026-10-03_at_02.54.41.jpeg",
      "alt": "Lost in Bremen"
    },
    {
      "type": "paragraph",
      "content": "I also met Dr. Kushal Kanwar that day. He was like 2 Rishi numbers away, lol. He was a coauthor of my coauthor."
    },
    {
      "type": "paragraph",
      "content": "That same day I also met Prof. Sundong Kim from GIST (Gwangju Institute of Science and Technology). We ended up talking for about an hour about his work on Benchmarking and ARC-AGI. By the end, he encouraged me to apply for a funded research internship at GIST and told me to apply through the official website before the deadline and to include his name in my application. Nice :)"
    },
    {
      "type": "heading",
      "content": "August 19, Proxy Presentation",
      "level": 3
    },
    {
      "type": "paragraph",
      "content": "The next morning, the proxy-presentation situation had to be made official.\n\nWe checked with the IJCAI team and got approval for me to give the presentation on behalf of the authors."
    },
    {
      "type": "paragraph",
      "content": "Earlier that morning, I also had a meeting through EurAI's “Meet with a EurAI Fellow” activity. I had emailed Amanda Figueras, EurAI's Executive Secretary, a couple of days earlier asking if I could participate, mainly because I wanted some perspective on research careers and eventually pursuing a PhD."
    },
    {
      "type": "paragraph",
      "content": "She matched me with Prof. Roman Barták from Charles University in Prague, and we met at 11:10 AM in a separate room at the conference venue. We spoke for around 30 minutes about his research, the differences between research and academic culture in Europe, the US, and India, and more generally about what I should be thinking about at my stage as an undergraduate trying to continue in research. It was a really useful and relaxed conversation, and one of the meetings from the conference that I remembered quite well afterwards."
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790976650098_WhatsApp_Image_2026-10-03_at_02.59.07.jpeg",
          "alt": "Presenting the paper"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790976648586_WhatsApp_Image_2026-10-03_at_02.59.07_1_.jpeg",
          "alt": "Paper poster"
        }
      ],
      "caption": "Proxy presentation"
    },
    {
      "type": "paragraph",
      "content": "The presentation went well.\n\nAugust 19 was also the official Industry Day at IJCAI, so there was a lot happening around the exhibition floor in addition to the research programme."
    },
    {
      "type": "heading",
      "content": "Conference Banquet at Weserstadion",
      "level": 3
    },
    {
      "type": "paragraph",
      "content": "That evening was the conference banquet. It was at Weserstadion, the home stadium of SV Werder Bremen, in the stadium's VIP lounge."
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977095661_WhatsApp_Image_2026-10-03_at_03.07.50.jpeg",
          "alt": "Corner Apotheke"
        }
      ],
      "caption": "Near the stadium"
    },
    {
      "type": "paragraph",
      "content": "Rishabh, Priyanshu, and I were together. Because of my dietary preferences, there were not many things we actually wanted to eat. Some options existed, but overall the food was not particularly great for me.\n\nWe met more people there, particularly Dr. Ashish Kumar from BITS Dubai."
    },
    {
      "type": "carousel",
      "aspectRatio": 1.333333,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977270482_WhatsApp_Image_2026-10-03_at_03.10.26_2_.jpeg",
          "alt": "Pitchside photo"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977269148_WhatsApp_Image_2026-10-03_at_03.10.26_1_.jpeg",
          "alt": "From the stands"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977272327_WhatsApp_Image_2026-10-03_at_03.10.26.jpeg",
          "alt": "Banquet plate"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977271327_WhatsApp_Image_2026-10-03_at_03.10.26_3_.jpeg",
          "alt": "Weserstadion at dusk"
        }
      ],
      "caption": "Stadium banquet"
    },
    {
      "type": "paragraph",
      "content": "After some time, a few of us basically agreed that we were still hungry. So we did the logical thing while attending an international AI conference banquet inside a German football stadium.\n\nWe went looking for a Punjabi dhaba. And somehow we actually found one, and the guy there was from Jalandhar of all places. The food was excellent, though. Probably one of the best meals I had during the entire Germany trip."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977424822_WhatsApp_Image_2026-10-03_at_03.10.26_4_.jpeg",
      "alt": "Punjabi Dhaba"
    },
    {
      "type": "paragraph",
      "content": "After eating, we walked back, and when I say walked back, I mean something like a two-hour walk; it turned into another one of those conversations where the walk becomes secondary."
    },
    {
      "type": "heading",
      "content": "August 20, ICFD-31k Presentation Day",
      "level": 3
    },
    {
      "type": "paragraph",
      "content": "That day was my presentation. I got ready and headed to the venue and, continuing the tradition from GlobalSouthAI, I arrived extremely close to my presentation time, something like five minutes before.\nI found the room, got everything ready, and went up for the presentation."
    },
    {
      "type": "carousel",
      "aspectRatio": 1.333333,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977686937_WhatsApp_Image_2026-10-03_at_03.17.36.jpeg",
          "alt": "ICFD-31k introduction"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977684166_WhatsApp_Image_2026-10-03_at_03.17.36_1_.jpeg",
          "alt": "Phone scam harms"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977685241_WhatsApp_Image_2026-10-03_at_03.17.36_2_.jpeg",
          "alt": "Benchmark components"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977686065_WhatsApp_Image_2026-10-03_at_03.17.36_3_.jpeg",
          "alt": "Streaming results"
        }
      ],
      "caption": "ICFD-31k presentation"
    },
    {
      "type": "paragraph",
      "content": "The talk and Q&A went well."
    },
    {
      "type": "paragraph",
      "content": "Later in the afternoon came the poster presentation in Hall 4. I put up the poster and spent the session explaining the work repeatedly."
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977893315_WhatsApp_Image_2026-10-03_at_03.20.32.jpeg",
          "alt": "Poster conversations"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977894258_WhatsApp_Image_2026-10-03_at_03.20.33_1_.jpeg",
          "alt": "Hall refreshments"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977895247_WhatsApp_Image_2026-10-03_at_03.20.33_2_.jpeg",
          "alt": "Arena frontage"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977896212_WhatsApp_Image_2026-10-03_at_03.20.33_3_.jpeg",
          "alt": "Conference peers"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790977897159_WhatsApp_Image_2026-10-03_at_03.20.33.jpeg",
          "alt": "Poster display"
        }
      ],
      "caption": "Evening poster session"
    },
    {
      "type": "paragraph",
      "content": "By this point, almost all of my formal responsibilities for the trip were done."
    },
    {
      "type": "paragraph",
      "content": "That evening was the official Student Reception. The venue was Alte Werft, in Bremen's Überseestadt harbour district. It was an old industrial-style venue with shipping and maritime elements rather than a formal conference hall, so it felt completely different from the Congress Centrum or the banquet."
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790978181469_WhatsApp_Image_2026-10-03_at_03.24.58.jpeg",
          "alt": "Alte Werft entrance"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790978177201_WhatsApp_Image_2026-10-03_at_03.24.58_1_.jpeg",
          "alt": "Beanbag corner"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790978178362_WhatsApp_Image_2026-10-03_at_03.24.58_2_.jpeg",
          "alt": "Bremen shipping posters"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790978179639_WhatsApp_Image_2026-10-03_at_03.24.58_3_.jpeg",
          "alt": "Old shipping routes"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790978180578_WhatsApp_Image_2026-10-03_at_03.24.58_4_.jpeg",
          "alt": "Red-lit metal hall"
        }
      ],
      "caption": "Student reception venue (Alte Werft)"
    },
    {
      "type": "paragraph",
      "content": "By this point, Priyanshu had already left, and the group of people I had been spending time with throughout the conference was slowly changing as everyone started finishing their presentations and making their own travel plans."
    },
    {
      "type": "paragraph",
      "content": "The Student Reception itself was much more casual than the banquet the previous evening. There was food, music, and students from different universities sitting around and talking without the more formal atmosphere of the main conference.\nI was there with Rishabh, Taha, and Kabir, another final-year undergraduate I had met earlier during the conference."
    },
    {
      "type": "carousel",
      "aspectRatio": 1.333333,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790978430463_WhatsApp_Image_2026-10-03_at_03.30.09.jpeg",
          "alt": "Reception lights"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790978429304_WhatsApp_Image_2026-10-03_at_03.30.09_1_.jpeg",
          "alt": "Purple crowd"
        }
      ],
      "caption": "DJ and Dance"
    },
    {
      "type": "paragraph",
      "content": "Unfortunately, we eventually arrived at roughly the same conclusion we had reached at the banquet the previous night, that the food was not really doing it for us. So once again, we left an official IJCAI event in search of something else to eat."
    },
    {
      "type": "paragraph",
      "content": "We found a Napoli pizza place."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790978549154_WhatsApp_Image_2026-10-03_at_03.31.42.jpeg",
      "alt": "Bremen after rain"
    },
    {
      "type": "paragraph",
      "content": "Somewhere in all of this, I also managed to leave my umbrella behind, which I only realised later. Considering how expensive each meal I was eating was, the umbrella felt like nothing; it was 300 Rs. So it was fine :')\n\nAfter eating, Taha and Kabir eventually headed their own way, which left just Rishabh and me walking back towards our hotels, and, once again, we decided to walk rather than figure out transport."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790978703288_WhatsApp_Image_2026-10-03_at_03.34.47.jpeg",
      "alt": "Devils Abode?"
    },
    {
      "type": "paragraph",
      "content": "By then we had already spent several days together, so the walk back turned into another long conversation. \nThat more or less concluded my final big conference day."
    },
    {
      "type": "heading",
      "content": "August 21, The Last Day of IJCAI",
      "level": 3
    },
    {
      "type": "paragraph",
      "content": "August 21 was the final day of IJCAI–ECAI.\nAfter several days of constantly preparing something, reaching venues just in time, attending receptions, and then staying out late with people from the conference, I finally had a morning where there was nothing I absolutely had to be at, so I slept a little late.\n\nI reached the conference later than usual and spent some time around the venue, attending parts of the remaining programme and meeting people for what was now probably the last time during the trip."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790979154161_WhatsApp_Image_2026-10-03_at_03.42.08.jpeg",
      "alt": "Closing ceremony"
    },
    {
      "type": "paragraph",
      "content": "The atmosphere on the final day was obviously different. Now people were already leaving.\n\nThe closing programme was in the afternoon, so I did not stay at the venue for very long afterwards.\n\nAnd since there were no more things to look at, we decided to use the remaining daylight to see Bremen properly one more time. This time I went out with Dr. Kushal Kanwar, Dr. Ashish Kumar, and Rishabh; the four of us headed back towards the city centre."
    },
    {
      "type": "carousel",
      "aspectRatio": 1.333333,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790979317332_WhatsApp_Image_2026-10-03_at_03.42.09.jpeg",
          "alt": "Waterside Path"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790979306994_WhatsApp_Image_2026-10-03_at_03.42.09_2_.jpeg",
          "alt": "Ornate Facade"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790979306015_WhatsApp_Image_2026-10-03_at_03.42.09_1_.jpeg",
          "alt": "Tree Trunk"
        }
      ],
      "caption": "One last wander"
    },
    {
      "type": "paragraph",
      "content": "We eventually stopped at another Indian restaurant for food, and then we went towards the River Weser, and for most of the rest of the evening, that is basically where we stayed."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790979424286_WhatsApp_Image_2026-10-03_at_03.42.09_3_.jpeg",
      "alt": "Bombay Blood in Bremen?"
    },
    {
      "type": "paragraph",
      "content": "That was a nice way for IJCAI to end. But I still had one completely free day left in Germany, and Rishabh and I came to the conclusion that I should travel to Cologne instead of Hamburg, which I had initially intended to do. \n\nThe next morning, I would take an ICE to Cologne."
    },
    {
      "type": "heading",
      "content": "August 22, Cologne",
      "level": 3
    },
    {
      "type": "paragraph",
      "content": "I booked an ICE from Bremen and left in the morning (65 euros!)."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790979807420_WhatsApp_Image_2026-10-03_at_03.52.59.jpeg",
      "alt": "Train to Cologne"
    },
    {
      "type": "paragraph",
      "content": "I arrived at Köln Hauptbahnhof, and the first thing you see when you come out of the station is the Cologne Cathedral. I had obviously seen pictures of it before, but the scale is very difficult to understand until you are actually standing in front of it. It completely dominates the area around the station, and the amount of detail in the building is almost ridiculous when you look at it up close."
    },
    {
      "type": "video",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790979955337_WhatsApp_Video_2026-10-03_at_03.54.56.mp4",
      "poster": "/images/video-posters/1790979955337.webp",
      "durationSeconds": 11.36,
      "alt": "Cathedral first look"
    },
    {
      "type": "carousel",
      "aspectRatio": 1.333333,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790979981422_WhatsApp_Image_2026-10-03_at_03.55.22.jpeg",
          "alt": "Cathedral facade"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790979980549_WhatsApp_Image_2026-10-03_at_03.55.22_1_.jpeg",
          "alt": "Courtyard fountain"
        }
      ],
      "caption": "Cologne cathedral"
    },
    {
      "type": "paragraph",
      "content": "I spent quite a while around the cathedral, looking at it from different sides and going inside. After that, I decided to go inside and climb the South Tower. The climb was much longer than I expected, with what felt like an endless spiral staircase. You could see a huge part of Cologne from above, including the Rhine, the railway bridge, and the city stretching out in every direction."
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980338453_WhatsApp_Image_2026-10-03_at_04.00.09.jpeg",
          "alt": "Nave interior"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980337423_WhatsApp_Image_2026-10-03_at_04.00.09_1_.jpeg",
          "alt": "Golden crucifix"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980339342_WhatsApp_Image_2026-10-03_at_04.00.10_1_.jpeg",
          "alt": "Carved altar"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980340235_WhatsApp_Image_2026-10-03_at_04.00.10_2_.jpeg",
          "alt": "Stained glass"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980341379_WhatsApp_Image_2026-10-03_at_04.00.10_3_.jpeg",
          "alt": "Stone relief"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980342255_WhatsApp_Image_2026-10-03_at_04.00.10_4_.jpeg",
          "alt": "Gilded shrine"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980343287_WhatsApp_Image_2026-10-03_at_04.00.10_5_.jpeg",
          "alt": "Vaulted ceiling"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980344165_WhatsApp_Image_2026-10-03_at_04.00.10_6_.jpeg",
          "alt": "Staff-bearing statue"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980377924_WhatsApp_Image_2026-10-03_at_04.00.10.jpeg",
          "alt": "Window statue"
        }
      ],
      "caption": "Stone and glass"
    },
    {
      "type": "video",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980430624_WhatsApp_Video_2026-10-03_at_04.00.11_4_.mp4",
      "poster": "/images/video-posters/1790980430624.webp",
      "durationSeconds": 54.73,
      "alt": "Inside the cathedral"
    },
    {
      "type": "video",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980442113_WhatsApp_Video_2026-10-03_at_04.00.11_5_.mp4",
      "poster": "/images/video-posters/1790980442113.webp",
      "durationSeconds": 6.13,
      "alt": "Cathedral stroll"
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980473961_WhatsApp_Image_2026-10-03_at_04.00.10_8_.jpeg",
          "alt": "Cologne Cathedral"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980472848_WhatsApp_Image_2026-10-03_at_04.00.10_7_.jpeg",
          "alt": "Fountain in square"
        }
      ],
      "caption": "Around the cathedral"
    },
    {
      "type": "video",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980499449_WhatsApp_Video_2026-10-03_at_04.00.11_6_.mp4",
      "poster": "/images/video-posters/1790980499449.webp",
      "durationSeconds": 9.59,
      "alt": "Cathedral square buzz"
    },
    {
      "type": "video",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980513565_WhatsApp_Video_2026-10-03_at_04.00.11_3_.mp4",
      "poster": "/images/video-posters/1790980513565.webp",
      "durationSeconds": 11.17,
      "alt": "Looking up again"
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980621554_WhatsApp_Image_2026-10-03_at_04.06.16_3_.jpeg",
          "alt": "Cathedral over Rhine"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980622664_WhatsApp_Image_2026-10-03_at_04.06.16_4_.jpeg",
          "alt": "Cologne rooftops"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980618877_WhatsApp_Image_2026-10-03_at_04.06.16_1_.jpeg",
          "alt": "Cathedral roofwork"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980620210_WhatsApp_Image_2026-10-03_at_04.06.16_2_.jpeg",
          "alt": "Spire and bridge"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980623734_WhatsApp_Image_2026-10-03_at_04.06.16_5_.jpeg",
          "alt": "City panorama"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980624663_WhatsApp_Image_2026-10-03_at_04.06.16.jpeg",
          "alt": "Cathedral bells"
        }
      ],
      "caption": "Cologne from above"
    },
    {
      "type": "paragraph",
      "content": "After coming down, I walked towards the Rhine River and spent some time around the riverfront and the nearby bridges. Cologne felt very different from Bremen. Bremen had been much quieter and easier to walk around, while Cologne immediately felt much larger and busier. I walked around for quite some time, took photos, explored some of the streets near the cathedral and the river, and generally just wandered without having a specific plan."
    },
    {
      "type": "carousel",
      "aspectRatio": 1.333333,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980737844_WhatsApp_Image_2026-10-03_at_04.08.21_1_.jpeg",
          "alt": "Arch bridge"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980738926_WhatsApp_Image_2026-10-03_at_04.08.21_2_.jpeg",
          "alt": "Portrait by bridge"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980740054_WhatsApp_Image_2026-10-03_at_04.08.21_3_.jpeg",
          "alt": "River cruise boats"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980740954_WhatsApp_Image_2026-10-03_at_04.08.21_4_.jpeg",
          "alt": "Church square"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980741982_WhatsApp_Image_2026-10-03_at_04.08.21.jpeg",
          "alt": "Rhine skyline"
        }
      ],
      "caption": "Along the Rhine"
    },
    {
      "type": "video",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980829556_WhatsApp_Video_2026-10-03_at_04.09.56.mp4",
      "poster": "/images/video-posters/1790980829556.webp",
      "durationSeconds": 29.0,
      "alt": "By the Rhine"
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980862217_WhatsApp_Image_2026-10-03_at_04.09.56.jpeg",
          "alt": "Wide cathedral portrait"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980853297_WhatsApp_Image_2026-10-03_at_04.09.56_1_.jpeg",
          "alt": "Close cathedral portrait"
        }
      ],
      "caption": "One last look"
    },
    {
      "type": "paragraph",
      "content": "Later, I took the train back to Bremen. It had only been a one-day trip, but I was very glad I went. Cologne gave me at least one full day that was just about seeing another part of the country."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790980909885_WhatsApp_Image_2026-10-03_at_04.09.56_2_.jpeg",
      "alt": "Back to Bremen"
    },
    {
      "type": "heading",
      "content": "August 23 and 24, Flying Back",
      "level": 3
    },
    {
      "type": "paragraph",
      "content": "The next day was my flight back to India. I had breakfast in the morning and met João once again before leaving Bremen."
    },
    {
      "type": "paragraph",
      "content": "We headed to Bremen Airport together and took the Turkish Airlines flight from Bremen to Istanbul. We landed in Istanbul together and had the layover there as well. We spent quite a bit of time walking around the airport, looking through the duty-free shops and continuing the same kinds of conversations we had been having since the first day."
    },
    {
      "type": "carousel",
      "aspectRatio": 0.750000,
      "images": [
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790981151178_WhatsApp_Image_2026-10-03_at_04.14.16.jpeg",
          "alt": "Giant Oreo"
        },
        {
          "src": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790981148937_WhatsApp_Image_2026-10-03_at_04.14.16_1_.jpeg",
          "alt": "Young Athlete Statue"
        }
      ],
      "caption": "Layover finds"
    },
    {
      "type": "video",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790981165912_WhatsApp_Video_2026-10-03_at_04.14.16.mp4",
      "poster": "/images/video-posters/1790981165912.webp",
      "durationSeconds": 79.5,
      "alt": "Layover plane watching"
    },
    {
      "type": "paragraph",
      "content": "Eventually, our journeys split in Istanbul. From there, I had my flight back to Delhi, while João continued with his own travel plans. I boarded the Istanbul–Delhi flight and landed back in India the next day. My bus back to Jalandhar was still a few hours away, so I had roughly four to six hours to spend in Delhi. I went to Blue Tokai, kept all my luggage beside me, and sat there for a few hours until it was time to leave."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790981271660_WhatsApp_Image_2026-10-03_at_04.14.16_2_.jpeg",
      "alt": "Delhi coffee break"
    },
    {
      "type": "paragraph",
      "content": "After that, I took the bus back towards Jalandhar, and that was the end of the trip."
    },
    {
      "type": "image",
      "content": "https://artifacts.rishia.in/blurbs/my-ijcai-ecai-2026-and-germany-experience-in-bremen/1790981320940_WhatsApp_Image_2026-10-03_at_04.14.16_3_.jpeg",
      "alt": "Back to Jalandhar"
    },
    {
      "type": "paragraph",
      "content": "Until the next one."
    },
    {
      "type": "heading",
      "level": 2,
      "content": "Useful Links"
    },
    {
      "type": "linkEmbed",
      "title": "IJCAI–ECAI 2026 official site",
      "content": "https://2026.ijcai.org/",
      "description": "conference information, venues, programme, and official pages.",
      "domain": "2026.ijcai.org"
    },
    {
      "type": "linkEmbed",
      "title": "IJCAI–ECAI 2026 at a glance",
      "content": "https://2026.ijcai.org/at-a-glance2/",
      "description": "overview of the conference dates, workshops, main programme, reception, banquet, and student reception.",
      "domain": "2026.ijcai.org"
    },
    {
      "type": "linkEmbed",
      "title": "ICFD-31k in the IJCAI 2026 proceedings",
      "content": "https://www.ijcai.org/proceedings/2026/786",
      "description": "the official proceedings page for our AI for Social Good paper, with the PDF, BibTeX, and DOI.",
      "domain": "ijcai.org"
    },
    {
      "type": "linkEmbed",
      "title": "ICFD-31k code and dataset repository",
      "content": "https://github.com/SPELLAILab/ICFD-31k",
      "description": "code, data, models, and reproducibility material for the paper.",
      "domain": "github.com"
    },
    {
      "type": "linkEmbed",
      "title": "GlobalSouthAI @ IJCAI–ECAI 2026",
      "content": "https://sites.google.com/view/globalsouthai-ijcai26/home",
      "description": "workshop information, programme, 3MT details, and the event where I presented ScopeBench-PR.",
      "domain": "sites.google.com"
    },
    {
      "type": "linkEmbed",
      "title": "Deutsche Bahn",
      "content": "https://int.bahn.de/en/",
      "description": "train schedules and tickets in Germany. I used an ICE for the Bremen–Cologne day trip.",
      "domain": "int.bahn.de"
    },
    {
      "type": "linkEmbed",
      "title": "Cologne Cathedral official site",
      "content": "https://www.koelner-dom.de/en",
      "description": "visitor information for the cathedral and the South Tower climb.",
      "domain": "koelner-dom.de"
    }
  ]
},
{
  "id": "health-update",
  "title": "Health Update.",
  "subtitle": "The one thing that’s done more for me than anything else.",
  "description": "How I went from 103 kg, barely sleeping and never exercising, to lifting five days a week, and why it’s done more for me than anything else.",
  "slug": "health-update",
  "cover": "sage",
  "publishedDate": "2026-11-18",
  "tags": [
    "Fitness",
    "Health"
  ],
  "category": "reflection",
  "status": "published",
  "content": [
    {
      "type": "paragraph",
      "content": "I’ve got a lot of different interests. Chances are, if you’re reading this, you found this site through my research, a talk or Twitter. What you may not know is that technical stuff isn’t really my main passion at all."
    },
    {
      "type": "paragraph",
      "content": "My main passion is personal development, getting a little better at things. Technical stuff (research, writing, building things) is only one small part of that."
    },
    {
      "type": "paragraph",
      "content": "Some people get all their joy from doing one thing really well. I get almost all of mine from feeling that I’m making progress towards becoming a better person in some way, whether that’s building something useful, sharing what I’ve learned in the hope that it helps someone, or just becoming a better version of myself, even when it doesn’t show up in any number."
    },
    {
      "type": "paragraph",
      "content": "Of all the things I’ve spent my time on, one has done more for my growth than everything else by a long way, and that’s what I want to share here."
    },
    {
      "type": "paragraph",
      "content": "Two years ago, when I joined college, I was 103 kg (about 227 lbs, for my American friends). I’m around 70 kg (154 lbs) now, I lift five or six days a week, and I sleep like a normal person. A few people asked how after I [posted a recent blood test](https://x.com/Rishi2220/status/2121924948684099857), so this is the longer version."
    },
    {
      "type": "paragraph",
      "content": "The honest answer isn’t very exciting. I started lifting at the college gym on my own, lost weight, added protein, took supplements, and walked a lot. None of it was clever, and much of it was done badly at first. I’m no expert, so read this as one person’s notes, not a plan."
    },
    {
      "type": "image",
      "content": "/images/blurbs/health-update/body-2024-2026.webp",
      "alt": "August 2024 and October 2026"
    },
    {
      "type": "heading",
      "level": 2,
      "content": "Where I started"
    },
    {
      "type": "paragraph",
      "content": "I’m not sure exactly when it started, but while preparing for JEE (India’s engineering entrance exam) I gave up every kind of physical activity so I could put all my time into studying. To be fair, I was never a very healthy person to begin with, and my genes weren’t doing me any favours either."
    },
    {
      "type": "paragraph",
      "content": "College was hard for me from the start. My first year was mostly me doing random things here and there and learning programming. I was also really, really underconfident. I remember leaving my freshers party halfway through. People were going up on stage and performing like it was nothing, and I felt I could never enjoy myself the way they did. I was very introverted back then, and I think a lot of that was really insecurity about how I looked."
    },
    {
      "type": "paragraph",
      "content": "I barely slept, a few hours a night at most. I was working alongside coursework that felt really intense for some reason, and the only way I could keep up was to cut sleep. At one point I started counting how many hours I’d slept in a whole week."
    },
    {
      "type": "image",
      "content": "/images/blurbs/health-update/sleep-jan-2025.webp",
      "alt": "A normal night in January 2025"
    },
    {
      "type": "paragraph",
      "content": "Not only is it really hard to work out when you’re exhausted, it’s also really hard to think straight, eat well, and make decisions that are actually in your best interest."
    },
    {
      "type": "paragraph",
      "content": "On the plus side, this is when I really learned to build things. I learned mobile development, got comfortable with OOP and a bunch of other frameworks and concepts, and did two internships. More importantly, I got comfortable building bigger and bigger things on my own."
    },
    {
      "type": "paragraph",
      "content": "The downsides, however, were huge. I started to really dislike myself. I avoided going out because I was ashamed of how I looked. I avoided talking to people because I felt embarrassed just being myself. And of course, I felt sick and tired almost all the time."
    },
    {
      "type": "paragraph",
      "content": "At some point during all this, I began to think of working out and eating healthy as something counterproductive. I remember thinking that anyone who went to the gym or dieted to be “healthy” was simply wasting time that could be better spent being productive and actually building something."
    },
    {
      "type": "paragraph",
      "content": "I even started feeling a little hostile towards getting in shape. It felt vain to care about how you look or about your health, and people who cared about that stuff were obviously superficial and wasting time on things that didn’t matter."
    },
    {
      "type": "heading",
      "level": 2,
      "content": "Walking into the gym"
    },
    {
      "type": "paragraph",
      "content": "Then came the summer break at the end of my second semester. I was 17. Everyone went home for two months, but I stayed back on campus for work. One of my colleagues there was really fit, and at some point I decided to start going to the gym with him."
    },
    {
      "type": "paragraph",
      "content": "I was scared to even walk in. I kept thinking about what people would say about this fat guy who had suddenly started showing up. I was sloppy as hell and knew nothing, and apart from a few pointers from my colleague, I was figuring it out as I went. Only now do I realise how much weaker I was than pretty much anyone who walks into a gym."
    },
    {
      "type": "paragraph",
      "content": "I bench pressed 10 kg, when, from my experience, most people manage something like 35 kg on their first day. The leg press was 20 kg. I couldn’t do a proper bodyweight squat, couldn’t lift the lightest 15 kg barbell, and found the shoulder press machine hard with no weight added at all. I was that weak."
    },
    {
      "type": "heading",
      "level": 2,
      "content": "Sticking with it"
    },
    {
      "type": "paragraph",
      "content": "For the first two months I was mostly just figuring out how any of it worked. Some days I did one split, some days another, and nothing was designed as a program. I copied what other people were doing, watched videos, and got a lot of it wrong. My form was poor for a long time, and some of it probably still is."
    },
    {
      "type": "paragraph",
      "content": "Looking back, what kept me going was mostly mental. I had figured out that this was the only way out for me, and I believed it. It also helped that walking out after an hour and a half or two in the gym made me feel productive, even on days when nothing else had gone right."
    },
    {
      "type": "paragraph",
      "content": "The program kept changing slowly until it settled into what I follow now. Five or six days a week, split into push (chest and triceps), pull (back and biceps), shoulders with core, legs, and an arm day wherever it fits. During exams I go about a third as often. I used to treat that as failing. Now it’s just what exam weeks look like."
    },
    {
      "type": "heading",
      "level": 2,
      "content": "Food, and the weight"
    },
    {
      "type": "paragraph",
      "content": "The weight loss story is nothing crazy. I’m on the internet all the time, so I more or less knew what had to happen. I kept reading blogs and watching YouTube channels on how all of it works, and it was pretty clear that the way out was strength training and eating well."
    },
    {
      "type": "paragraph",
      "content": "Very early on I figured out that my protein was shit. I started counting just protein, not full macros, and found I was eating maybe 20 or 30 g a day. There was no way to fix that consistently with the food I was eating, so I started cutting junk and adding protein wherever I could."
    },
    {
      "type": "paragraph",
      "content": "At first that meant a lot of milk, until I worked out that milk isn’t great for protein per calorie. A 250 ml glass has about 8 g of protein, for roughly 150 calories if it’s toned and over 200 if it’s full cream. Two eggs give you about 12 g for under 150. Luckily eggs were easy to get in the mess, so I started eating a lot of them, along with curd and whatever else I could find. I was never strictly vegetarian, but I’d mostly avoided non-veg, so simply eating it was a big change. These days that’s about three eggs a day as omelettes, and steamed chicken maybe once a week."
    },
    {
      "type": "paragraph",
      "content": "Then I bought protein powder. The first one was MuscleBlaze, on a friend’s recommendation. It wasn’t cheap, but by then I was earning enough to pay for it myself, and that mattered more than it sounds. Asking my parents would have felt weird. They wouldn’t have said no, and money wasn’t the issue. It just felt awkward, as an introvert, to justify buying protein before I had any gains to show for it. Being able to quietly buy it myself made it easy. I’ve since gone through GNC and Avvatar and use Fuel One now, one to one and a half scoops a day at about 27 g of protein each. I doubt the brand mattered much."
    },
    {
      "type": "paragraph",
      "content": "About four months into lifting I added creatine monohydrate, 3 g a day at first and 4.5 g now. It’s cheap and among the most studied supplements there is, which is most of why I take it."
    },
    {
      "type": "paragraph",
      "content": "Cardio came along on the side. At first I wasn’t consistent with it, maybe three days a week instead of six or seven, but I was very consistent with the gym. These days I also walk a lot, usually 12,000 to 18,000 steps a day, mostly because campus life makes it easy. I never counted it as exercise, but I think it did more than I gave it credit for."
    },
    {
      "type": "paragraph",
      "content": "The funny part is that after a while I wasn’t even chasing weight loss anymore. I just wanted my lifts to go up, and the weight came off on the side. Most of it was gone within the year after that first summer."
    },
    {
      "type": "paragraph",
      "content": "Later I tracked my full macros for a week and found I was already heading the right way. I was eating below my [maintenance calories](https://en.wikipedia.org/wiki/Energy_expenditure), roughly what your body burns in a day, so I didn’t need to cut anything further."
    },
    {
      "type": "heading",
      "level": 2,
      "content": "What it actually takes"
    },
    {
      "type": "paragraph",
      "content": "None of this is complicated, but it asks for more than people expect. You need to set aside about 75 minutes, five or six days a week, and push hard in every session and every set. You need to drink a lot of water."
    },
    {
      "type": "paragraph",
      "content": "You need proper sleep every night, not the three or four hours I used to get by on. So the real cost isn’t just 75 minutes in the gym. It’s also the extra hours of sleep every night that I never used to give it. The good news is it got much easier once training started. I get seven to eight hours now, mainly because I’m physically tired by night."
    },
    {
      "type": "paragraph",
      "content": "You have to be careful with food too, though not obsessive. Having a lot of something once in a while is fine. You don’t have to be the guy who goes out with friends and announces he can’t eat anything because he’s on a diet."
    },
    {
      "type": "paragraph",
      "content": "While none of the above is terribly difficult, it has to be done consistently, day after day and month after month, to work. Honestly, that discipline is the part I’ve come to respect most."
    },
    {
      "type": "heading",
      "level": 2,
      "content": "Where I am now"
    },
    {
      "type": "paragraph",
      "content": "A year and a half in, I weigh around 70 kg. On the shoulder press machine it’s 65 kg loaded, with 220 kg on the leg press, 95 kg squats for four reps, 60 kg on the bench press for five or six reps, and 16 easy reps with a 25 kg barbell, a step up from the 15 kg bar I once couldn’t pick up. None of these numbers are impressive in a serious gym. They only mean something next to where I started."
    },
    {
      "type": "carousel",
      "aspectRatio": 0.75,
      "images": [
        {
          "src": "/images/blurbs/health-update/google-oct-2026.webp",
          "alt": "At the Google office in Bengaluru"
        },
        {
          "src": "/images/blurbs/health-update/gym-nov-2026.webp",
          "alt": "At the college gym"
        }
      ],
      "caption": "October and November 2026"
    },
    {
      "type": "heading",
      "level": 2,
      "content": "Blood tests"
    },
    {
      "type": "paragraph",
      "content": "I also got blood tests done in June and again in November, mostly out of curiosity, and most things had moved the right way. Testosterone went from 416 to 709 ng/dL, from the lower part of the lab’s range to near the top, and triglycerides, cholesterol and average blood sugar all improved too."
    },
    {
      "type": "barChart",
      "title": "Total testosterone, up 70% since June",
      "subtitle": "Two blood tests, 8 June and 14 November 2026",
      "unit": "ng/dL",
      "bars": [
        {
          "label": "8 Jun 2026",
          "value": 416,
          "note": "near the low end"
        },
        {
          "label": "14 Nov 2026",
          "value": 709,
          "note": "near the high end"
        }
      ],
      "range": {
        "min": 280,
        "max": 800,
        "label": "Lab reference range, 280 to 800 ng/dL"
      }
    },
    {
      "type": "heading",
      "level": 2,
      "content": "Life is a lot more fun"
    },
    {
      "type": "paragraph",
      "content": "The biggest change is that life turned out to be a lot more enjoyable than I ever imagined. It’s so much more fun and exciting when you’re actually proud of yourself, of the work you’ve put in, and of sticking with it."
    },
    {
      "type": "image",
      "content": "/images/blurbs/health-update/talks-2024-2026.webp",
      "alt": "My first talk, at a college ideathon in September 2024, and ConfAI in November 2026. Even the camera got better."
    },
    {
      "type": "paragraph",
      "content": "Confidence is the part that changed the most. I can talk to people now without overthinking it, my clothes went from XXL to S or M, and every talk on my [talks page](https://rishia.in/talks) is from the last year or so. Standing up and talking about my work doesn’t feel like something only other people do anymore. The second photo is from a flash talk at ConfAI this November, and that pair means more to me than any mirror photo."
    },
    {
      "type": "paragraph",
      "content": "Somewhere along the way I learned to respect myself. I don’t feel judged anymore when I go out, see friends, or walk into a room full of strangers. Maybe still a little, but it’s immensely lower than it used to be."
    },
    {
      "type": "paragraph",
      "content": "I feel happier most days. I have more energy, and I actually want to go out and do things."
    },
    {
      "type": "paragraph",
      "content": "Most nights I go to sleep feeling like I made a bit of progress, which is a much better way to end a day than how I used to."
    },
    {
      "type": "heading",
      "level": 2,
      "content": "If you’re where I was"
    },
    {
      "type": "paragraph",
      "content": "Start lighter than feels respectable. Nothing bad happens. Learn form early, which I didn’t and would change first. Get enough protein in whatever way you’ll actually keep up. Walk more than you think matters. Expect bad weeks, and go less often instead of stopping. And if you get blood work done, read the whole report with a doctor, not just the number you were hoping for."
    },
    {
      "type": "heading",
      "level": 2,
      "content": "What it taught me"
    },
    {
      "type": "paragraph",
      "content": "Lifting is the most honest kind of progress I know. You can’t skip ahead to 60 kg, and you can’t tell yourself you’ll make up for it all next month. You put a little more on the bar each week, and some weeks nothing moves at all. College, research and pretty much everything else turned out to work the same way. Most days it feels like nothing is moving, and the only thing that helps is turning up again the next day."
    },
    {
      "type": "paragraph",
      "content": "But the bigger thing I figured out is that doing more work isn’t the same as getting more done in life. For my whole first year I thought every hour I wasn’t working was wasted, and I had the sleep schedule to prove it. Some of the most useful hours since have been the ones I spent on something else, in the gym, trying new things, and exploring directions I’d never have touched before. Getting better as a person turned out to matter just as much as the work, and I don’t think it’s a coincidence that most of my research happened after that first summer, not before it."
    }
  ]
}
];

// Process blurb posts to calculate read time automatically
export const processedBlurbPosts: BlurbPost[] = rawBlurbPosts.map((post: BlurbPost) => ({
  ...post,
  readTime: post.readTime || calculateReadTime(post.content)
}));

// Export processed posts as main export
export const blurbPosts = processedBlurbPosts;

// Helper function to get a blurb post by slug with calculated read time
export function getBlurbPostBySlug(slug: string): BlurbPost | undefined {
  return processedBlurbPosts.find(post => post.slug === slug);
}

// Helper function to get all published blurb posts with calculated read time
export function getPublishedBlurbPosts(): BlurbPost[] {
  return processedBlurbPosts.filter(post => post.status === 'published');
}
