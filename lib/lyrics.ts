export interface LyricSection {
  type: string;
  content: string;
}

export interface TrackLyrics {
  title: string;
  sections: LyricSection[];
}

export const lyricsData: Record<string, { title: string; sections: Array<{ type: string; content: string }> }> = {
  "peace-of-god-1": {
    title: "Peace of God",
    sections: [
      {
        type: "Verse 1",
        content: "When the worries come crashing in like waves,\nAnd the weight of the world feels too heavy to bear,\nDon't hold it alone, don't carry the strain,\nLift your eyes to the One who is always there."
      },
      {
        type: "Pre-Chorus",
        content: "In every situation, with thanksgiving so true,\nBring it all to the Father—He's waiting for you."
      },
      {
        type: "Chorus",
        content: "Do not be anxious about anything,\nBut in every situation, by prayer and petition,\nWith thanksgiving, present your requests to God.\nAnd the peace of God, which transcends all understanding,\nWill guard your hearts and your minds in Christ Jesus.\nOh, the peace of God... it will guard your heart."
      },
      {
        type: "Verse 2",
        content: "When the storms of life rage and the night feels so long,\nTrade your fear for His promise, let go and be strong.\nHe hears every whisper, every cry from your soul,\nIn His presence, you'll find that your spirit is whole."
      },
      {
        type: "Pre-Chorus",
        content: "(Same as above)"
      },
      {
        type: "Chorus",
        content: "(Same as above)"
      },
      {
        type: "Bridge",
        content: "That peace beyond words, deeper than the sea,\nA guard for your heart, setting your mind free.\nNo matter the trial, no matter the stress,\nIn Christ Jesus, you'll find your rest."
      },
      {
        type: "Chorus",
        content: "Do not be anxious...\nAnd the peace of God... will guard your hearts and minds...\nIn Christ Jesus."
      },
      {
        type: "Outro",
        content: "The peace of God... transcends all understanding...\nGuards your heart... in Christ Jesus."
      }
    ]
  },
  "peace-of-god-2": {
    title: "Plan for Hope",
    sections: [
      {
        type: "Verse 1",
        content: "When the road feels broken, and the night is long,\nWhen the dreams I carried don't seem to belong,\nI hear a whisper cutting through the pain,\nA voice of promise calling out my name."
      },
      {
        type: "Pre-Chorus",
        content: "You see tomorrow when I only see today,\nEvery tear I'm crying, You're turning into grace."
      },
      {
        type: "Chorus",
        content: "For I know the plans You have for me, declares the Lord,\nPlans to prosper, never to harm, plans of hope restored.\nYou give a future brighter than my past could ever be,\nIn Your hands, my heart believes—there's hope ahead for me.\nOh, there's hope ahead for me."
      },
      {
        type: "Verse 2",
        content: "When the waiting lingers and the questions rise,\nWhen the silence echoes louder than my cries,\nYou are still writing every unseen line,\nTurning every detour into Your design."
      },
      {
        type: "Pre-Chorus",
        content: "You see tomorrow when I only see today,\nEvery tear I'm crying, You're turning into grace."
      },
      {
        type: "Chorus",
        content: "For I know the plans You have for me, declares the Lord,\nPlans to prosper, never to harm, plans of hope restored.\nYou give a future brighter than my past could ever be,\nIn Your hands, my heart believes—there's hope ahead for me.\nOh, there's hope ahead for me."
      },
      {
        type: "Bridge",
        content: "Even in the wilderness, even in the fire,\nYou're shaping something beautiful, lifting me higher.\nNot one moment wasted, not one prayer unseen,\nYou're weaving redemption in everything.\nEverything…"
      },
      {
        type: "Chorus",
        content: "For I know the plans You have for me, declares the Lord,\nPlans to prosper, never to harm, plans of hope restored.\nYou give a future brighter than my past could ever be,\nIn Your hands, my heart believes—there's hope ahead for me.\nYes, there's hope ahead for me!"
      },
      {
        type: "Outro",
        content: "Plans of hope... and a future...\nI trust in You, Lord...\nThere's hope ahead for me."
      }
    ]
  },
  "peace-of-god-3": {
    title: "Strength in Fear",
    sections: [
      {
        type: "Verse 1",
        content: "When the shadows fall and doubts begin to rise,\nWhen my heart is trembling under stormy skies,\nI feel so small, like waves are pulling me under,\nBut Your voice breaks through the thunder."
      },
      {
        type: "Pre-Chorus",
        content: "You draw me close, remind me who You are,\nMy faithful God, never too far."
      },
      {
        type: "Chorus",
        content: "So do not fear, for I am with you,\nDo not be dismayed, I am your God.\nI will strengthen you, I will help you,\nUphold you with my righteous right hand.\nOh, fear not—I'm held in Your hand."
      },
      {
        type: "Verse 2",
        content: "When the battles rage and strength is slipping away,\nWhen the road ahead seems lost in the fray,\nYou reach down low, lift me from the fight,\nYour power flows, turning dark to light."
      },
      {
        type: "Pre-Chorus",
        content: "You draw me close, remind me who You are,\nMy faithful God, never too far."
      },
      {
        type: "Chorus",
        content: "So do not fear, for I am with you,\nDo not be dismayed, I am your God.\nI will strengthen you, I will help you,\nUphold you with my righteous right hand.\nOh, fear not—I'm held in Your hand."
      },
      {
        type: "Bridge",
        content: "No more dismay, no more alone,\nYour righteous hand carries me home.\nIn every trial, in every need,\nYou're the strength that sets me free...\nSets me free!"
      },
      {
        type: "Chorus",
        content: "So do not fear, for I am with you,\nDo not be dismayed, I am your God!\nI will strengthen you, I will help you,\nUphold you with my righteous right hand.\nOh, fear not... I'm held forever...\nIn Your righteous hand."
      },
      {
        type: "Outro",
        content: "Uphold me, Lord... with Your righteous hand...\nI am not afraid."
      }
    ]
  },
  "peace-of-god-4": {
    title: "Shepherd's Path",
    sections: [
      {
        type: "Verse 1",
        content: "The Lord is my shepherd, I shall not want,\nHe makes me lie down in green pastures soft.\nHe leads me beside the still waters so clear,\nRestores my soul when the burdens draw near."
      },
      {
        type: "Chorus",
        content: "Yea, though I walk through the valley of shadow,\nI will fear no evil, for You are with me.\nYour rod and Your staff, they comfort and guide,\nIn Your presence, Lord, I safely abide."
      },
      {
        type: "Verse 2",
        content: "You prepare a table before my foes,\nAnoint my head, my cup overflows.\nGoodness and mercy shall follow me home,\nAll the days of my life, I'll never roam."
      },
      {
        type: "Chorus",
        content: "Yea, though I walk through the valley of shadow,\nI will fear no evil, for You are with me.\nYour rod and Your staff, they comfort and guide,\nIn Your presence, Lord, I safely abide."
      },
      {
        type: "Bridge",
        content: "Even in darkness, Your light breaks through,\nFrom valleys low to mountains anew.\nSurely Your house will be my forever home,\nDwelling with You, I'll never be alone...\nNever alone."
      },
      {
        type: "Chorus",
        content: "Yea, though I walk through the valley of shadow,\nI will fear no evil, for You are with me.\nYour rod and Your staff, they comfort and guide,\nIn Your presence, Lord, I safely abide.\nOh, I safely abide."
      },
      {
        type: "Outro",
        content: "The Lord is my shepherd... I lack nothing...\nForever with You... my shepherd."
      }
    ]
  },
  "peace-of-god-5": {
    title: "Trust the Way",
    sections: [
      {
        type: "Verse 1",
        content: "When the choices crowd and the voices shout,\nMy mind is spinning, full of fear and doubt,\nI try to figure every twist and turn,\nBut my wisdom fails, lessons hard to learn."
      },
      {
        type: "Pre-Chorus",
        content: "Then I hear Your call, soft and clear,\nSurrender now, let go of the fear."
      },
      {
        type: "Chorus",
        content: "Trust in the Lord with all your heart,\nLean not on your own understanding.\nIn all your ways submit to Him,\nAnd He will make your paths straight.\nOh, He will make your paths straight!"
      },
      {
        type: "Verse 2",
        content: "When the road is crooked, hidden from my sight,\nAnd the steps ahead are lost in the night,\nI lay down my plans, give You full control,\nYou light the way and make the broken whole."
      },
      {
        type: "Pre-Chorus",
        content: "Then I hear Your call, soft and clear,\nSurrender now, let go of the fear."
      },
      {
        type: "Chorus",
        content: "Trust in the Lord with all your heart,\nLean not on your own understanding.\nIn all your ways submit to Him,\nAnd He will make your paths straight.\nOh, He will make your paths straight!"
      },
      {
        type: "Bridge",
        content: "No more leaning on what I think I know,\nAll my ways to You, Lord, I let go.\nStraight ahead, through valleys and the heights,\nYour perfect guidance leads me into light...\nInto Your light!"
      },
      {
        type: "Chorus",
        content: "Trust in the Lord with all your heart,\nLean not on your own understanding!\nIn all your ways submit to Him,\nAnd He will make your paths straight.\nYes, He will make... your paths straight."
      },
      {
        type: "Outro",
        content: "Trust in You, Lord... with all my heart...\nMake my paths straight..."
      }
    ]
  },
  "peace-of-god-6": {
    title: "Love Endures",
    sections: [
      {
        type: "Verse 1",
        content: "In a world that's hurried, chasing its own way,\nWe choose something different, starting today.\nPatient through the waiting, kind in every word,\nNo room for envy, letting grace be heard."
      },
      {
        type: "Pre-Chorus",
        content: "Not boasting or proud, not seeking my own,\nForgiving the hurts, letting mercy be shown."
      },
      {
        type: "Chorus",
        content: "Love is patient, love is kind,\nIt does not envy, does not boast, it's not proud.\nLove honors others, not easily angered,\nKeeps no record of wrongs.\nIt rejoices in truth, always protects,\nAlways trusts, always hopes, always perseveres—\nLove endures, love never fails."
      },
      {
        type: "Verse 2",
        content: "When the storms come crashing, testing what we feel,\nWe stand in the promise, knowing love is real.\nProtecting the broken, trusting through the night,\nHoping when it's hardest, holding to the light."
      },
      {
        type: "Pre-Chorus",
        content: "Not boasting or proud, not seeking my own,\nForgiving the hurts, letting mercy be shown."
      },
      {
        type: "Chorus",
        content: "Love is patient, love is kind,\nIt does not envy, does not boast, it's not proud.\nLove honors others, not easily angered,\nKeeps no record of wrongs.\nIt rejoices in truth, always protects,\nAlways trusts, always hopes, always perseveres—\nLove endures, love never fails."
      },
      {
        type: "Bridge",
        content: "Through every season, every joy and pain,\nThis love remains, breaking every chain.\nIt bears all things, believes all things,\nEndures all things—love never ends...\nNever ends!"
      },
      {
        type: "Chorus",
        content: "Love is patient, love is kind,\nIt does not envy, does not boast, it's not proud.\nLove honors others, not easily angered,\nKeeps no record of wrongs.\nIt rejoices in truth, always protects,\nAlways trusts, always hopes, always perseveres—\nLove endures... love never fails."
      },
      {
        type: "Outro",
        content: "Love never fails...\nLove endures forever."
      }
    ]
  },
  "peace-of-god-7": {
    title: "All Things Good",
    sections: [
      {
        type: "Verse 1",
        content: "When the pieces fall and the story breaks,\nWhen the pain runs deep and the heart aches,\nIn the shadows where the questions hide,\nI hold to the promise that You provide."
      },
      {
        type: "Pre-Chorus",
        content: "Every tear, every scar, every unspoken prayer,\nYou're weaving it together, beyond compare."
      },
      {
        type: "Chorus",
        content: "And we know that in all things,\nGod works for the good\nOf those who love Him, called according to His purpose.\nThrough the fire and the rain, in joy and in pain,\nAll things work for good—yes, we know!"
      },
      {
        type: "Verse 2",
        content: "When the road is twisted, plans fall apart,\nWhen the dreams I held slip from my heart,\nYou see the ending from where it began,\nTurning ashes to beauty in Your master plan."
      },
      {
        type: "Pre-Chorus",
        content: "Every tear, every scar, every unspoken prayer,\nYou're weaving it together, beyond compare."
      },
      {
        type: "Chorus",
        content: "And we know that in all things,\nGod works for the good\nOf those who love Him, called according to His purpose.\nThrough the fire and the rain, in joy and in pain,\nAll things work for good—yes, we know!"
      },
      {
        type: "Bridge",
        content: "No moment wasted, no trial in vain,\nYou're crafting redemption from every chain.\nFor those who love You, called by Your name,\nAll things, all things work for good the same...\nYes, all things work for good!"
      },
      {
        type: "Chorus",
        content: "And we know that in all things,\nGod works for the good\nOf those who love Him, called according to His purpose!\nThrough the fire and the rain, in joy and in pain,\nAll things work for good—yes, we know, we know!"
      },
      {
        type: "Outro",
        content: "All things... for the good...\nWe know, Lord... we know."
      }
    ]
  },
  "peace-of-god-8": {
    title: "Through Him",
    sections: [
      {
        type: "Verse 1",
        content: "When the mountains rise and the giants stand tall,\nWhen my strength is fading and I'm starting to fall,\nI don't fight alone, there's a power within,\nGreater than weakness, turning loss into win."
      },
      {
        type: "Pre-Chorus",
        content: "Not by my might, not by my own,\nBut through the One who sits on the throne."
      },
      {
        type: "Chorus",
        content: "I can do all things, all things through Christ,\nWho gives me strength, who gives me life!\nNo limit, no fear, no chain can hold,\nThrough Him who strengthens, I'm bold and bold.\nI can do all this through Him who gives me strength!"
      },
      {
        type: "Verse 2",
        content: "When the race is long and the finish seems far,\nWhen the doubts are loud like a roaring war,\nHis power surges, lifting me high,\nTurning 'I can't' into wings to fly."
      },
      {
        type: "Pre-Chorus",
        content: "Not by my might, not by my own,\nBut through the One who sits on the throne."
      },
      {
        type: "Chorus",
        content: "I can do all things, all things through Christ,\nWho gives me strength, who gives me life!\nNo limit, no fear, no chain can hold,\nThrough Him who strengthens, I'm bold and bold.\nI can do all this through Him who gives me strength!"
      },
      {
        type: "Bridge",
        content: "Through the impossible, through the fire and storm,\nHis strength is perfect when mine is worn.\nAll things, yes all things—victory is mine,\nIn Christ alone, I cross the line...\nI cross the line!"
      },
      {
        type: "Chorus",
        content: "I can do all things, all things through Christ,\nWho gives me strength, who gives me life!\nNo limit, no fear, no chain can hold,\nThrough Him who strengthens, I'm bold!\nI can do all this... through Him who gives me strength!\n(Through Him, through Him!)"
      },
      {
        type: "Outro",
        content: "Through Him who strengthens me...\nI can do all things."
      }
    ]
  },
  "peace-of-god-9": {
    title: "Strong and Courageous",
    sections: [
      {
        type: "Verse 1",
        content: "When the unknown calls and the giants loom high,\nWhen the fears arise and the doubts multiply,\nA voice from heaven breaks into the fight,\nCommanding my soul to stand in His might."
      },
      {
        type: "Pre-Chorus",
        content: "Not by my power, but by His decree,\nHe goes before, He's here with me."
      },
      {
        type: "Chorus",
        content: "Be strong and courageous—have I not commanded you?\nDo not be afraid, do not be discouraged!\nFor the Lord your God will be with you,\nWherever you go, wherever you go!\nStrong and courageous—rise up today,\nThe Lord is with you all the way!"
      },
      {
        type: "Verse 2",
        content: "Through the raging rivers, across the burning sand,\nIn the heat of battle, I take my stand.\nNo turning back, no trembling in fear,\nHis promise echoes, drawing ever near."
      },
      {
        type: "Pre-Chorus",
        content: "Not by my power, but by His decree,\nHe goes before, He's here with me."
      },
      {
        type: "Chorus",
        content: "Be strong and courageous—have I not commanded you?\nDo not be afraid, do not be discouraged!\nFor the Lord your God will be with you,\nWherever you go, wherever you go!\nStrong and courageous—rise up today,\nThe Lord is with you all the way!"
      },
      {
        type: "Bridge",
        content: "Wherever I walk, wherever I roam,\nIn valleys or victories, I'm never alone.\nHis presence my shield, His word my sword,\nStrong and courageous in the name of the Lord!\n(In the name of the Lord!)"
      },
      {
        type: "Chorus",
        content: "Be strong and courageous—have I not commanded you?\nDo not be afraid, do not be discouraged!\nFor the Lord your God will be with you,\nWherever you go, wherever you go!\nStrong and courageous—shout it out loud,\nThe Lord is with us, forever proud!"
      },
      {
        type: "Chorus",
        content: "Be strong and courageous—have I not commanded you?\nDo not be afraid, do not be discouraged!\nFor the Lord your God will be with you,\nWherever you go, wherever you go!\nStrong and courageous—shout it out loud,\nThe Lord is with us, forever proud!"
      },
      {
        type: "Outro",
        content: "Wherever you go...\nBe strong... be courageous...\nThe Lord is with you."
      }
    ]
  },
  "peace-of-god-10": {
    title: "Eternal Love",
    sections: [
      {
        type: "Verse 1",
        content: "In the beginning, love came down to earth,\nA humble stable, a miraculous birth.\nThe King of heaven in a manger lay,\nGod's heart revealed in the light of that day."
      },
      {
        type: "Pre-Chorus",
        content: "So great a love, beyond what words can say,\nHe came to save us, to show us the way."
      },
      {
        type: "Chorus",
        content: "For God so loved the world that He gave His only Son,\nThat whoever believes in Him shall not perish,\nBut have eternal life—eternal life!\nOh, what love, what grace divine,\nBelieve and you will never die—\nEternal life in Him."
      },
      {
        type: "Verse 2",
        content: "On a rugged cross, He bore our shame and sin,\nThe Lamb of God, where redemption begins.\nThe grave could not hold Him, He rose in victory,\nConquering death for you and me."
      },
      {
        type: "Pre-Chorus",
        content: "So great a love, beyond what words can say,\nHe came to save us, to show us the way."
      },
      {
        type: "Chorus",
        content: "For God so loved the world that He gave His only Son,\nThat whoever believes in Him shall not perish,\nBut have eternal life—eternal life!\nOh, what love, what grace divine,\nBelieve and you will never die—\nEternal life in Him."
      },
      {
        type: "Bridge",
        content: "From the manger to the cross, from the tomb to the throne,\nHis love pursues us, we're never alone.\nWhoever believes, the promise is true—\nNo perishing soul, just life ever new...\nLife ever new!"
      },
      {
        type: "Chorus",
        content: "For God so loved the world that He gave His only Son,\nThat whoever believes in Him shall not perish,\nBut have eternal life—eternal life!\nOh, what love, what grace divine,\nBelieve and you will never die—\nEternal life in Him."
      },
      {
        type: "Chorus",
        content: "For God so loved the world that He gave His only Son,\nThat whoever believes in Him shall not perish,\nBut have eternal life—eternal life!\nOh, what love, what grace divine,\nBelieve and you will shine forever—\nEternal life in Him...\nEternal life!"
      },
      {
        type: "Outro",
        content: "God so loved... He gave His Son...\nBelieve in Him... eternal life...\nForever, forever... in His love."
      }
    ]
  },
  "shadows-to-light-1": {
    title: "Valley of Tears",
    sections: [
      {
        type: "Intro",
        content: "(Instrumental: Soft piano melody, evoking tears falling, building faintly with strings.)"
      },
      {
        type: "Verse 1",
        content: "In the quiet of the night, when shadows steal my breath,\nA mother's heart is breaking, weighed down by loss and death.\nThe world feels like a valley, cold and endless gray,\nWhispers of tomorrow lost in yesterday.\nI've wandered far from laughter, forgotten how to pray,\nBut in this ache, I wonder if You'll light the way."
      },
      {
        type: "Pre-Chorus",
        content: "Oh Lord, my soul is weary, my tears have carved a stream,\nI lift my eyes to heaven, chasing a distant dream."
      },
      {
        type: "Chorus",
        content: "Even in this valley of tears, You're walking by my side,\nNo fear can hold me captive, for in You I confide.\nWeeping may endure the night, but joy comes with the morn,\nYour rod and staff, they comfort me, through every storm I'm borne.\nFrom shadows into light, You turn my sorrow's tide,\nIn Your arms, I find my strength, forever You'll provide."
      },
      {
        type: "Verse 2",
        content: "The days blur into silence, isolation's cruel chain,\nMemories like echoes, amplifying the pain.\nBut in the depths, I call Your name, recalling ancient words,\nA shepherd's voice that guides me, where hope is undeterred.\nNo trial can define me, no darkness seal my fate,\nFor You restore my spirit, and make the crooked straight."
      },
      {
        type: "Pre-Chorus",
        content: "Oh Lord, my soul is healing, Your whispers calm the sea,\nI surrender all my burdens, set my spirit free."
      },
      {
        type: "Chorus",
        content: "Even in this valley of tears, You're walking by my side,\nNo fear can hold me captive, for in You I confide.\nWeeping may endure the night, but joy comes with the morn,\nYour rod and staff, they comfort me, through every storm I'm borne.\nFrom shadows into light, You turn my sorrow's tide,\nIn Your arms, I find my strength, forever You'll provide."
      },
      {
        type: "Bridge",
        content: "And when the dawn is breaking, painting skies in gold,\nI see Your faithful promises, in stories yet untold.\nThough valleys come and valleys go, Your love remains the same,\nYou bind the brokenhearted, and call us by our name.\nNo more alone in silence, Your peace now guards my heart,\nFrom ashes rise redemption, a brand new, holy start."
      },
      {
        type: "Chorus",
        content: "Even in this valley of tears, You're walking by my side...\n(Repeat chorus with ad-libs: \"You're my light, my hope, my guide... Joy comes, joy comes in the morning...\")\n(Fade out with harmonious vocals and strings, ending on a resolved chord.)"
      }
    ]
  },
  "shadows-to-light-2": {
    title: "Chains Broken Free",
    sections: [
      {
        type: "Intro",
        content: "(Soft piano arpeggios intertwined with distant string swells, subtle chain echoes fading in and out, building anticipation.)"
      },
      {
        type: "Verse 1",
        content: "In the dungeon of my choices, where the shadows chain my soul,\nEchoes of forgotten promises, a heart that's lost control.\nAddiction's iron whispers, pulling me into the deep,\nRegrets like heavy shackles, stealing every dream I keep.\nI wandered in the wasteland, bound by lies I couldn't flee,\nTill Your light pierced the darkness, calling out to rescue me."
      },
      {
        type: "Pre-Chorus",
        content: "Oh God, my cries are rising, through the bars that hold me tight,\nYour mercy like a key, unlocking wrong to make it right."
      },
      {
        type: "Chorus",
        content: "Chains broken free, I'm rising in Your grace!\nChrist has set me loose from this captive place!\nNo longer enslaved, Your freedom is my song,\nYou proclaim release where the broken belong.\nFor liberty You came, to heal the shattered heart,\nIn Your name, we stand, a brand new start—\nChains broken free, eternally unchained!"
      },
      {
        type: "Verse 2",
        content: "Pages turning in the silence, Your Word a sword of light,\nCutting through the illusions, restoring wrong to right.\nI surrendered at the altar, where Your Spirit met my plea,\nFrom prisoner to pioneer, now walking wild and free.\nNo more hiding in the ruins, Your truth has set the stage,\nRedeeming every failure, turning night to golden page."
      },
      {
        type: "Pre-Chorus",
        content: "Oh God, Your power surging, shattering the night,\nI'm alive in Your victory, stepping into light."
      },
      {
        type: "Chorus",
        content: "Chains broken free, I'm rising in Your grace!\nChrist has set me loose from this captive place!\nNo longer enslaved, Your freedom is my song,\nYou proclaim release where the broken belong.\nFor liberty You came, to heal the shattered heart,\nIn Your name, we stand, a brand new start—\nChains broken free, eternally unchained!"
      },
      {
        type: "Instrumental Interlude",
        content: "(Piano melody with building string layers, evoking a moment of reflection and divine encounter—16 bars.)"
      },
      {
        type: "Bridge",
        content: "I was bound in endless cycles, but You declared the end,\nSent to bind the brokenhearted, on Your promise I depend.\nNow I shout to every captive, hear the Savior's call so clear:\nFreedom's not a distant echo—it's waiting for you here!\nRise up from the ashes, let His love ignite the flame,\nNo chain can defy the power of His name!\n(Spoken ad-lib over piano: \"Break every chain... in the name of Jesus...\")"
      },
      {
        type: "Final Chorus",
        content: "Chains broken free, I'm rising in Your grace!\n(With added harmonies and string swells)\nChrist has set me loose from this captive place!\nNo longer enslaved, Your freedom is my song...\n(Repeat full chorus with ad-libs: \"Unchained, unbroken, forever free... Proclaim it now, liberty!\")\nChains broken free, eternally unchained!"
      },
      {
        type: "Outro",
        content: "(Fading piano runs and string harmonies, with echoing vocals: \"Broken free... set free... in Your grace...\")"
      }
    ]
  },
  "shadows-to-light-3": {
    title: "Whispers in the Storm",
    sections: [
      {
        type: "Intro",
        content: "(Ambient: Distant thunder, rain on water, wind; piano enters with minor arpeggios, strings pad underneath.)"
      },
      {
        type: "Verse 1",
        content: "(Sparse piano + light guitar picking; soft, vulnerable vocals)\nOut on restless waters, where the shadows claim the night,\nWaves crash like my worries, stealing breath and stealing light.\nThe sky unleashes fury, thunder echoes every fear,\nMy fragile boat is breaking—Lord, are You anywhere near?\nI cling to splintered timber, heart pounding with the gale,\nCrying through the chaos, feeling like I'm bound to fail."
      },
      {
        type: "Pre-Chorus 1",
        content: "(Rising cello; vocals build tension)\nThe wind is screaming louder, lightning tears the dark apart,\nIn this raging tempest, where do I even start?"
      },
      {
        type: "Chorus 1",
        content: "(Strings swell in; gentle percussion; harmonious vocals)\nThen I hear Your whisper in the storm,\nA still, small voice that makes my spirit warm.\nNot in the mighty wind or fire, not in the quake's loud roar,\nBut gentle as a breath, You call me to the core.\nYour peace beyond all understanding guards my heart and mind,\nEven here amid the waves, Your perfect calm I find."
      },
      {
        type: "Verse 2",
        content: "(Piano + violin countermelody; calmer vocals)\nThe storm still circles 'round me, but a quiet starts to grow,\nYour words pierce through the thunder, like a light I didn't know.\nI bring my fears before You, in honest prayer I pour,\nNo more fighting on my own—I'm laying down the oar.\nThe horizon holds a promise, though the night feels endless still,\nYour presence is my harbor, bending chaos to Your will."
      },
      {
        type: "Pre-Chorus 2",
        content: "(Fuller strings; softer, surrendered vocals)\nNo anxious thoughts can drown me when I fix my eyes on Thee,\nIn surrender, Lord, Your whisper sets my spirit free."
      },
      {
        type: "Chorus 2",
        content: "(Richer layers; slight dynamic lift)\nYes, I hear Your whisper in the storm,\nA still, small voice that makes my spirit warm.\nNot in the mighty wind or fire, not in the quake's loud roar,\nBut gentle as a breath, You call me to the core.\nYour peace beyond all understanding guards my heart and mind,\nEven here amid the waves, Your perfect calm I find."
      },
      {
        type: "Instrumental Interlude",
        content: "(Piano leads, strings weave; storm sounds nearly gone)"
      },
      {
        type: "Bridge",
        content: "(Strip to piano; whisper vocals at start, building with strings)\nAfter the wind has faded, after the fire dies,\nAfter the earth stops shaking, there Your gentle voice arises...\nYou hush the raging waters, You quiet every fear,\nIn the silence, Lord, I know that You are here.\n(Crescendo: Full strings enter)\nYou are here... You are here..."
      },
      {
        type: "Final Chorus",
        content: "(Expansive: All instruments; ad-libs and backups)\nI hear Your whisper in the storm...\nOh, I hear Your whisper calling me home...\nNot in the wind or fire, but soft and ever sure,\nYour peace beyond all understanding—pure.\nGuards my heart, guards my mind, through the waves I find...\nYour calm, Your calm, forever mine."
      },
      {
        type: "Outro",
        content: "(Piano resolves; strings fade; soft wave sounds return peacefully)\n(Ad-lib: \"Your whisper... in the storm... Your peace...\")\n(End on sustained piano chord.)"
      }
    ]
  },
  "shadows-to-light-4": {
    title: "Rise from the Ashes",
    sections: [
      {
        type: "Intro",
        content: "(Piano arpeggios rising gently, strings fade in softly.)"
      },
      {
        type: "Verse 1",
        content: "(Intimate, storytelling vocal over piano and light guitar)\nI watched my dreams turn to dust in the flame,\nBetrayal's fire left nothing the same.\nYears of building, now scattered and gone,\nIn the silence of ruin, I felt so alone.\nTears soaked the ashes where hope used to stand,\nWhispering questions I couldn't understand."
      },
      {
        type: "Pre-Chorus",
        content: "(Building percussion, rising strings)\nBut there on my knees, in the heart of the pain,\nI lifted my broken and called out Your name."
      },
      {
        type: "Chorus",
        content: "(Full piano drive, soaring strings, harmonies join)\nYou give beauty for ashes, joy for my mourning,\nA crown of glory where despair was forming.\nOil of gladness pours over my soul,\nFrom the ruins You rise me, You make me whole!\nIn all things You're working, turning loss into gain,\nI'm rising from ashes, forever changed!"
      },
      {
        type: "Verse 2",
        content: "(Add cello warmth, vocal with more resolve)\nYou gathered the fragments I thought were too small,\nRedeemed every tear, every rise and every fall.\nWhat was meant to destroy became part of Your plan,\nRefined in the fire, now I firmly stand.\nYour grace like a river washing over the scars,\nTurning darkness to dawn, guiding me through the stars."
      },
      {
        type: "Pre-Chorus",
        content: "(Stronger build, fuller percussion)\nNow I see Your redemption in every broken place,\nYour love never failing, amazing grace."
      },
      {
        type: "Chorus",
        content: "(Even fuller strings, layered harmonies)\nYou give beauty for ashes, joy for my mourning,\nA crown of glory where despair was forming.\nOil of gladness pours over my soul,\nFrom the ruins You rise me, You make me whole!\nIn all things You're working, turning loss into gain,\nI'm rising from ashes, forever changed!"
      },
      {
        type: "Bridge",
        content: "(Start sparse: piano and lead vocal; build gradually with strings/percussion)\nIf you're walking through fire, feeling the burn,\nHold on to His promise—your season will turn!\nHe trades sorrow for dancing, ashes for praise,\nGet ready to rise in His glorious ways!\nRise up! Rise up! Your story's not done...\nRise up! Rise up! In the light of the Son!"
      },
      {
        type: "Instrumental Break",
        content: "(Piano leads with string swells – moment of uplift)"
      },
      {
        type: "Chorus (Final)",
        content: "(Maximum energy: full band, ad-libs, gang vocals)\nYou give beauty for ashes, joy for my mourning...\n(Ad-libs: \"Rise up now! Beauty for ashes!\")\nA crown of glory where despair was forming...\nOil of gladness pours over my soul!\nFrom the ruins You rise me, You make me whole!\nIn all things You're working... turning loss into gain...\nI'm rising from ashes! Rising from ashes!\nForever changed!"
      },
      {
        type: "Outro",
        content: "(Piano resolving, strings fading, soft echoes)\n(Vocal echoes: \"Rising... forever changed... Beauty for ashes...\")"
      }
    ]
  },
  "shadows-to-light-5": {
    title: "Eternal Anchor",
    sections: [
      {
        type: "Intro",
        content: "(Solo piano, warm and reflective; faint string pad underneath toward the end)"
      },
      {
        type: "Verse 1",
        content: "(Intimate, storytelling delivery)\nI've traveled many roads, child, through sunshine and through rain,\nCarried heavy burdens, felt the weight of grief and pain.\nDoubts have tried to sway me, storms have rocked my soul,\nYet every step I've taken, Your hand has kept me whole.\nLooking back across the years, Your faithfulness I see—\nA thread of grace unbroken, weaving hope through me."
      },
      {
        type: "Chorus 1",
        content: "(Warm, building assurance)\nThis hope is my eternal anchor, firm and secure within,\nHolding fast through every tempest, safe beyond the wind.\nMy soul is stayed on Your promise, unchanging and so true,\nTill the day I see You face to face, my journey ends in You.\nNo more death, no mourning, no crying, no more pain—\nAll things new in Your presence, forever I will reign."
      },
      {
        type: "Verse 2",
        content: "(Gentle, mentoring tone)\nSo listen, weary traveler, when shadows cloud your way,\nThe night feels long and endless, but dawn will bring the day.\nLay your fears upon the Savior, He's faithful to the end,\nEvery wound becomes a story where His glory begins.\nI've learned through all my wandering, His love will never fail—\nThe anchor holds forever, through every storm and gale."
      },
      {
        type: "Chorus 2",
        content: "(Lift slightly, choir joins softly on background \"oohs\" and responses)\nThis hope is my eternal anchor, firm and secure within,\nHolding fast through every tempest, safe beyond the wind.\nMy soul is stayed on Your promise, unchanging and so true,\nTill the day I see You face to face, my journey ends in You.\nNo more death, no mourning, no crying, no more pain—\nAll things new in Your presence, forever I will reign."
      },
      {
        type: "Bridge Part 1",
        content: "(Very soft, almost spoken-sung over solo piano)\nAnd I can almost hear it now, the saints in endless praise,\nA river bright as crystal flowing through eternal days..."
      },
      {
        type: "Bridge Part 2",
        content: "(Gradual swell – strings enter, choir builds)\nHe wipes away every tear from our eyes,\nThe old has gone, behold the new has arrived!\nHallelujah rising, voices joined as one—\nThe battle's won, the victory is come!"
      },
      {
        type: "Chorus 3",
        content: "(Full, triumphant – choir strong, strings soaring)\nThis hope is my eternal anchor, firm and secure within,\nHolding fast through every tempest, safe beyond the wind.\nMy soul is stayed on Your promise, unchanging and so true,\nTill the day I see You face to face, my journey ends in You!"
      },
      {
        type: "Final Chorus / Tag",
        content: "(Peak, then gentle decrescendo)\nNo more death, no mourning, no crying, no more pain...\n(Choir response: No more pain...)\nAll things new in Your presence...\n(Ad-lib: Forever, Lord... forever I will reign...)\nEternal anchor... my soul is safe in You..."
      },
      {
        type: "Outro",
        content: "(Piano returns to intro motif, strings and choir fade on sustained \"Amen...\" harmony)"
      }
    ]
  },
  "shadows-to-light-6": {
    title: "Wilderness Road",
    sections: [
      {
        type: "Intro",
        content: "(Solo piano melody, delicate and wandering; faint strings enter halfway.)"
      },
      {
        type: "Verse 1",
        content: "Dry ground beneath my feet, the sun beats down for days,\nThirsting in this wilderness, lost in endless haze.\nYears of circling questions, feeling far from home,\nVoices whisper \"forgotten,\" as I walk alone.\nEvery step feels heavier, hope a distant star,\nWondering if You'll meet me, right where You are."
      },
      {
        type: "Pre-Chorus",
        content: "But in the silence, Lord, I hear You call my name,\nReminding me Your mercy isn't bound by shame."
      },
      {
        type: "Chorus",
        content: "On this wilderness road, You provide each day,\nManna falling gently, teaching me Your way.\nThough the desert surrounds me, Your promise still holds true,\nYou'll lead me through the dryness, bring me safely to You.\nOne step, one breath, one grace at a time,\nYou're turning this wilderness into holy design."
      },
      {
        type: "Verse 2",
        content: "Morning brings small mercies, bread I did not earn,\nWater from the hard rock, lessons I now learn.\nRavens bring provision, clouds by day, fire by night,\nIn the waiting and the wanting, You restore my sight.\nNo longer just surviving, but beginning to believe,\nThat every barren season has a purpose underneath."
      },
      {
        type: "Pre-Chorus",
        content: "Now my heart is opening, like the desert rain,\nFeeling Your compassion washing over pain."
      },
      {
        type: "Chorus",
        content: "On this wilderness road, You provide each day,\nManna falling gently, teaching me Your way.\nThough the desert surrounds me, Your promise still holds true,\nYou'll lead me through the dryness, bring me safely to You.\nOne step, one breath, one grace at a time,\nYou're turning this wilderness into holy design."
      },
      {
        type: "Bridge",
        content: "(Piano softens, then strings slowly build)\nAnd I see it coming, flowers in the sand,\nRivers in the wasteland, blooming by Your hand.\nThe wilderness rejoicing, the parched land glad and free,\nWhat was meant to break me has only drawn me to my knees...\nNow rising, now blooming, forever changed by grace!\n(Full strings and light guitar swell in)"
      },
      {
        type: "Chorus (Final)",
        content: "On this wilderness road, You provided each day,\nManna fell so faithful, You never looked away.\nNow the desert behind me, Your promise proved so true,\nYou led me through the dryness, brought me safely to You!\nEvery step, every breath, every grace divine,\nYou've turned my wilderness into holy design...\n(Ad-libs: \"Blooming now... blooming now... By Your hand... holy design...\")"
      },
      {
        type: "Outro",
        content: "(Piano returns softly, strings lingering and fading: gentle repeat of \"Holy design...\")"
      }
    ]
  },
  "shadows-to-light-7": {
    title: "The Prodigal's Return",
    sections: [
      {
        type: "Intro",
        content: "(Solo piano, slow and wistful arpeggios; faint distant strings hint at hope.)"
      },
      {
        type: "Verse 1",
        content: "I took what You gave me and ran far away,\nChasing the shadows that promised the day.\nSpent every blessing on fleeting delight,\nWoke up in darkness, no warmth in the night.\nEmpty and broken, far from Your door,\nA stranger to mercy, hungry for more."
      },
      {
        type: "Pre-Chorus",
        content: "The mirror showed ruin, the silence screamed loud,\nHow did I fall so far from the crowd?"
      },
      {
        type: "Chorus",
        content: "But I'm coming home, Father, with nothing to bring,\nJust a heart that remembers the love You would sing.\nI'll say I have sinned against heaven and You,\nI'm no longer worthy to be called son, it's true.\nYet even from far off, I know You will see,\nAnd run to restore what's left of me."
      },
      {
        type: "Verse 2",
        content: "Pigs in the mud became my closest friends,\nDreaming of husks while my true portion spends.\nThen in the silence, Your voice broke through clear,\n'Arise and go home—there's no judgment here.'\nWith trembling steps, I turned toward the light,\nLeaving the far country, ending the fight."
      },
      {
        type: "Pre-Chorus",
        content: "Grace like a river began to unfold,\nPulling this prodigal out of the cold."
      },
      {
        type: "Chorus",
        content: "Yes, I'm coming home, Father, with nothing to bring,\nJust a heart that remembers the love You would sing.\nI'll say I have sinned against heaven and You,\nI'm no longer worthy to be called son, it's true.\nYet even from far off, I know You will see,\nAnd run to restore what's left of me."
      },
      {
        type: "Bridge",
        content: "(Piano softens, almost solo; vocals tender and tearful)\nBut You saw me coming while still far away,\nYou ran without waiting for words I would say.\nYour arms open wide, robe and ring in Your hand,\nA feast and forgiveness no one understands...\n(Strings and light percussion build joyfully)\nKill the fatted calf, let the music arise!\nCelebrate mercy—my son was dead, now alive!\nLost and now found, in Your house there is room,\nHeaven is singing this prodigal's tune!"
      },
      {
        type: "Chorus (Final)",
        content: "I'm home, oh Father, You gave everything,\nRobed in Your mercy, Your love makes me sing!\nNo more unworthy—You call me Your own,\nSeated with honor at Your table, not alone.\nFrom the far country, Your grace carried me,\nForever restored, forever I'm free!\n(Ad-libs: \"I'm home... I'm home... Your child again... Running to me... Grace, amazing grace...\")"
      },
      {
        type: "Outro",
        content: "(Piano returns gently, strings soaring then fading; soft vocal echoes: \"Forever I'm home... Forever Your own...\")"
      }
    ]
  },
  "shadows-to-light-9": {
    title: "Oil of Gladness",
    sections: [
      {
        type: "Intro",
        content: "(Solo piano, slow and somber chords; faint cello strings enter midway.)"
      },
      {
        type: "Verse 1",
        content: "The shadows fell so heavy when he slipped away,\nLeft me in the silence, no words left to say.\nJoy felt like a stranger, stolen in the night,\nWearing sackcloth daily, hidden from the light.\nTears became my portion, mourning my old friend,\nWondering if gladness would ever come again."
      },
      {
        type: "Pre-Chorus",
        content: "But hands of faithful brothers laid upon my head,\nPrayers rising softly where my tears were shed."
      },
      {
        type: "Chorus",
        content: "You poured the oil of gladness over sorrow's crown,\nTurned my spirit's despair to a garment of renown.\nInstead of heavy mourning, a spirit full of praise,\nYou're clothing me in beauty through Your amazing grace.\nOil of gladness flowing, healing every part,\nRestoring joy forever deep within my heart."
      },
      {
        type: "Verse 2",
        content: "Friends gathered 'round me, sharing in my pain,\nWhispers of Your promise like a gentle rain.\nSlowly something shifted, light began to break,\nPurpose rising softly for others' sake.\nFrom the depths of grieving, a new song You gave,\nTurning broken pieces into lives to save."
      },
      {
        type: "Pre-Chorus",
        content: "Your touch so tender, anointing what was dry,\nBreathing life and laughter where I used to cry."
      },
      {
        type: "Chorus",
        content: "You poured the oil of gladness over sorrow's crown,\nTurned my spirit's despair to a garment of renown.\nInstead of heavy mourning, a spirit full of praise,\nYou're clothing me in beauty through Your amazing grace.\nOil of gladness flowing, healing every part,\nRestoring joy forever deep within my heart."
      },
      {
        type: "Bridge",
        content: "(Piano eases back; vocals vulnerable then rising)\nYou turned my wailing into dancing, removed the sackcloth gray,\nClothed me with Your joy unspeakable that nothing takes away...\n(Strings and percussion build joyfully)\nNow I'm moving to the rhythm of Your mercy ever new,\nServing in the overflow of all You've brought me through!\nGladness rising, dancing breaking free!"
      },
      {
        type: "Chorus (Final)",
        content: "You poured the oil of gladness over sorrow's crown!\nTurned my spirit's despair to a garment of renown!\nNo more heavy mourning—only spirits full of praise,\nClothed in beauty forever through Your amazing grace!\nOil of gladness flowing, overflowing now,\nJoy unspeakable—I'm dancing in it now!\n(Ad-libs: \"Gladness flowing... Garment of praise... Dancing, dancing... Thank You, Lord...\")"
      },
      {
        type: "Outro",
        content: "(Piano leads warmly, strings soaring then gently fading; soft echoes: \"Oil of gladness... Forever joy...\")"
      }
    ]
  },
  "shadows-to-light-8": {
    title: "Overcomer's Crown",
    sections: [
      {
        type: "Intro",
        content: "(Grand piano chords ringing out; strings swell majestically underneath.)"
      },
      {
        type: "Verse 1",
        content: "We walked through the valleys, carried heavy chains,\nFaced the raging storms and endured the flames.\nWandered in the wilderness, rose from ashes cold,\nSang inside the prison till freedom took hold.\nEvery tear a chapter, every scar a line,\nIn the book of redemption that Your hand designed."
      },
      {
        type: "Pre-Chorus",
        content: "But we held on tightly to the promise You gave,\nThrough every trial, Your power to save."
      },
      {
        type: "Chorus",
        content: "We are overcomers by the blood of the Lamb,\nVictors in the battle because of who I AM!\nPersevering faithful till the race is run,\nNow we hear You calling, \"Faithful servant, well done!\"\nOvercomer's crown—shining bright and true,\nWe lay every burden down and worship You!"
      },
      {
        type: "Verse 2",
        content: "No more mourning mornings, no more midnight fears,\nEvery chain is broken, You've wiped away our tears.\nFrom the prodigal's returning to gladness poured like oil,\nEvery story woven in Your grace without toil.\nWe stand together singing, voices lifted high,\nLooking to the heavens where our prize will never die."
      },
      {
        type: "Pre-Chorus",
        content: "Hold fast to the promise—Your word will never fail,\nThe crown of life is waiting beyond the final veil."
      },
      {
        type: "Chorus",
        content: "We are overcomers by the blood of the Lamb,\nVictors in the battle because of who I AM!\nPersevering faithful till the race is run,\nNow we hear You calling, \"Faithful servant, well done!\"\nOvercomer's crown—shining bright and true,\nWe lay every burden down and worship You!"
      },
      {
        type: "Bridge",
        content: "(Piano drives with intensity; vocals bold and rallying)\nSo hold on, believer—don't let go of your crown!\nThe enemy trembles as Your glory comes down!\nWe've fought the good fight, we've kept the faith,\nNow the gates are open wide to eternal day!\n(Full orchestral explosion—strings, percussion, guitar)\nCrown of life, crown of righteousness, crown of glory divine—\nForever on our heads, forever Yours and mine!"
      },
      {
        type: "Chorus (Final)",
        content: "We are overcomers by the blood of the Lamb!\nVictors forever because of who I AM!\nPersevering faithful—now the race is won!\nWe hear You calling, \"My child, well done!\"\nOvercomer's crown—shining bright and true!\nWe lay every burden down...\n(Extended with ad-libs: \"We worship You! Overcomers! Victors in Your name! Crown of life forever! Well done, well done!\")\nForever we worship You!"
      },
      {
        type: "Outro",
        content: "(Grand piano and soaring strings; layered echoes fading: \"Overcomer's crown... Worship You... Forever... Amen.\")"
      }
    ]
  },
  "shadows-to-light-10": {
    title: "Light in the Prison",
    sections: [
      {
        type: "Intro",
        content: "(Driving piano riff with subtle rhythmic pulse; faint metallic echoes fade out as strings hint underneath.)"
      },
      {
        type: "Verse 1",
        content: "Locked behind these bars of sorrow, midnight weighs me down,\nChains of fear and grief surround me, no escape I've found.\nWalls are cold and closing tighter, silence screams my name,\nEvery hope feels buried deeper in this place of shame.\nYet something stirs within me, a fire refusing night,\nA song that's rising slowly, daring to ignite."
      },
      {
        type: "Pre-Chorus",
        content: "Though the darkness presses harder, I won't stay silent here,\nI'll lift my voice in worship—Your presence drawing near."
      },
      {
        type: "Chorus",
        content: "We sing in the prison, at midnight we raise our praise!\nHands lifted high in the darkness, Your name above the chains!\nLight breaks through the shadows when we choose to glorify,\nDoors will shake and open as our worship fills the sky!\nHallelujah in the prison—freedom's coming soon,\nWe're singing 'til the breakthrough, under heaven's moon!"
      },
      {
        type: "Verse 2",
        content: "Paul and Silas knew this secret, wounded yet they sang,\nEarth began to tremble when their voices rang.\nSo I'll join the midnight chorus, though the night is long,\nEvery note a weapon, turning weak to strong.\nNo cell can hold Your Spirit, no chain can bind Your power,\nPraise becomes the earthquake in this desperate hour."
      },
      {
        type: "Pre-Chorus",
        content: "The enemy is trembling—he can't stop what we've begun,\nGlory rising higher 'til the victory is won."
      },
      {
        type: "Chorus",
        content: "We sing in the prison, at midnight we raise our praise!\nHands lifted high in the darkness, Your name above the chains!\nLight breaks through the shadows when we choose to glorify,\nDoors will shake and open as our worship fills the sky!\nHallelujah in the prison—freedom's coming soon,\nWe're singing 'til the breakthrough, under heaven's moon!"
      },
      {
        type: "Bridge",
        content: "(Piano intensifies rhythmically; vocals bold and declarative)\nSuddenly a shaking—foundations start to move!\nChains are falling, breaking, Your power bursting through!\nDoors fly wide before us, light floods every cell,\nEven guards are listening to the story we will tell...\n(Full strings and percussion explode in)\nSalvation in the prison—Your glory on display!\nWe will keep on singing 'til the night turns into day!"
      },
      {
        type: "Chorus (Final)",
        content: "We sing in the prison, at midnight we raise our praise!\nHands lifted high—forever Your name we raise!\nLight shattered the shadows, You have glorified Your name,\nDoors are wide before us—nothing ever is the same!\nHallelujah in the prison—freedom's here right now!\nWe're singing hallelujah—every chain is broken down!\n(Ad-libs: \"Praise Him in the prison... Doors are open wide... Freedom, freedom... Hallelujah!\")"
      },
      {
        type: "Outro",
        content: "(Piano leads joyfully, strings soaring then gently resolving; soft echoes: \"We raise our praise... Hallelujah...\")"
      }
    ]
  }
};

// Function to get lyrics for a specific track
export const getLyricsForTrack = (trackId: string): TrackLyrics | null => {
  return lyricsData[trackId] || null;
};
