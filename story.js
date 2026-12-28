// One recording in three takes. Each take has a question and a closing beat.
// "first" is the first speaker. Subsequent takes continue along the same graph.
const takes = [
 {
 open: "On the way back from the registry office, the number nine pulled in outside the bakery. Before anybody could get off, May gathered up her wedding dress, stood in the aisle and addressed the driver and the eleven guests. “Which of you was responsible for this marriage?”",
 cue: "Tom, her new husband, held up a little tape recorder. “Let’s start with the day May and I met, six years ago on this very bus. What do you remember about that Tuesday?” He pressed RECORD and handed it to ",
 close: "Tom stopped the tape. “Hang on. I’ve spent six years telling people the number nine broke down. How come nobody’s mentioned what was wrong with it?”"
 },
 {
 open: "“It did break down,” said Bert from the driver’s seat. “I’ve got the paperwork.” Nobody made a move to get off.",
 cue: "“All right,” said the bride. “Whose idea was it to keep us on that bus for nearly an hour?” The red light came on again.",
 close: "For a little while the only sound on the tape was the tick of the engine cooling down. Then the bride said, “Tom, I think we’d better tell them about the umbrella.”"
 },
 {
 open: "“We got off together at the terminus,” said Tom. “And May left her umbrella on the seat. So of course we had to take the same bus the next morning to collect it.”",
 cue: "“And the next morning,” said May. “And the next. Now, be honest. When did you realise I’d been leaving it there on purpose?”",
 close: "“There’s one thing I never did find out,” said May, turning to Rose. “I was earning four pounds a week. How on earth did you keep me in umbrellas, Mum?” Rose’s answer came through quite clearly on the tape, just before the laughter drowned out everything else. “Wholesale, darling.”"
 }
];
const replay="At every anniversary supper they played the wedding tape. After the original tape wore out, the whole wedding party took to performing it live, right down to passing the dead machine from hand to hand. They remembered every word and disagreed violently about the order.";
// Each character has one recollection per take and three directed handoffs.
// A handoff ends with the next speaker in possession of the recorder.
const story={
 Vera:[
 ["“I was coming back from my accordion lesson. May was in the front seat with a wet umbrella between her knees. Every time we turned left, a little river ran down the aisle.”",
 "“I can account for three minutes. Somebody asked me to play something while we waited. I played a waltz. The other fifty-four minutes I’m afraid you’ll have to divide up amongst yourselves.”",
 "“The second week. She used to give the strap a couple of turns round the handrail before she got off. I recognised the knot. It’s how I secure the accordion on a bend.”"],
 {Arthur:"Vera held the microphone under Arthur’s chin.",Nell:"Vera passed the machine over the seat to Nell.",Leon:"Vera drew in her elbows to let Leon take a turn."}],
 Arthur:[
 ["“I remember the young fellow getting on in a good blue suit and sitting straight down in the wet. I thought, there goes the crease. My daughter says I have no feeling for romance.”",
 "“I told him the stain would dry if he sat still. He believed me because I’d been a tailor for forty years. In point of fact it would have dried considerably faster if he’d stood up.”",
 "“The first dry morning. I’d pressed the lad’s trousers specially and he came in that evening with the selfsame crescent on the seat. I asked him if it was going to be a regular thing.”"],
 {Nell:"Arthur turned the recorder towards his daughter Nell.",Felix:"Arthur let Felix untwist the strap and take the machine.",Rose:"Arthur offered the recorder to Rose across the aisle."}],
 Nell:[
 ["“I’ve got a photograph of Tom sitting there. I was trying to get the rain on the window, but the glass gave me his reflection instead. He was looking at May. She was looking at his reflection, too.”",
 "“I asked Bert if he’d mind holding on a minute while I changed the film. You two were just coming into focus. I admit I took the old roll out rather slowly.”",
 "“When I got my contact sheets back. On Monday it had a wooden handle. On Wednesday it had a silver duck’s head. I made a little album. It’s in the parcel with the blue ribbon.”"],
 {Felix:"Nell put the recorder into Felix’s outstretched hand.",Ida:"Nell leaned over the seat and gave Ida the microphone.",Bert:"Nell carried the recorder up the aisle to Bert."}],
 Felix:[
 ["“It was me Tom asked for a handkerchief. I’d only got a paper bag with a bun in it. He ate the bun out of politeness and sat on the bag.”",
 "“I went to fetch a mechanic. Well, I walked to the garage. It was shut for lunch, and when I looked back through the window of the bus they were still talking, so I had lunch too.”",
 "“About thirty seconds ago. I’ve brought you a wedding present that’s going to look very silly now. Mind you, it folds up small enough to go in a handbag.”"],
 {Ida:"Felix slipped the loop of the recorder over Ida’s wrist.",Leon:"Felix handed the machine back over his shoulder to Leon.",June:"Felix held the microphone out for June."}],
 Ida:[
 ["“May offered to pay for the cleaning. He said she could write her address on the bag. Then they both went very quiet. I lent them my pen.”",
 "“I ought to tell you about that pen. It was empty. I had a perfectly good one in my other pocket, but I thought it would do them good to learn each other’s addresses by heart.”",
 "“When May asked me how to get indelible ink out of the silk. She’d written her address inside the first one. By then she was rather anxious somebody might return it.”"],
 {Leon:"Ida nudged her brother Leon and handed him the recorder.",Rose:"Ida turned the little grille towards Rose.",Otto:"Ida passed the machine between the seats to Otto."}],
 Leon:[
 ["“The engine fell silent just by the bakery. You could hear every word in the bus. The young man said, ‘I’m Tom,’ and twelve of us suddenly found something of tremendous interest out in the rain.”",
 "“I started a collection for a cab. Every time I got to the front I counted it out and announced we were sixpence short. I’ve still got the sixpence, if anybody wants it.”",
 "“When I saw Tom get on carrying one of his own. He slid it under the seat beside hers. I thought, good Lord, they’re nesting.”"],
 {Rose:"Leon tilted the recorder towards Rose.",Bert:"Leon took the machine up to the driver’s seat and handed it to Bert.",Sylvie:"Leon reached across the aisle to give Sylvie a turn."}],
 Rose:[
 ["“I was sitting behind my daughter. I know exactly when May took a fancy to him. She took off her glasses to clean them and put them straight back on without cleaning them.”",
 "“I had a word with Bert. I said, ‘That girl of mine has been going to work on this bus for three years and this is the first time she’s ever missed her stop. Don’t spoil it.’”",
 "“Oh, quite early on. We had a very small hall in those days. There are certain domestic arrangements a girl can’t keep from her mother.”"],
 {Bert:"Rose held the recorder where Bert could speak into it.",June:"Rose put the machine on June’s lap.",Pip:"Rose lowered the microphone to Pip’s height."}],
 Bert:[
 ["“I remember the precise spot. Third drain past the bakery door. Same one we’re beside now. I pulled in, put the brake on and hung the little OUT OF SERVICE board in the windscreen. Lovely bit of signwriting on that board.”",
 "“Nobody seems to appreciate the difficulty of keeping a perfectly sound diesel engine out of action in the presence of eleven amateur mechanics. I had to entrust the key to a minor.”",
 "“Every blessed evening I had to fill in a lost property slip. On the fifth one, under ‘Where found’, I put ‘In its usual place’. The inspector sent it back.”"],
 {June:"Bert passed the recorder round the partition to June.",Otto:"Bert stretched out an arm and Otto took the recorder.",Vera:"Bert handed the machine down to Vera."}],
 June:[
 ["“My bread was still warm. You could see the steam coming out of the top of my shopping bag. Tom asked May if she could smell toast. Those were the first words I heard him say to her.”",
 "“I went into the shop for tea. I brought thirteen cups out for fourteen people. There’s a limit to what you can do for a young couple without actually pushing their heads together.”",
 "“May came into the bakery one morning and asked for a long paper bag. I said, ‘French loaf?’ She said, ‘No, I’d rather he didn’t see what I’ve brought this time.’”"],
 {Otto:"June wiped a crumb off the microphone and passed it to Otto.",Sylvie:"June eased the strap off her thumb and gave the recorder to Sylvie.",Arthur:"June reached across the aisle to Arthur, who took the machine in both hands."}],
 Otto:[
 ["“At the time I was a little hard of hearing. I distinctly remember thinking what a funny place to propose. I’ve since been told the question was ‘Do you come this way often?’”",
 "“I had my watch out. Every ten minutes Bert asked me the time, and every ten minutes I said ‘Quarter past.’ There was nothing wrong with the watch.”",
 "“I found a price ticket inside one. I shan’t say how much. But at the rate those two were going through them, a taxi would have been cheaper.”"],
 {Sylvie:"Otto held the recorder out and Sylvie took it.",Pip:"Otto let Pip hold the machine, keeping one finger under it for safety.",Nell:"Otto passed the microphone across to Nell."}],
 Sylvie:[
 ["“My cab was in the garage that week. I’d forgotten how lovely it is on a bus when it rains. You can turn right round and look at the people behind you without killing anybody.”",
 "“I could have had a car there in four minutes. I did ring the office. I said, ‘If anybody calls for a cab outside the bakery, tell them we’re snowed under.’ It was the middle of July.”",
 "“I saw May walking to the bus stop in a downpour with a perfectly good umbrella tucked under her coat. Well, nobody likes to leave a wet one on a nice clean seat.”"],
 {Pip:"Sylvie put the recorder carefully into Pip’s hands.",Vera:"Sylvie held the microphone out to Vera.",Felix:"Sylvie passed the machine to Felix on the seat behind her."}],
 Pip:[
 ["“I was only three. I remember a big brown paper bag making a noise when the man got up. Mum says I laughed so hard I had to be taken off the bus.”",
 "“I had the key for a bit. Bert gave it to me to play with. I put it down the side of the seat. You can still get your hand down there if you’re nine.”",
 "“I knew when I saw all the handles sticking out of the chimney pot in Rose’s hall. I pulled one out and all the others went down a bit, like the straws in the café.”"],
 {Vera:"Pip lifted the machine up to Vera.",Arthur:"Pip passed the recorder to Arthur, taking great care to keep the reels turning.",Ida:"Pip held the microphone up for Ida."}]
};
